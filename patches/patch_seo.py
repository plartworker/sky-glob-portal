p='workspace/your_files/code.js'
s=open(p,encoding='utf-8').read()
def rep(old,new,label):
    global s
    assert old in s, label
    s=s.replace(old,new,1)

INDEXNOW_KEY="681a05e9d65a47c180d2aaf2079b26e4"

# 分类落地页定义 + SEO 路由
seo_routes=r'''
    const CATEGORY_PAGES = {
      "/ai": { cat: "AI 与开发", title: "AI 与开发工具导航", desc: "ChatGPT、Claude、DeepSeek、GitHub 等 AI 与开发工具入口汇总，Sky Glob 精选导航。" },
      "/cloud": { cat: "云与域名", title: "云服务与域名工具导航", desc: "Cloudflare、Oracle Cloud、域名注册与探针监控等云与域名工具入口汇总。" },
      "/network": { cat: "网络与代理", title: "网络与代理工具导航", desc: "IP 纯净度检测、订阅转换、端口检查、BGP 查询等网络工具入口汇总。" },
      "/tools": { cat: "实用工具", title: "实用在线工具导航", desc: "图床、CyberChef、IT-Tools、图片压缩等实用在线工具入口汇总。" },
      "/creative": { cat: "创作与灵感", title: "创作与灵感工具导航", desc: "Suno、Midjourney、Excalidraw、Photopea 等 AI 创作与设计工具入口汇总。" },
    };

    if (url.pathname === "/sitemap.xml" && method === "GET") {
      const today = new Date().toISOString().slice(0, 10);
      const urls = ["https://sts.loc.cc/", ...Object.keys(CATEGORY_PAGES).map((x) => "https://sts.loc.cc" + x)];
      const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls.map((u) => "  <url><loc>" + u + "</loc><lastmod>" + today + "</lastmod><changefreq>weekly</changefreq><priority>" + (u.endsWith("/") ? "1.0" : "0.8") + "</priority></url>").join("\n") +
        "\n</urlset>";
      return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=86400" } });
    }

    if (url.pathname === "/llms.txt" && method === "GET") {
      const state = await loadState(env);
      const lines = [
        "# Sky Glob · Edge Hub",
        "",
        "> Sky Glob 是一个部署在 Cloudflare 边缘网络上的个人导航台（https://sts.loc.cc/），",
        "> 汇总 AI 与开发、云与域名、网络与代理、实用工具、创作与灵感五类精选站点，",
        "> 支持命令搜索（!gh/!b/!yt）、拼音首字母筛选、11 套皮肤、PWA、多设备同步。",
        "",
        "## 分类页",
        "- [AI 与开发](https://sts.loc.cc/ai): ChatGPT、Claude、DeepSeek、GitHub 等",
        "- [云与域名](https://sts.loc.cc/cloud): Cloudflare、Oracle Cloud、域名工具",
        "- [网络与代理](https://sts.loc.cc/network): IP 检测、订阅转换、端口检查",
        "- [实用工具](https://sts.loc.cc/tools): 图床、CyberChef、IT-Tools",
        "- [创作与灵感](https://sts.loc.cc/creative): Suno、Midjourney、Excalidraw",
        "",
        "## 全部站点",
        ...state.config.links.map((l) => "- [" + l.title + "](" + l.url + "): " + l.desc + "（" + l.category + "）"),
        "",
        "## 相关",
        "- [域名探针](https://est.tst.loc.cc/): 自建域名可用性与延迟监控",
      ];
      return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=86400" } });
    }

    if (url.pathname === "/INDEXNOW_KEY_PLACEHOLDER.txt" && method === "GET") {
      return new Response("INDEXNOW_KEY_PLACEHOLDER", { headers: { "content-type": "text/plain; charset=utf-8" } });
    }

'''
seo_routes=seo_routes.replace("INDEXNOW_KEY_PLACEHOLDER", INDEXNOW_KEY)
rep('    if (url.pathname === "/manifest.webmanifest" && method === "GET") {',
    seo_routes+'    if (url.pathname === "/manifest.webmanifest" && method === "GET") {','seo-routes')

