#!/usr/bin/env python3
# Sky Glob 广告位 + /advertise 招商页 + 后台 sponsor 字段 + DICT
import io
p = 'workspace/your_files/code.js'
s = io.open(p, encoding='utf-8').read()
def rep(old, new, n=1):
    global s
    assert old in s, 'NOT FOUND: ' + old[:80]
    s = s.replace(old, new, n)

# 1) SW v15 -> v16
rep('sky-glob-v15', 'sky-glob-v16')

# 2) sitemap 加 /advertise
rep('"https://sts.loc.cc/about", "https://sts.loc.cc/status",',
    '"https://sts.loc.cc/about", "https://sts.loc.cc/advertise", "https://sts.loc.cc/status",')

# 3) /advertise 路由（插在 /about 前）
advertise_route = '''    if (url.pathname === "/advertise" && method === "GET") {
      const body = "<h1>广告招商</h1>" +
        "<p>Sky Glob 是部署在 Cloudflare 边缘网络上的开发者导航台（<a href=\\"https://sts.loc.cc/\\">sts.loc.cc</a>），把 AI 与开发、云与域名、网络与代理、实用工具、创作与灵感五类精选站点收进一页，支持命令面板、拼音搜索、星标同步与状态监控，手机 / 平板 / 电脑全设备可用。</p>" +
        "<h2>访客画像</h2><p>访客以开发者和云服务玩家为主：日常使用 AI 工具、云服务器、域名、代理与网络工具，对 VPS、云产品、AI 服务、开发者工具的付费意愿明确，广告触达精准、不浪费。</p>" +
        "<h2>广告位置</h2>" +
        "<div class=\\"card\\"><p><strong>侧边栏赞助位</strong>：全站页面侧边栏常驻展示（世界时钟下方），标题 + 一句描述，点击直达你的落地页，标注「赞助」。</p><p class=\\"meta\\">参考价 ¥99/月起</p></div>" +
        "<div class=\\"card\\"><p><strong>卡片区推荐位</strong>：进入对应分类的站点卡片区，与精选站点同列展示。</p><p class=\\"meta\\">参考价 ¥199/月起</p></div>" +
        "<p>以上为参考价格，可议价；首月优惠可谈，长期合作另有折扣。</p>" +
        "<h2>投放要求</h2><ul><li>合法合规，不涉及灰黑产、博彩、仿冒与侵权内容</li>" +
        "<li>与开发者 / 云服务 / AI 工具相关优先，落地页需可正常访问（https）</li>" +
        "<li>文案一句话说清卖点，不夸大、不误导</li></ul>" +
        "<h2>联系方式</h2><p>微信 wxid_9pz6itmbw6pj12 · Telegram @SKY_GLOB · 邮箱 j2eework@hotmail.com</p>" +
        "<h2>代部署服务</h2>" +
        "<p>想要同款导航站，或域名探针监控系统，可以找我代部署：单文件 Cloudflare Worker + KV，零服务器成本，代码开源在 <a href=\\"https://github.com/plartworker/sky-glob-portal\\" target=\\"_blank\\" rel=\\"noopener\\">GitHub</a>，演示站 <a href=\\"https://sts.loc.cc/\\">sts.loc.cc</a>。</p>" +
        "<div class=\\"card\\"><p><strong>基础版 ¥150</strong>：导航站或探针监控部署上线，绑好你的域名。</p>" +
        "<p><strong>标准版 ¥350</strong>：部署 + 站点清单定制 + 告警（Telegram）调通。</p>" +
        "<p><strong>年度维护 ¥800</strong>：全年巡检、死链清理、故障修复与小更新。</p></div>" +
        "<p>联系同上：微信 wxid_9pz6itmbw6pj12 · Telegram @SKY_GLOB · 邮箱 j2eework@hotmail.com</p>" +
        "<p><a href=\\"/\\">回到导航台 →</a></p>";
      if (ctx) ctx.waitUntil(trackVisit(env, "/advertise"));
      return new Response(simplePage("广告招商 · Sky Glob 导航台", "Sky Glob 开发者导航台广告招商：侧边栏赞助位 ¥99/月起、卡片推荐位 ¥199/月起，精准触达云服务与 AI 工具用户；另提供同款导航站与域名探针监控代部署服务。",
        "https://sts.loc.cc/advertise", body),
        { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }

'''
rep('    if (url.pathname === "/about" && method === "GET") {',
    advertise_route + '    if (url.pathname === "/about" && method === "GET") {')

