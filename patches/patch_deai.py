#!/usr/bin/env python3
# 去 AI 感：素面覆盖层 CSS + emoji 清理 JS + 平实文案
p = 'workspace/your_files/code.js'
s = open(p, encoding='utf-8').read()
assert '素面覆盖层' not in s

css = r'''
    /* ===== 素面覆盖层（去 AI 感）：像真人维护的个人书签页 ===== */
    :root { --plain-ink:#26241f; --plain-sub:#6f6a5e; --plain-line:#e3ded2; --plain-line2:#cfc8b8;
      --plain-bg:#faf9f6; --plain-card:#ffffff; --plain-accent:#34557a; --plain-warm:#8a5a2b; }
    html, body { background: var(--plain-bg) !important; color: var(--plain-ink) !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif !important; }
    .aurora, .grid-overlay, canvas#particles, .intro-overlay, .hero-side, .edge-video, .edge-shade,
    .orbit, .fun-star { display: none !important; }
    body.intro-active .container, body.intro-done .container { filter: none !important; transform: none !important; opacity: 1 !important; }
    .container { background: transparent !important; box-shadow: none !important; border: none !important;
      backdrop-filter: none !important; border-radius: 0 !important; }
    /* 顶栏与品牌 */
    .topbar { background: transparent !important; border: none !important; box-shadow: none !important;
      border-bottom: 1px solid var(--plain-line) !important; border-radius: 0 !important; padding-bottom: 12px !important; }
    .brand-dot { width: 10px !important; height: 10px !important; border-radius: 2px !important;
      background: var(--plain-warm) !important; box-shadow: none !important; }
    .brand-dot::after { display: none !important; }
    .brand-sky { font-size: 19px !important; font-weight: 700 !important; letter-spacing: 0 !important;
      background: none !important; -webkit-text-fill-color: var(--plain-ink) !important; color: var(--plain-ink) !important; }
    .brand-hub { font-size: 11px !important; letter-spacing: 0.12em !important; color: var(--plain-sub) !important;
      border-left: 1px solid var(--plain-line2) !important; }
    .brand-tag { display: none !important; }
    .topbar-actions { background: transparent !important; border: none !important; box-shadow: none !important;
      backdrop-filter: none !important; border-radius: 0 !important; }
    .action-pill, .lang-select { background: var(--plain-card) !important; color: var(--plain-ink) !important;
      border: 1px solid var(--plain-line) !important; border-radius: 6px !important; box-shadow: none !important;
      font-size: 13px !important; }
    .action-pill:hover, .lang-select:hover { border-color: var(--plain-line2) !important; transform: none !important; }
    .action-pill.primary { background: var(--plain-ink) !important; color: #fff !important; border-color: var(--plain-ink) !important; }
    .action-pill.primary * { color: #fff !important; }
    .action-pill small, .ib-sub { color: var(--plain-sub) !important; }
    .action-pill.primary small { color: #d8d3c8 !important; }
    .theme-menu { background: var(--plain-card) !important; border: 1px solid var(--plain-line) !important;
      border-radius: 8px !important; box-shadow: 0 6px 20px rgba(38,36,31,0.10) !important; backdrop-filter: none !important; }
    .theme-option { color: var(--plain-ink) !important; border-radius: 5px !important; }
    .theme-option:hover, .theme-option.active { background: #f3f0e9 !important; }
    /* 常用直达：一行普通链接 */
    .quick-row { background: transparent !important; border: none !important; box-shadow: none !important;
      border-radius: 0 !important; padding: 8px 2px !important; margin: 0 0 10px !important;
      border-bottom: 1px dashed var(--plain-line) !important; gap: 16px !important; }
    .quick-row .quick-title { background: none !important; color: var(--plain-sub) !important;
      font-size: 12.5px !important; font-weight: 600 !important; letter-spacing: 0 !important; padding: 0 !important; }
    .quick-chip { background: none !important; border: none !important; box-shadow: none !important;
      border-radius: 0 !important; padding: 2px 0 !important; font-size: 13.5px !important; font-weight: 500 !important;
      color: var(--plain-accent) !important; text-decoration: none !important; }
    .quick-chip:hover { transform: none !important; box-shadow: none !important;
      color: var(--plain-ink) !important; text-decoration: underline !important; text-underline-offset: 3px; }
    .quick-chip img { width: 15px !important; height: 15px !important; border-radius: 3px !important; }
    /* 侧边栏 */
    .toolbar { background: transparent !important; border: none !important; box-shadow: none !important;
      backdrop-filter: none !important; border-radius: 0 !important; }
    .tab { background: transparent !important; color: var(--plain-ink) !important; border: 1px solid transparent !important;
      border-radius: 6px !important; box-shadow: none !important; font-weight: 500 !important; }
    .tab:hover { background: #f3f0e9 !important; transform: none !important; }
    .tab.active { background: #efe9dc !important; border-color: var(--plain-line) !important; color: var(--plain-ink) !important; }
    .tab .count, .tab-count, .group-count { background: none !important; color: var(--plain-sub) !important;
      border: none !important; font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; }
    .mini-btn, .group-toggle { background: var(--plain-card) !important; color: var(--plain-ink) !important;
      border: 1px solid var(--plain-line) !important; border-radius: 6px !important; box-shadow: none !important; }
    .mini-btn:hover { border-color: var(--plain-line2) !important; background: #f7f5f0 !important; transform: none !important; }
    .mini-btn.active { background: #efe9dc !important; border-color: var(--plain-line2) !important; }
    .fx-line, .world-clock { background: var(--plain-card) !important; border: 1px solid var(--plain-line) !important;
      border-radius: 8px !important; box-shadow: none !important; color: var(--plain-sub) !important; }
    .fx-title, .world-clock .wc-title { color: var(--plain-ink) !important; border-bottom: 1px solid var(--plain-line) !important;
      letter-spacing: 0.02em !important; }
    .fx-row:hover, .world-clock .wc-row:hover { background: #f7f5f0 !important; }
    .fx-row b, .world-clock .wc-row b { color: var(--plain-ink) !important;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; font-weight: 600 !important; }
    /* Hero */
    .hero-eyebrow { background: none !important; border: none !important; color: var(--plain-sub) !important;
      padding: 0 !important; font-size: 12.5px !important; letter-spacing: 0.02em !important; border-radius: 0 !important; }
    .hero h1 { font-size: 30px !important; line-height: 1.35 !important; font-weight: 700 !important;
      letter-spacing: 0 !important; filter: none !important; color: var(--plain-ink) !important;
      font-family: Georgia, "Songti SC", "SimSun", serif !important; }
    .hero h1 .h1-a, .hero h1 .h1-b, .en-one, .en-page, .en-sub, .en-star {
      font-size: inherit !important; font-style: normal !important; font-weight: 700 !important;
      letter-spacing: 0 !important; transform: none !important; background: none !important;
      -webkit-text-stroke: 0 !important; -webkit-text-fill-color: var(--plain-ink) !important;
      color: var(--plain-ink) !important; text-shadow: none !important; filter: none !important; display: inline !important; }
    .en-star { color: var(--plain-warm) !important; -webkit-text-fill-color: var(--plain-warm) !important; font-size: 0.7em !important; }
    .hero h1::before, .hero h1::after, .h1-b::before, .h1-b::after { display: none !important; content: none !important; }
    .hero .desc, .hero-desc { color: #4c483f !important; font-size: 14.5px !important; line-height: 1.75 !important; }
    .hero-meta { color: var(--plain-sub) !important; }
    .hero-meta .weather-chip, .hero-meta > span, .date-chip, .quote-chip {
      background: none !important; border: none !important; box-shadow: none !important;
      color: var(--plain-sub) !important; padding: 0 !important; border-radius: 0 !important; font-size: 13px !important; }
    .hero-meta .quote, .daily-quote { font-style: italic; color: var(--plain-sub) !important; }
    .weather-pop { background: var(--plain-card) !important; border: 1px solid var(--plain-line) !important;
      border-radius: 8px !important; box-shadow: 0 6px 20px rgba(38,36,31,0.10) !important; color: var(--plain-ink) !important; }
    /* 搜索 */
    .search-box { background: var(--plain-card) !important; border: 1px solid var(--plain-line2) !important;
      border-radius: 8px !important; box-shadow: none !important; backdrop-filter: none !important; }
    .search-box:focus-within { border-color: var(--plain-accent) !important; box-shadow: none !important; transform: none !important; }
    .search-box input { color: var(--plain-ink) !important; background: transparent !important; }
    .search-box input::placeholder { color: #a39c8d !important; }
    .engine-select { background: transparent !important; color: var(--plain-sub) !important; border: none !important; }
    .search-btn, .search-box button[type="submit"], .search-box .btn-primary {
      background: var(--plain-ink) !important; color: #fff !important; border: 1px solid var(--plain-ink) !important;
      border-radius: 6px !important; box-shadow: none !important; }
    .search-btn:hover { background: #3a372f !important; transform: none !important; }
    /* 统计与节点卡 */
    .hero-stats .stat { background: transparent !important; border: 1px solid var(--plain-line) !important;
      border-radius: 8px !important; box-shadow: none !important; }
    .hero-stats .stat:hover { transform: none !important; border-color: var(--plain-line2) !important; }
    .hero-stats .stat b, .hero-stats .stat strong, .stat-num { background: none !important;
      -webkit-text-fill-color: var(--plain-ink) !important; color: var(--plain-ink) !important;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; font-weight: 700 !important; }
    .hero-stats .stat span, .stat-label { color: var(--plain-sub) !important; }
    .edge-card { background: var(--plain-card) !important; border: 1px solid var(--plain-line) !important;
      border-radius: 8px !important; box-shadow: none !important; color: var(--plain-ink) !important; }
    .edge-card-head, .edge-loc, .edge-row span { color: var(--plain-sub) !important; text-shadow: none !important; }
    .edge-row { border-top: 1px solid var(--plain-line) !important; }
    .edge-row strong { color: var(--plain-ink) !important; text-shadow: none !important;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; font-weight: 600 !important; }
    .edge-colo { font-size: 30px !important; font-style: normal !important; font-weight: 700 !important;
      letter-spacing: 0.04em !important; transform: none !important; background: none !important;
      -webkit-text-fill-color: var(--plain-ink) !important; color: var(--plain-ink) !important;
      text-shadow: none !important; filter: none !important;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; }
    .edge-colo::after { display: none !important; }
    .edge-status, .probe-strip, .nezha-strip { background: #f7f5f0 !important; border: 1px solid var(--plain-line) !important;
      border-radius: 6px !important; color: var(--plain-ink) !important; box-shadow: none !important; }
    .edge-status a, .probe-strip a, .nezha-strip a { color: var(--plain-accent) !important; }
    .edge-replay { display: none !important; }
    /* 卡片 */
    .group-title { color: var(--plain-ink) !important; font-size: 16px !important; font-weight: 700 !important;
      font-family: Georgia, "Songti SC", "SimSun", serif !important; }
    .group-line { background: var(--plain-line) !important; height: 1px !important; }
    .card { background: var(--plain-card) !important; border: 1px solid var(--plain-line) !important;
      border-radius: 8px !important; box-shadow: none !important; backdrop-filter: none !important;
      transition: border-color .15s ease, background .15s ease !important; }
    .card:hover { transform: none !important; border-color: var(--plain-line2) !important;
      background: #fdfcf9 !important; box-shadow: none !important; }
    .card-icon, .card-favicon { border-radius: 6px !important; box-shadow: none !important; }
    .card:hover .card-icon, .card:hover .card-favicon { transform: none !important; }
    .card-title { color: var(--plain-ink) !important; font-weight: 600 !important; }
    .card-desc { color: var(--plain-sub) !important; }
    .card-cat, .card-domain, .card-ms { color: #a39c8d !important; background: none !important; border: none !important;
      padding: 0 !important; font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; font-size: 11.5px !important; }
    .card-arrow { color: var(--plain-line2) !important; }
    .recent-row { color: var(--plain-sub) !important; }
    .recent-chip { background: none !important; border: none !important; color: var(--plain-accent) !important;
      border-radius: 0 !important; box-shadow: none !important; }
    .recent-chip:hover { text-decoration: underline; transform: none !important; }
    /* 页脚与浮层 */
    footer { color: var(--plain-sub) !important; border-top: 1px solid var(--plain-line) !important;
      background: transparent !important; }
    .footer-links a { color: var(--plain-sub) !important; background: none !important; border: none !important;
      border-radius: 0 !important; padding: 0 !important; }
    .footer-links a:hover { color: var(--plain-ink) !important; text-decoration: underline; }
    .modal, .tools-drawer, .note-pop, .cmdk { background: var(--plain-card) !important; color: var(--plain-ink) !important;
      border: 1px solid var(--plain-line) !important; border-radius: 10px !important;
      box-shadow: 0 12px 36px rgba(38,36,31,0.14) !important; backdrop-filter: none !important; }
    .cmdk-item { border-radius: 5px !important; color: var(--plain-ink) !important; }
    .cmdk-item.sel { background: #f3f0e9 !important; box-shadow: none !important; }
    .cmdk-badge { color: var(--plain-sub) !important; letter-spacing: 0.02em !important; }
    input, textarea, select { border-radius: 6px !important; }
    .fun-toast { background: var(--plain-ink) !important; color: #fff !important; border-radius: 6px !important;
      box-shadow: 0 6px 20px rgba(38,36,31,0.18) !important; }
    ::selection { background: #e8e0cd !important; color: var(--plain-ink) !important; }
    * { scrollbar-color: #cfc8b8 transparent; }
'''

