p='workspace/your_files/code.js'
s=open(p,encoding='utf-8').read()
def rep(old,new,label):
    global s
    assert old in s, label
    s=s.replace(old,new,1)

# ---- head: meta / OG / favicon / manifest ----
rep('''  <title>${escapeHtml(config.brandName)}</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌐</text></svg>" />''',
'''  <title>${escapeHtml(config.brandName)} · ${escapeHtml(config.headline)}</title>
  <meta name="description" content="${escapeHtml(config.description)}" />
  <meta name="theme-color" content="#070b14" />
  <link rel="canonical" href="https://sts.loc.cc/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Sky Glob" />
  <meta property="og:title" content="${escapeHtml(config.brandName)} · ${escapeHtml(config.headline)}" />
  <meta property="og:description" content="${escapeHtml(config.description)}" />
  <meta property="og:url" content="https://sts.loc.cc/" />
  <meta property="og:image" content="https://sts.loc.cc/assets/hero-poster.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(config.brandName)}" />
  <meta name="twitter:description" content="${escapeHtml(config.description)}" />
  <meta name="twitter:image" content="https://sts.loc.cc/assets/hero-poster.jpg" />
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icon-192.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/icon-180.png" />
  <link rel="manifest" href="/manifest.webmanifest" />''','meta')

# head 主题初始化支持 auto
rep('''        var skins = ["light", "starlight", "ocean", "emerald", "sakura", "violet", "sunset", "mono", "cyber", "matrix"];
        if (skins.indexOf(saved) !== -1) {
          document.documentElement.setAttribute("data-theme", saved);
        }''','''        var skins = ["light", "starlight", "ocean", "emerald", "sakura", "violet", "sunset", "mono", "cyber", "matrix", "auto"];
        if (skins.indexOf(saved) !== -1) {
          var resolved = saved === "auto"
            ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "starlight" : "light")
            : saved;
          document.documentElement.setAttribute("data-theme", resolved);
          document.documentElement.setAttribute("data-theme-pref", saved);
        }''','head-auto')

# ---- HTML: 问候 / 探针状态带 / 搜索提示 ----
rep('<div class="hero-eyebrow"><span class="live-dot"></span> EDGE ONLINE · ${escapeHtml(edge.colo)} · ${escapeHtml(locationText)}</div>',
    '<div class="hero-eyebrow"><span class="live-dot"></span> <span id="greeting">EDGE ONLINE</span> · ${escapeHtml(edge.colo)} · ${escapeHtml(locationText)}</div>','greeting')
rep('placeholder="输入关键词按 Enter 搜索网页，或实时筛选下方站点..."',
    'placeholder="搜索站点，或输入关键词按 Enter 搜网页（Ctrl+K 聚焦）"','placeholder')
rep('''    <div class="toolbar">''','''    <div class="probe-strip" id="probeStrip" hidden>
      <span class="live-dot"></span>
      <span id="probeStripText">域名探针加载中…</span>
      <a href="https://est.tst.loc.cc/" target="_blank" rel="noopener">查看探针 →</a>
    </div>

    <div class="toolbar">''','probe-strip')

# ---- 管理后台：导入导出/巡检/恢复备份 ----
rep('''            <button class="search-btn" type="button" id="pushStarsBtn">推送本地到 KV</button>
            <button class="mini-btn" type="button" id="pullStarsBtn">从 KV 拉取</button>''',
'''            <button class="search-btn" type="button" id="pushStarsBtn">推送本地到 KV</button>
            <button class="mini-btn" type="button" id="pullStarsBtn">从 KV 拉取</button>
            <button class="mini-btn" type="button" id="exportBtn">导出配置</button>
            <button class="mini-btn" type="button" id="importBtn">导入配置/书签</button>
            <input type="file" id="importFile" accept=".json,.html,.htm" hidden />
            <button class="mini-btn" type="button" id="healthBtn">立即巡检站点</button>
            <button class="mini-btn" type="button" id="restoreBackupBtn">恢复上一份备份</button>''','admin-btns')