# 4) settings GET 明文返回 sponsor 三字段
rep('''        hasNezhaToken: Boolean(st.nezhaToken), totpEnabled: Boolean(st.totpSecret),''',
    '''        hasNezhaToken: Boolean(st.nezhaToken), totpEnabled: Boolean(st.totpSecret),
        sponsorTitle: st.sponsorTitle || "", sponsorText: st.sponsorText || "", sponsorUrl: st.sponsorUrl || "",''')

# 5) settings POST 保存 sponsor（URL 必须 https://，否则忽略该字段；空串=清空）
rep('''      if (typeof body.nezhaToken === "string" && body.nezhaToken) st.nezhaToken = body.nezhaToken.trim();''',
    '''      if (typeof body.nezhaToken === "string" && body.nezhaToken) st.nezhaToken = body.nezhaToken.trim();
      if (typeof body.sponsorTitle === "string") st.sponsorTitle = body.sponsorTitle.trim().slice(0, 60);
      if (typeof body.sponsorText === "string") st.sponsorText = body.sponsorText.trim().slice(0, 120);
      if (typeof body.sponsorUrl === "string") {
        const su = body.sponsorUrl.trim().slice(0, 500);
        if (su === "" || su.startsWith("https://")) st.sponsorUrl = su;
      }''')

# 6) /api/state 增加 sponsor
rep('''    if (url.pathname === "/api/state" && method === "GET") {
      const state = await loadState(env);
      return jsonRes({
        ...state,''',
    '''    if (url.pathname === "/api/state" && method === "GET") {
      const state = await loadState(env);
      const st = await getSettings(env);
      const sponsor = (st.sponsorTitle && st.sponsorUrl && String(st.sponsorUrl).startsWith("https://"))
        ? { title: st.sponsorTitle, text: st.sponsorText || "", url: st.sponsorUrl } : null;
      return jsonRes({
        ...state,
        sponsor,''')

# 7) 页脚加广告招商链接
rep('<a href="/about">关于</a>',
    '<a href="/about">关于</a>\n        <a href="/advertise">广告招商</a>')

# 8) 后台表单加 sponsor 三字段（Nezha 行之后）
rep('''            <button class="mini-btn" type="button" id="testTgBtn">测试 Telegram</button>
          </div>''',
    '''            <button class="mini-btn" type="button" id="testTgBtn">测试 Telegram</button>
          </div>
          <div class="form-row">
            <input class="field" id="sponsorTitleInput" placeholder="赞助位标题（广告主名称，留空=招租）" />
            <input class="field" id="sponsorTextInput" placeholder="赞助位描述（一句话）" />
          </div>
          <div class="form-row">
            <input class="field" id="sponsorUrlInput" placeholder="赞助位链接 https://…（非 https 忽略）" />
          </div>''')

# 9) saveSettings 带上 sponsor（仅当已从 /api/state 回填过，避免未加载就保存时误清）
rep('''        nezhaToken: document.getElementById("nezhaTokenInput").value.trim(),
        ...extra,''',
    '''        nezhaToken: document.getElementById("nezhaTokenInput").value.trim(),
        ...(document.getElementById("sponsorTitleInput").dataset.loaded ? {
          sponsorTitle: document.getElementById("sponsorTitleInput").value.trim(),
          sponsorText: document.getElementById("sponsorTextInput").value.trim(),
          sponsorUrl: document.getElementById("sponsorUrlInput").value.trim(),
        } : {}),
        ...extra,''')

# 10) DICT 头部加 5 行（长词在前）
dict_rows = '''      ["广告位招租", "Ad space available", "広告枠募集中", "광고 자리 모집", "Espace pub disponible", "Werbefläche frei", "Espacio publicitario", "Spazio pubblicitario", "Espaço publicitário", "Рекламное место", "Advertentieruimte", "Miejsce reklamowe", "Annonsplats ledig"],
      ["查看招商", "Advertise with us", "広告掲載について", "광고 안내 보기", "Voir les offres pub", "Werbung schalten", "Ver publicidad", "Pubblicità", "Ver publicidade", "Реклама у нас", "Adverteren", "Reklama", "Annonsera"],
      ["广告招商", "Advertise", "広告掲載", "광고 모집", "Publicité", "Werbung", "Publicidad", "Pubblicità", "Publicidade", "Реклама", "Adverteren", "Reklama", "Annonsering"],
      ["赞助位", "Sponsored", "スポンサー枠", "스폰서 자리", "Sponsorisé", "Gesponsert", "Patrocinado", "Sponsorizzato", "Patrocinado", "Спонсор", "Gesponsord", "Sponsorowane", "Sponsrat"],
      ["赞助", "Sponsored", "スポンサー", "스폰서", "Sponsorisé", "Gesponsert", "Patrocinado", "Sponsorizzato", "Patrocinado", "Спонсор", "Gesponsord", "Sponsorowane", "Sponsrat"],
'''
rep('    var DICT = [\n', '    var DICT = [\n' + dict_rows)