anchor = '    @media (prefers-reduced-motion: reduce) { .intro-overlay { display: none; } }'
assert anchor in s
s = s.replace(anchor, css + '\n' + anchor, 1)

# 文案平实化（配置默认值 + DICT 中文列同步，避免 i18n 匹配失效：只改配置与占位轮换，DICT 原行保留匹配旧文案无害）
s = s.replace(
  '"Sky Glob 是运行在 Cloudflare 边缘网络上的个人导航台：AI 与开发、云与域名、网络代理、实用工具、创作灵感，一页直达。站点全部实测清理，星标与热度云端同步，十套皮肤随心切换——打开即用，不绕路。"',
  '"自己常用的站点，整理在一页。AI、云服务、网络工具、创作类都有，点开就能用。星标和点击热度会同步，换设备也不丢。"', 1)
s = s.replace('footerNote: "Sky Glob · Powered by Cloudflare Workers & KV — 轻、快、随处可达"',
              'footerNote: "Sky Glob · 自己维护的导航页，跑在 Cloudflare Workers 上"', 1)
s = s.replace(
  'var phrases = ["搜索站点（支持拼音首字母、!gh 命令），Enter 打开首个结果", "试试输入 !yt 搜视频，!gh 搜代码…", "想找什么？星探帮你巡天…", "输入拼音首字母也能找，比如 ymz…"];',
  'var phrases = ["搜索站点，或输入关键词回车用 Google 搜", "支持拼音首字母，比如 ymz", "试试 !gh 搜 GitHub、!yt 搜 YouTube", "按 Ctrl+K 可以快速跳转"];', 1)

