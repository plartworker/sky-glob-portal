#!/usr/bin/env python3
# 全设备兼容：响应式覆盖层（手机/平板/电脑）+ viewport-fit
p = 'workspace/your_files/code.js'
s = open(p, encoding='utf-8').read()
assert '全设备兼容覆盖层' not in s

# 1) viewport-fit=cover（刘海屏安全区）
s = s.replace('<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
              '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />', 1)

css = r'''
    /* ===== 全设备兼容覆盖层：320 手机 → 平板 → 电脑 ===== */
    html, body { overflow-x: clip; }
    @supports not (overflow: clip) { html, body { overflow-x: hidden; } }
    img, video, canvas { max-width: 100%; }
    body { -webkit-tap-highlight-color: transparent; }
    .container { box-sizing: border-box; }
    .card-title, .card-desc, .card-domain, .desc, .edge-loc, .probe-strip, .nezha-strip {
      overflow-wrap: break-word; word-break: break-word; }
    /* 华为/小米旧内核兜底：color-mix 不支持时容器有实色底 */
    .container { background-color: var(--glass-bg); }
    .topbar-actions, .theme-menu, .cmdk, .note-pop, .tools-drawer, .weather-pop {
      -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
    .modal { max-width: calc(100vw - 24px); }

    /* 平板横屏/小笔记本 1024-1079：保持单列整齐，Hero 双栏，卡片 3 列 */
    @media (min-width: 921px) and (max-width: 1079px) {
      body { padding: 24px 18px 44px; }
      .container { max-width: 980px; padding: 28px 30px 24px; }
      .hero { grid-template-columns: minmax(0, 1.35fr) minmax(280px, 0.85fr); }
      .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .toolbar { flex-wrap: wrap; }
      .tabs { flex-wrap: wrap; }
    }
    /* 平板竖屏 768-920：Hero 单列（节点卡全宽在下），卡片 2 列，统计 4 列 */
    @media (min-width: 641px) and (max-width: 920px) {
      body { padding: 20px 14px 40px; }
      .container { padding: 26px 24px 22px; border-radius: 26px; }
      .hero { grid-template-columns: 1fr; gap: 18px; }
      .edge-card { width: 100%; box-sizing: border-box; }
      .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .hero-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
      .topbar { flex-wrap: wrap; row-gap: 10px; }
      .toolbar { flex-wrap: wrap; row-gap: 10px; }
      .tabs { flex-wrap: wrap; }
    }
    /* 手机 ≤640（主流 375-430 + 大屏/折叠 430-600） */
    @media (max-width: 640px) {
      body { padding: 12px 8px calc(28px + env(safe-area-inset-bottom));
        padding-left: calc(8px + env(safe-area-inset-left));
        padding-right: calc(8px + env(safe-area-inset-right)); }
      .container { padding: 18px 14px 18px; border-radius: 22px; width: 100%; }
      /* 顶栏两行：品牌一行，胶囊一行横向滚动 */
      .topbar { flex-direction: column; align-items: stretch; gap: 10px; margin-bottom: 14px;
        padding-top: env(safe-area-inset-top); }
      .brand { justify-content: flex-start; }
      .topbar-actions { flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch;
        scrollbar-width: none; max-width: 100%; }
      .topbar-actions::-webkit-scrollbar { display: none; }
      .topbar-actions .action-pill { flex: none; min-height: 40px; font-size: 13px; padding: 8px 11px; }
      .lang-select { min-height: 40px; font-size: 16px; min-width: 76px; }
      /* 常用直达：换行整齐，触摸 ≥40px */
      .quick-row { gap: 8px; padding: 10px 12px; margin-bottom: 14px; }
      .quick-chip { min-height: 40px; box-sizing: border-box; }
      /* Hero */
      .hero { grid-template-columns: 1fr; gap: 16px; margin-bottom: 16px; }
      .hero h1 { font-size: clamp(30px, 11vw, 42px); line-height: 1.15; }
      h1 .h1-a, h1 .h1-b { white-space: normal; }
      .hero-side { display: none; }
      .hero .desc { font-size: 14px; line-height: 1.75; }
      .hero-meta span { white-space: normal; }
      .hero-meta .meta-quote { white-space: normal; }
      /* 搜索框：一行装下，输入 16px 防 iOS 放大 */
      .search-box { flex-wrap: nowrap; padding: 6px; gap: 6px; }
      .search-box select, .search-box input, .search-box button { min-height: 42px; }
      .search-box input { font-size: 16px; min-width: 0; flex: 1; }
      .search-box select { font-size: 16px; max-width: 92px; }
      .search-btn { width: auto; flex: none; padding: 0 16px; }
      input, select, textarea, .field { font-size: 16px !important; }
      /* 统计 2x2 */
      .hero-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
      /* 节点卡全宽 */
      .edge-card { width: 100%; box-sizing: border-box; }
      .edge-colo { font-size: clamp(38px, 13vw, 52px); }
      .edge-card .probe-strip, .edge-card .nezha-strip { flex-wrap: wrap; row-gap: 4px; }
      /* 分类横滑 + 侧栏控件全宽 */
      .toolbar { flex-direction: column; align-items: stretch; gap: 10px; position: static; }
      .tabs { flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch;
        scrollbar-width: none; padding-bottom: 4px; }
      .tabs::-webkit-scrollbar { display: none; }
      .tab { flex: none; min-height: 40px; }
      .sort-controls { flex-direction: column; align-items: stretch; width: 100%; }
      .sort-controls .mini-btn, .group-toggle { min-height: 42px; width: 100%; text-align: left; }
      .group-panel .mini-btn { min-height: 40px; }
      .fx-line, .world-clock { width: 100%; box-sizing: border-box; max-width: none; margin-left: 0; margin-right: 0; }
      .fx-row, .world-clock .wc-row { flex-wrap: nowrap; }
      /* 卡片 1 列（密度模式也不挤） */
      .cards, body.density-compact .cards { grid-template-columns: 1fr; }
      body.density-list .cards { grid-template-columns: 1fr; }
      .card { min-height: 0; }
      .star-btn { min-width: 40px; min-height: 40px; }
      /* 弹窗/抽屉/面板 */
      .modal { width: calc(100vw - 24px); max-width: calc(100vw - 24px);
        max-height: calc(100vh - 32px); max-height: calc(100dvh - 32px); overflow-y: auto; }
      .tools-drawer { width: 100vw; max-width: 100vw;
        padding-bottom: env(safe-area-inset-bottom); }
      .cmdk-mask { padding: calc(10px + env(safe-area-inset-top)) 10px 10px; }
      .cmdk { max-width: calc(100vw - 20px); }
      .cmdk-list { max-height: 56vh; max-height: 56dvh; }
      .cmdk-item { min-height: 44px; }
      .note-pop { right: 12px; left: 12px; width: auto;
        bottom: calc(12px + env(safe-area-inset-bottom)); }
      .theme-menu { max-width: calc(100vw - 24px); }
      .weather-pop { max-width: calc(100vw - 24px); box-sizing: border-box; }
      #loginBox .form-row { flex-direction: column; align-items: stretch; flex-wrap: nowrap; }
      #loginBox .field, #loginBox button { width: 100%; box-sizing: border-box; min-height: 44px; }
      .fun-toast { max-width: calc(100vw - 32px); }
      footer { flex-wrap: wrap; row-gap: 8px; }
    }
    /* 小手机 ≤360（iPhone SE/老安卓） */
    @media (max-width: 360px) {
      body { padding-left: 6px; padding-right: 6px; }
      .container { padding: 14px 10px; border-radius: 18px; }
      .brand-sky { font-size: 18px; }
      .brand-hub { font-size: 9px; letter-spacing: 0.14em; }
      .hero h1 { font-size: clamp(27px, 10.5vw, 34px); }
      .quick-chip { font-size: 12.5px; padding: 7px 10px; }
      .search-box select { max-width: 78px; }
      .search-btn { padding: 0 12px; }
      .hero-stats { gap: 8px; }
    }
    /* 横屏手机：Hero 收紧，入场不占满 */
    @media (max-height: 500px) and (orientation: landscape) {
      .hero { margin-bottom: 12px; }
      .hero h1 { font-size: clamp(26px, 6vh, 36px); }
      .hero .desc { display: none; }
      .intro-overlay .intro-brand { font-size: 28px; }
      .cmdk-mask { padding-top: 10px; }
      .cmdk-list { max-height: 62vh; max-height: 62dvh; }
    }
'''
anchor = '    @media (prefers-reduced-motion: reduce) { .intro-overlay { display: none; } }'
assert anchor in s
s = s.replace(anchor, css + '\n' + anchor, 1)
s = s.replace('sky-glob-v13', 'sky-glob-v14', 1)
open(p, 'w', encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js', 'w', encoding='utf-8').write(s)
print('responsive patch ok')