# 11) 赞助卡 CSS（插主页 </style> 前，即第 3 个 </style>；用唯一锚点：响应式覆盖层尾部附近找 fx-row nowrap 行后插入）
css = '''
    /* ---------- 赞助位卡 ---------- */
    .sponsor-card { margin: 10px 0 2px; padding: 12px 14px; border-radius: 14px; border: 1px dashed var(--border, rgba(251,191,36,.45)); background: var(--card-bg); font-size: 12.5px; line-height: 1.65; box-sizing: border-box; width: 100%; }
    .sponsor-card .sp-title { font-weight: 750; color: var(--text-main); font-size: 13px; letter-spacing: .04em; }
    .sponsor-card .sp-text { color: var(--text-sub); margin-top: 2px; overflow-wrap: anywhere; }
    .sponsor-card .sp-link { display: inline-block; margin-top: 6px; font-weight: 700; }
    .sponsor-card a.sp-main { display: block; text-decoration: none; color: inherit; }
    .sponsor-card a.sp-main:hover .sp-title { text-decoration: underline; }
    .sponsor-card .sp-tag { float: right; font-size: 10px; color: var(--text-sub); border: 1px solid var(--border, rgba(255,255,255,.2)); border-radius: 999px; padding: 0 7px; line-height: 1.7; }
    @media (max-width: 1079px) { .sponsor-card { max-width: 420px; } }
    @media (max-width: 780px) { .sponsor-card { max-width: none; } .sponsor-card .sp-link { min-height: 40px; line-height: 40px; } }
'''
rep('    .fx-row span, .fx-row b, .world-clock .wc-row span, .world-clock .wc-row b { white-space: nowrap; }',
    '    .fx-row span, .fx-row b, .world-clock .wc-row span, .world-clock .wc-row b { white-space: nowrap; }' + css)

# 12) 赞助卡 JS + 后台回填（插最后一个 </body> 前）
js = '''  <script>
  (function () {
    function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    var anchor = document.querySelector(".world-clock") || document.getElementById("fxLine");
    var card = null;
    if (anchor && anchor.parentNode && !document.querySelector(".sponsor-card")) {
      card = document.createElement("div");
      card.className = "sponsor-card";
      card.innerHTML = '<div class="sp-title">📣 赞助位</div>' +
        '<div class="sp-text">广告位招租 · 云服务/AI工具/VPS 精准触达开发者</div>' +
        '<a class="sp-link" href="/advertise">查看招商 →</a>';
      anchor.parentNode.insertBefore(card, anchor.nextSibling);
    }
    fetch("/api/state").then(function (r) { return r.json(); }).then(function (d) {
      var sp = d && d.sponsor;
      if (card && sp && sp.title && sp.url) {
        card.innerHTML = '<span class="sp-tag">赞助</span>' +
          '<a class="sp-main" href="' + esc(sp.url) + '" target="_blank" rel="sponsored noopener">' +
          '<div class="sp-title">📣 ' + esc(sp.title) + '</div>' +
          (sp.text ? '<div class="sp-text">' + esc(sp.text) + '</div>' : "") + '</a>';
      }
      var t = document.getElementById("sponsorTitleInput");
      if (t) {
        if (sp) {
          t.value = sp.title || "";
          document.getElementById("sponsorTextInput").value = sp.text || "";
          document.getElementById("sponsorUrlInput").value = sp.url || "";
        }
        t.dataset.loaded = "1";
      }
    }).catch(function () {});
  })();
  </script>
'''
idx = s.rfind('</body>')
assert idx > 0
s = s[:idx] + js + s[idx:]

io.open(p, 'w', encoding='utf-8').write(s)
io.open('workspace/sky-glob-portal/code.js', 'w', encoding='utf-8').write(s)
print('advertise patch ok')