# emoji 清理 JS（幂等，只跑两次，不观察 DOM）
js = r'''
<script>
(function () {
  // 去 emoji：只清理 UI 文本，跑两次（立即 + 延迟等动态内容），不持续观察
  var FLAGS = {"\u{1F1E8}\u{1F1F3}":"CN ","\u{1F1FA}\u{1F1F8}":"US ","\u{1F1E9}\u{1F1EA}":"DE ",
    "\u{1F1EB}\u{1F1F7}":"FR ","\u{1F1EA}\u{1F1FA}":"EU ","\u{1F1EF}\u{1F1F5}":"JP "};
  var EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}\u{1F100}-\u{1F1FF}\u{1F200}-\u{1F2FF}\u{1F900}-\u{1F9FF}\u{2B00}-\u{2BFF}]/gu;
  function cleanText(t) {
    for (var k in FLAGS) t = t.split(k).join(FLAGS[k]);
    return t.replace(EMOJI, "").replace(/[ \t]{2,}/g, " ").replace(/^ +/, "");
  }
  function clean() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE" || p.tagName === "TEXTAREA") return NodeFilter.FILTER_REJECT;
        return /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) { var v = cleanText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
    var si = document.querySelector(".search-box input");
    if (si && /星探|巡天/.test(si.placeholder || "")) si.placeholder = "搜索站点，或输入关键词回车用 Google 搜";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", clean); else clean();
  setTimeout(clean, 1200);
  setTimeout(clean, 3500);
})();
</script>
'''
idx = s.rfind('</body>')
assert idx > 0
s = s[:idx] + js + s[idx:]
s = s.replace("sky-glob-v9", "sky-glob-v10", 1)
open(p, 'w', encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js', 'w', encoding='utf-8').write(s)
print('deai patch ok')