# ---- CSS 追加 ----
css=r'''
    /* ===== 全面优化：探针带 / 最近访问 / 健康点 / 图标 / 移动端页签 ===== */
    .probe-strip {
      display: flex; align-items: center; gap: 9px; flex-wrap: wrap;
      padding: 10px 16px; margin-bottom: 16px; border-radius: 14px;
      background: var(--card-bg); border: 1px solid var(--card-border);
      font-size: 12.5px; color: var(--text-sub);
    }
    .probe-strip[hidden] { display: none; }
    .probe-strip strong { color: var(--text-main); }
    .probe-strip a { margin-left: auto; color: var(--tag-text); text-decoration: none; font-weight: 600; }
    .probe-strip a:hover { text-decoration: underline; }
    .recent-row {
      display: flex; gap: 10px; overflow-x: auto; padding: 2px 2px 10px;
      scrollbar-width: thin;
    }
    .recent-chip {
      flex: none; display: inline-flex; align-items: center; gap: 8px;
      padding: 8px 14px 8px 10px; border-radius: 999px; text-decoration: none;
      background: var(--card-bg); border: 1px solid var(--card-border);
      color: var(--text-main); font-size: 12.5px; font-weight: 550;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }
    .recent-chip:hover { transform: translateY(-1px); border-color: var(--card-hover-border); }
    .recent-chip img { width: 18px; height: 18px; border-radius: 5px; background: #fff; }
    .card-icon { position: relative; overflow: hidden; }
    .card-favicon {
      position: absolute; inset: 0; margin: auto; width: 24px; height: 24px;
      border-radius: 7px; background: #fff; padding: 2px; object-fit: contain;
    }
    .health-dot {
      width: 8px; height: 8px; border-radius: 50%; flex: none;
      background: #ef4444; box-shadow: 0 0 8px rgba(239,68,68,0.8);
    }
    .card.dragging { opacity: 0.45; }
    .card.drag-over { border-color: var(--star-active); }
    @media (max-width: 780px) {
      .tabs { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; }
      .tabs::-webkit-scrollbar { display: none; }
      .tab { flex: none; }
      .sort-controls { flex: none; }
      .toolbar { flex-wrap: nowrap; }
    }
'''
rep('  </style>', css+'  </style>','css')

# ---- STORAGE_KEYS 增加 recent/order ----
rep('''      sortMode: "sky_glob_sort_mode",
      adminPwd: "sky_glob_admin_pwd",''','''      sortMode: "sky_glob_sort_mode",
      adminPwd: "sky_glob_admin_pwd",
      recent: "sky_glob_recent",
      order: "sky_glob_order",''','storage-keys')

# 本地拖拽顺序应用
rep('''    const FAV_TAB = "__FAV__";''','''    const FAV_TAB = "__FAV__";
    (function applyLocalOrder() {
      try {
        const order = JSON.parse(localStorage.getItem("sky_glob_order") || "[]");
        if (Array.isArray(order) && order.length) {
          const rank = new Map(order.map((u, i) => [u, i]));
          CONFIG.links.sort((a, b) => (rank.get(a.url) ?? 9999) - (rank.get(b.url) ?? 9999));
        }
      } catch (e) {}
    })();''','local-order')

# ---- 自动皮肤 ----
rep('''      { id: "matrix", name: "矩阵终端", icon: "💻", swatch: "linear-gradient(135deg,#00ff88,#02120a)" },''',
'''      { id: "matrix", name: "矩阵终端", icon: "💻", swatch: "linear-gradient(135deg,#00ff88,#02120a)" },
      { id: "auto", name: "跟随系统", icon: "◑", swatch: "linear-gradient(135deg,#f4f7fb 50%,#070b14 50%)" },''','auto-theme')
rep('''    function currentTheme() {
      const id = htmlEl.getAttribute("data-theme");
      return THEMES.find((t) => t.id === id) || THEMES[0];
    }''','''    function resolveTheme(id) {
      if (id !== "auto") return id;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "starlight" : "light";
    }
    function currentTheme() {
      const pref = htmlEl.getAttribute("data-theme-pref") || htmlEl.getAttribute("data-theme");
      return THEMES.find((t) => t.id === pref) || THEMES[0];
    }''','resolve-theme')
rep('''        btn.addEventListener("click", () => {
          htmlEl.setAttribute("data-theme", t.id);
          try { localStorage.setItem(STORAGE_KEYS.theme, t.id); } catch (e) {}''',
'''        btn.addEventListener("click", () => {
          htmlEl.setAttribute("data-theme", resolveTheme(t.id));
          htmlEl.setAttribute("data-theme-pref", t.id);
          try { localStorage.setItem(STORAGE_KEYS.theme, t.id); } catch (e) {}''','theme-click')
# 系统深浅变化时 auto 跟随
rep('''    themeToggle.addEventListener("click", (e) => {''',
'''    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (htmlEl.getAttribute("data-theme-pref") === "auto") {
        htmlEl.setAttribute("data-theme", resolveTheme("auto"));
      }
    });
    themeToggle.addEventListener("click", (e) => {''','auto-listen')

# ---- 键盘快捷键 ----
rep('''    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeThemeMenu();
    });''','''    document.addEventListener("keydown", (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
        return;
      }
      if (e.key === "Escape") {
        closeThemeMenu();
        if (document.activeElement === searchInput) {
          searchInput.value = "";
          searchQuery = "";
          renderCards();
          searchInput.blur();
        }
        return;
      }
      if (typing) return;
      if (e.key === "/") {
        e.preventDefault();
        searchInput.focus();
        return;
      }
      const tabKeys = ["全部", FAV_TAB, ...CONFIG.categories.filter((c) => c !== "全部")];
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= tabKeys.length) {
        activeCategory = tabKeys[n - 1];
        renderTabs();
        renderCards();
      }
    });''','keyboard')

open(p,'w',encoding='utf-8').write(s)
print("front part1 ok",len(s.encode()))