# robots 升级
rep('''      return new Response("User-agent: *\\nAllow: /\\nDisallow: /api/\\n", {''',
'''      return new Response(
        "User-agent: *\\nAllow: /\\nDisallow: /api/\\n\\n" +
        "User-agent: GPTBot\\nAllow: /\\n\\n" +
        "User-agent: ClaudeBot\\nAllow: /\\n\\n" +
        "User-agent: PerplexityBot\\nAllow: /\\n\\n" +
        "User-agent: Bingbot\\nAllow: /\\n\\n" +
        "Sitemap: https://sts.loc.cc/sitemap.xml\\n", {''','robots')

# 首页/分类页渲染：404 判断放行分类页
rep('''    if (url.pathname !== "/" && url.pathname !== "/index.html") {''',
'''    const categoryPage = CATEGORY_PAGES[url.pathname] || null;
    if (url.pathname !== "/" && url.pathname !== "/index.html" && !categoryPage) {''','cat-404')
rep('''      renderHTML(state.config, edgeInfo, {
        kvEnabled: state.kvEnabled,''','''      renderHTML(state.config, edgeInfo, {
        page: categoryPage ? { ...categoryPage, path: url.pathname } : null,
        kvEnabled: state.kvEnabled,''','cat-render')

# renderHTML: title/meta/JSON-LD/noscript/初始分类
rep('''function renderHTML(config, edge, cloud) {''','''function renderHTML(config, edge, cloud) {
  const page = cloud.page || null;
  const pageTitle = page
    ? page.title + " · Sky Glob 导航台"
    : "Sky Glob 导航台 · AI工具/云服务/开发者站点导航";
  const pageDesc = page
    ? page.desc
    : "Sky Glob 是部署在 Cloudflare 边缘网络的个人导航台，汇总 AI 与开发、云与域名、网络与代理、实用工具、创作与灵感五类精选站点，支持命令搜索、拼音筛选、11 套皮肤与多设备同步。";
  const canonical = "https://sts.loc.cc" + (page ? page.path : "/");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sky Glob 导航台",
    alternateName: "Sky Glob · Edge Hub",
    url: "https://sts.loc.cc/",
    description: pageDesc,
    inLanguage: "zh-CN",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://sts.loc.cc/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }).replace(/</g, "\\\\u003c");
  const noscriptLinks = config.links
    .map((l) => '<li><a href="' + escapeAttr(l.url) + '">' + escapeHtml(l.title) + "</a> - " + escapeHtml(l.desc) + "（" + escapeHtml(l.category) + "）</li>")
    .join("");''','render-seo-vars')

rep('''  <title>${escapeHtml(config.brandName)} · ${escapeHtml(config.headline)}</title>
  <meta name="description" content="${escapeHtml(config.description)}" />''',
'''  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(pageDesc)}" />
  <meta name="keywords" content="导航台,网址导航,AI工具导航,开发者工具,云服务导航,Cloudflare,个人导航页,Sky Glob" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="author" content="Sky Glob" />''','meta-seo')
rep('<link rel="canonical" href="https://sts.loc.cc/" />',
    '<link rel="canonical" href="${canonical}" />\n  <link rel="alternate" hreflang="zh-CN" href="${canonical}" />','canonical')
rep('''  <meta property="og:title" content="${escapeHtml(config.brandName)} · ${escapeHtml(config.headline)}" />
  <meta property="og:description" content="${escapeHtml(config.description)}" />
  <meta property="og:url" content="https://sts.loc.cc/" />''',
'''  <meta property="og:title" content="${escapeHtml(pageTitle)}" />
  <meta property="og:description" content="${escapeHtml(pageDesc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:locale" content="zh_CN" />''','og-seo')
rep('''  <link rel="manifest" href="/manifest.webmanifest" />''',
'''  <link rel="manifest" href="/manifest.webmanifest" />
  <script type="application/ld+json">${jsonLd}</script>''','jsonld')

# noscript 清单 + 初始分类
rep('''    <section class="cards-wrap" id="cardsGrid"></section>''',
'''    <section class="cards-wrap" id="cardsGrid"></section>
    <noscript><h2>Sky Glob 精选站点</h2><ul>${noscriptLinks}</ul></noscript>''','noscript')
rep('''    let activeCategory = "全部";''',
'''    let activeCategory = ${JSON.stringify(page ? page.cat : "全部")};''','init-cat')

open(p,'w',encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js','w',encoding='utf-8').write(s)
print("seo ok",len(s.encode()),"indexnow key",INDEXNOW_KEY)
