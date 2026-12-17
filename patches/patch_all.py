import base64, textwrap
p='workspace/your_files/code.js'
s=open(p,encoding='utf-8').read()
def rep(old,new,label):
    global s
    assert old in s, label
    s=s.replace(old,new,1)

# ============ A. 服务端：KV keys / 图标资产 ============
rep('''const KV_KEYS = {
  config: "sky_glob_config",
  stars: "sky_glob_stars",
  clicks: "sky_glob_clicks",
};''','''const KV_KEYS = {
  config: "sky_glob_config",
  stars: "sky_glob_stars",
  clicks: "sky_glob_clicks",
  health: "sky_glob_health",
  backup: "sky_glob_config_backup",
  loginFails: "sky_glob_login_fails",
};''','kvkeys')

def b64(path):
    raw=base64.b64encode(open(path,'rb').read()).decode()
    return "\n".join(textwrap.wrap(raw,100))

icons = ""
for name,path,typ in [
    ("/assets/icon-192.png","workspace/sky-glob-portal/assets/icon-192.png","image/png"),
    ("/assets/icon-512.jpg","workspace/sky-glob-portal/assets/icon-512.jpg","image/jpeg"),
    ("/assets/icon-180.png","workspace/sky-glob-portal/assets/icon-180.png","image/png"),
]:
    icons += f'''  "{name}": {{
    type: "{typ}",
    data:
`{b64(path)}`,
  }},
'''
rep('};\nconst assetCache = {};', icons+'};\nconst assetCache = {};','icons')

# ============ B. 安全：恒定时间比较 + 登录限速 ============
rep('''function isAuthorized(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  return getAuthToken(request) === String(env.ADMIN_PASSWORD);
}''','''function isAuthorized(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const given = getAuthToken(request);
  const expected = String(env.ADMIN_PASSWORD);
  let diff = given.length ^ expected.length;
  const len = Math.max(given.length, expected.length);
  for (let i = 0; i < len; i++) {
    diff |= (given.charCodeAt(i) || 0) ^ (expected.charCodeAt(i) || 0);
  }
  return diff === 0;
}

// 登录限速：同一 IP 10 分钟内失败 5 次锁定 10 分钟（KV 记录）
async function checkLoginLock(request, env) {
  const kv = getKV(env);
  if (!kv) return { locked: false };
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const rec = await kv.get(KV_KEYS.loginFails + ":" + ip, "json").catch(() => null);
  if (rec && rec.lockUntil && rec.lockUntil > Date.now()) {
    return { locked: true, retryAfterSec: Math.ceil((rec.lockUntil - Date.now()) / 1000) };
  }
  return { locked: false, ip, rec };
}
async function recordLoginFail(env, ip, rec) {
  const kv = getKV(env);
  if (!kv || !ip) return;
  const now = Date.now();
  const fails = rec && rec.firstAt && now - rec.firstAt < 10 * 60 * 1000 ? (rec.fails || 0) + 1 : 1;
  const next = {
    fails,
    firstAt: fails === 1 ? now : rec.firstAt,
    lockUntil: fails >= 5 ? now + 10 * 60 * 1000 : 0,
  };
  await kv.put(KV_KEYS.loginFails + ":" + ip, JSON.stringify(next), { expirationTtl: 1800 }).catch(() => {});
}
async function clearLoginFails(env, ip) {
  const kv = getKV(env);
  if (kv && ip) await kv.delete(KV_KEYS.loginFails + ":" + ip).catch(() => {});
}''','auth')

# loadState 带 health
rep('''      stars: [],
      clicks: {},
      updatedAt: null,''','''      stars: [],
      clicks: {},
      health: null,
      updatedAt: null,''','state-no-kv')
rep('''  const [cfgRaw, starsRaw, clicksRaw] = await Promise.all([
    getKV(env).get(KV_KEYS.config, "json"),
    getKV(env).get(KV_KEYS.stars, "json"),
    getKV(env).get(KV_KEYS.clicks, "json"),
  ]);''','''  const [cfgRaw, starsRaw, clicksRaw, healthRaw] = await Promise.all([
    getKV(env).get(KV_KEYS.config, "json"),
    getKV(env).get(KV_KEYS.stars, "json"),
    getKV(env).get(KV_KEYS.clicks, "json"),
    getKV(env).get(KV_KEYS.health, "json"),
  ]);''','state-kv')
rep('''    clicks: clicksRaw && typeof clicksRaw === "object" ? clicksRaw : {},
    updatedAt:''','''    clicks: clicksRaw && typeof clicksRaw === "object" ? clicksRaw : {},
    health: healthRaw && typeof healthRaw === "object" ? healthRaw : null,
    updatedAt:''','state-health')

