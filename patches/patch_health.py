import pathlib
p = pathlib.Path.home()/"workspace/sky-glob-portal/code.js"
s = p.read_text()
old_start = s.index("async function runHealthCheck(env, notify) {")
old_end = s.index("async function backupConfig(env) {")
new = '''async function runHealthCheck(env, notify) {
  const state = await loadState(env);
  const kv = getKV(env);
  const prev = state.health && state.health.results ? state.health : { results: {}, discarded: [] };
  const health = await checkLinkHealth(state.config);
  // 连续失败计数：403/401/429 已算存活（人机验证），只有真不可达才累计
  for (const [u, r] of Object.entries(health.results)) {
    const p = prev.results[u];
    r.streak = r.ok ? 0 : ((p && !p.ok ? p.streak || 1 : 0) + 1);
  }
  health.discarded = Array.isArray(prev.discarded) ? prev.discarded : [];
  // 连续 3 次巡检不可达 → 自动废弃（先备份配置，可在后台恢复）
  const dead = state.config.links.filter((l) => health.results[l.url] && health.results[l.url].streak >= 3);
  if (dead.length && kv) {
    await backupConfig(env).catch(() => {});
    const deadUrls = new Set(dead.map((l) => l.url));
    const cfg = { ...state.config, links: state.config.links.filter((l) => !deadUrls.has(l.url)) };
    await kv.put(KV_KEYS.config, JSON.stringify(cfg));
    for (const l of dead) {
      health.discarded.unshift({ title: l.title, url: l.url, status: health.results[l.url].status, at: health.checkedAt });
      delete health.results[l.url];
    }
    health.discarded = health.discarded.slice(0, 50);
    await sendTelegram(env, "🗑️ Sky Glob 自动废弃 " + dead.length + " 个连续不可达站点：\\n" +
      dead.map((l) => "· " + l.title + " " + l.url).join("\\n")).catch(() => {});
  }
  if (kv) await kv.put(KV_KEYS.health, JSON.stringify(health));
  if (notify) {
    const bad = state.config.links.filter((l) => health.results[l.url] && !health.results[l.url].ok);
    if (bad.length) {
      await sendTelegram(env, "⚠️ Sky Glob 巡检异常： " + bad.length + " 个站点不可达（连续 3 次将自动废弃）\\n" +
        bad.map((l) => "· " + l.title + " (" + health.results[l.url].status + ", 第" + health.results[l.url].streak + "次)").join("\\n"));
    }
  }
  return health;
}
'''
s = s[:old_start] + new + s[old_end:]
s = s.replace("sky-glob-v42", "sky-glob-v43")
p.write_text(s)
print("patched")