# ============ C. 健康巡检 + 探针汇总 + 备份 ============
helpers = r'''
// 站点健康巡检：403/401 等视为存活（人机验证），404/410/5xx/网络错误视为异常
async function checkLinkHealth(config) {
  const results = {};
  await Promise.all(
    config.links.map(async (link) => {
      try {
        const res = await fetch(link.url, {
          method: "GET",
          redirect: "follow",
          signal: AbortSignal.timeout(8000),
          headers: { "user-agent": "SkyGlob-HealthCheck/1.0" },
        });
        const ok = res.status < 400 || [401, 403, 405, 429].includes(res.status);
        results[link.url] = { ok, status: res.status };
        try { await res.body?.cancel(); } catch (e) {}
      } catch (e) {
        results[link.url] = { ok: false, status: 0 };
      }
    })
  );
  return { checkedAt: new Date().toISOString(), results };
}
async function runHealthCheck(env) {
  const state = await loadState(env);
  const health = await checkLinkHealth(state.config);
  const kv = getKV(env);
  if (kv) await kv.put(KV_KEYS.health, JSON.stringify(health));
  return health;
}
async function backupConfig(env) {
  const kv = getKV(env);
  if (!kv) return;
  const cur = await kv.get(KV_KEYS.config, "json").catch(() => null);
  if (cur) {
    await kv.put(KV_KEYS.backup, JSON.stringify({ savedAt: new Date().toISOString(), config: cur }));
  }
}

'''
rep('export default {', helpers+'export default {','helpers')

# scheduled handler
rep('''export default {
  async fetch(request, env) {''','''export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runHealthCheck(env));
  },
  async fetch(request, env) {''','scheduled')

# ============ D. 路由：manifest / sw / robots / probe / health / restore ============
routes = r'''
    if (url.pathname === "/manifest.webmanifest" && method === "GET") {
      return new Response(JSON.stringify({
        name: "Sky Glob · Edge Hub",
        short_name: "Sky Glob",
        description: "把常用的互联网，收进一页。",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#070b14",
        theme_color: "#f59e0b",
        icons: [
          { src: "/assets/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/assets/icon-512.jpg", sizes: "512x512", type: "image/jpeg", purpose: "any" },
        ],
      }), { headers: { "content-type": "application/manifest+json; charset=utf-8", "cache-control": "public, max-age=86400" } });
    }

    if (url.pathname === "/sw.js" && method === "GET") {
      const sw = [
        "const CACHE='sky-glob-v1';",
        "self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/assets/icon-192.png','/assets/hero-poster.jpg'])).then(()=>self.skipWaiting()))});",
        "self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});",
        "self.addEventListener('fetch',e=>{",
        "  const u=new URL(e.request.url);",
        "  if(e.request.method!=='GET'||u.pathname.startsWith('/api/'))return;",
        "  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('/',c));return r;}).catch(()=>caches.match('/')));return;}",
        "  if(u.pathname.startsWith('/assets/')){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;})));}",
        "});",
      ].join("\n");
      return new Response(sw, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-cache" } });
    }

    if (url.pathname === "/robots.txt" && method === "GET") {
      return new Response("User-agent: *\nAllow: /\nDisallow: /api/\n", {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    if (url.pathname === "/api/probe-summary" && method === "GET") {
      try {
        const res = await fetch("https://est.tst.loc.cc/api/probes", {
          signal: AbortSignal.timeout(6000),
          headers: { "user-agent": "SkyGlob-Portal/1.0" },
        });
        const data = await res.json();
        const probes = Array.isArray(data.probes) ? data.probes : [];
        const online = probes.filter((x) => x.status === "online");
        const lat = online.map((x) => x.recentLatencyMs).filter((x) => typeof x === "number");
        return jsonRes({
          ok: true,
          total: probes.length,
          online: online.length,
          avgLatencyMs: lat.length ? Math.round(lat.reduce((a, b) => a + b, 0) / lat.length) : null,
          domains: probes.map((x) => ({ domain: x.domain, status: x.status, latencyMs: x.recentLatencyMs ?? null })),
        });
      } catch (e) {
        return jsonRes({ ok: false, error: "探针暂不可达" }, 502);
      }
    }

'''
rep('    if (url.pathname === "/api/state" && method === "GET") {', routes+'    if (url.pathname === "/api/state" && method === "GET") {','routes')

# verify 限速
rep('''    if (url.pathname === "/api/admin/verify" && method === "POST") {
      if (!env.ADMIN_PASSWORD) {
        return jsonRes({ ok: false, error: "未配置 ADMIN_PASSWORD 环境变量" }, 400);
      }
      if (!isAuthorized(request, env)) {
        return jsonRes({ ok: false, error: "密码错误" }, 401);
      }
      return jsonRes({ ok: true, kvEnabled: Boolean(getKV(env)) });
    }''','''    if (url.pathname === "/api/admin/verify" && method === "POST") {
      if (!env.ADMIN_PASSWORD) {
        return jsonRes({ ok: false, error: "未配置 ADMIN_PASSWORD 环境变量" }, 400);
      }
      const lock = await checkLoginLock(request, env);
      if (lock.locked) {
        return jsonRes({ ok: false, error: "尝试次数过多，请 " + Math.ceil(lock.retryAfterSec / 60) + " 分钟后再试" }, 429);
      }
      if (!isAuthorized(request, env)) {
        await recordLoginFail(env, lock.ip, lock.rec);
        return jsonRes({ ok: false, error: "密码错误" }, 401);
      }
      await clearLoginFails(env, lock.ip);
      return jsonRes({ ok: true, kvEnabled: Boolean(getKV(env)) });
    }

    if (url.pathname === "/api/admin/health-check" && method === "POST") {
      if (!isAuthorized(request, env)) return jsonRes({ ok: false, error: "未授权或密码错误" }, 401);
      const health = await runHealthCheck(env);
      const bad = Object.values(health.results).filter((r) => !r.ok).length;
      return jsonRes({ ok: true, checkedAt: health.checkedAt, total: Object.keys(health.results).length, bad });
    }

    if (url.pathname === "/api/admin/restore-backup" && method === "POST") {
      if (!getKV(env)) return jsonRes({ ok: false, error: "未绑定 KV" }, 400);
      if (!isAuthorized(request, env)) return jsonRes({ ok: false, error: "未授权或密码错误" }, 401);
      const backup = await getKV(env).get(KV_KEYS.backup, "json").catch(() => null);
      if (!backup || !backup.config) return jsonRes({ ok: false, error: "没有可恢复的备份" }, 404);
      await backupConfig(env);
      await getKV(env).put(KV_KEYS.config, JSON.stringify(backup.config));
      return jsonRes({ ok: true, savedAt: backup.savedAt, config: backup.config });
    }''','verify')

# 保存/重置前备份
rep('''      await getKV(env).put(KV_KEYS.config, JSON.stringify(nextConfig));''',
'''      await backupConfig(env);
      await getKV(env).put(KV_KEYS.config, JSON.stringify(nextConfig));''','backup-save')
rep('''      await getKV(env).delete(KV_KEYS.config);
      return jsonRes({ ok: true, config: DEFAULT_CONFIG });''',
'''      await backupConfig(env);
      await getKV(env).delete(KV_KEYS.config);
      return jsonRes({ ok: true, config: DEFAULT_CONFIG });''','backup-reset')

# 404 + 安全头 + health 注入页面
rep('''    const state = await loadState(env);
    return new Response(
      renderHTML(state.config, edgeInfo, {
        kvEnabled: state.kvEnabled,
        hasAdminPassword: Boolean(env.ADMIN_PASSWORD),
        stars: state.stars,
        clicks: state.clicks,
        updatedAt: state.updatedAt,
      }),
      {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-cache",
          "x-content-type-options": "nosniff",
          "referrer-policy": "no-referrer",
          "x-frame-options": "SAMEORIGIN",
        },
      }
    );''','''    const securityHeaders = {
      "x-content-type-options": "nosniff",
      "referrer-policy": "no-referrer",
      "x-frame-options": "SAMEORIGIN",
      "strict-transport-security": "max-age=31536000; includeSubDomains",
      "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
      "content-security-policy":
        "default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; " +
        "img-src 'self' data: https:; media-src 'self'; connect-src 'self'; " +
        "font-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'self'",
    };

    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      return new Response(
        "<!DOCTYPE html><html lang=\\"zh-CN\\"><head><meta charset=\\"UTF-8\\"><meta name=\\"viewport\\" content=\\"width=device-width,initial-scale=1\\"><title>404 · Sky Glob</title>" +
        "<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#070b14;color:#f3efe6;font-family:system-ui,sans-serif;text-align:center}h1{font-size:64px;margin:0;background:linear-gradient(120deg,#fff,#fbbf24);-webkit-background-clip:text;-webkit-text-fill-color:transparent}a{color:#fbbf24}</style></head>" +
        "<body><main><h1>404</h1><p>这片星域没有页面。</p><p><a href=\\"/\\">回到导航台 →</a></p></main></body></html>",
        { status: 404, headers: { "content-type": "text/html; charset=utf-8", ...securityHeaders } }
      );
    }

    const state = await loadState(env);
    return new Response(
      renderHTML(state.config, edgeInfo, {
        kvEnabled: state.kvEnabled,
        hasAdminPassword: Boolean(env.ADMIN_PASSWORD),
        stars: state.stars,
        clicks: state.clicks,
        health: state.health,
        updatedAt: state.updatedAt,
      }),
      {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-cache",
          ...securityHeaders,
        },
      }
    );''','404-headers')

open(p,'w',encoding='utf-8').write(s)
print("part A-D ok, bytes",len(s.encode()))
