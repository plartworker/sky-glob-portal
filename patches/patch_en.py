import json

s = open('code.js').read()
guides = json.load(open('i18n-en/guides-1.json')) + json.load(open('i18n-en/guides-2.json'))
novel = json.load(open('i18n-en/novel.json'))

# 1. embed EN data before simplePage
en_data = ("const GUIDES_EN = " + json.dumps(guides, ensure_ascii=False) + ";\n"
           "const NOVEL_EN = " + json.dumps(novel, ensure_ascii=False) + ";\n\n")
assert 'const GUIDES_EN' not in s
s = s.replace('function simplePage(', en_data + 'function simplePage(', 1)

# 2. simplePage lang param + nav + hreflang
s = s.replace('function simplePage(title, desc, canonical, bodyHtml) {',
              'function simplePage(title, desc, canonical, bodyHtml, lang) {', 1)
s = s.replace('return "<!DOCTYPE html><html lang=\\"zh-CN\\"><head><meta charset=\\"UTF-8\\">" +',
              'const en = lang === "en";\n'
              '  const altPath = canonical.replace("https://pbizk.com", "");\n'
              '  const altHref = en ? "https://pbizk.com" + altPath.replace(/^\\/en/, "") : "https://pbizk.com/en" + altPath;\n'
              '  const showAlt = /^\\/(en\\/)?(guides|novel)/.test(altPath);\n'
              '  return "<!DOCTYPE html><html lang=\\"" + (en ? "en" : "zh-CN") + "\\"><head><meta charset=\\"UTF-8\\">" +', 1)
s = s.replace('"<link rel=\\"canonical\\" href=\\"" + canonical + "\\">" +',
              '"<link rel=\\"canonical\\" href=\\"" + canonical + "\\">" +\n'
              '    (showAlt ? "<link rel=\\"alternate\\" hreflang=\\"" + (en ? "zh-CN" : "en") + "\\" href=\\"" + altHref + "\\">" : "") +', 1)
old_nav = '"<nav><a href=\\"/\\">← Sky Glob 导航台</a><a href=\\"/guides\\">指南</a><a href=\\"/about\\">关于</a><a href=\\"/status\\">状态</a><a href=\\"/changelog\\">更新日志</a></nav>" +'
new_nav = ('(en ? "<nav><a href=\\"/\\">← Sky Glob</a><a href=\\"/en/guides\\">Guides</a><a href=\\"/en/novel\\">Novel</a><a href=\\"/about\\">About</a>" + '
           '(showAlt ? "<a href=\\"" + altHref + "\\">中文</a>" : "") + "</nav>"\n'
           '    : "<nav><a href=\\"/\\">← Sky Glob 导航台</a><a href=\\"/guides\\">指南</a><a href=\\"/novel\\">小说</a><a href=\\"/about\\">关于</a><a href=\\"/status\\">状态</a><a href=\\"/changelog\\">更新日志</a>" + '
           '(showAlt ? "<a href=\\"" + altHref + "\\">English</a>" : "") + "</nav>") +')
assert old_nav in s
s = s.replace(old_nav, new_nav, 1)

# 3. loadArticles fallback for -en kinds
s = s.replace('const fallback = kind === "guide" ? GUIDES : NOVEL.chapters;',
              'const fallback = kind === "guide" ? GUIDES : kind === "guide-en" ? GUIDES_EN : kind === "novel-en" ? NOVEL_EN.chapters : NOVEL.chapters;', 1)
s = s.replace('const rows = results.map((r) => kind === "guide" ? r : { ...r, no: r.cat });',
              'const rows = results.map((r) => kind.startsWith("guide") ? r : { ...r, no: r.cat });', 1)

# 4. sitemap EN urls
s = s.replace('...GUIDES.map((g) => "https://pbizk.com/guides/" + g.slug),',
              '...GUIDES.map((g) => "https://pbizk.com/guides/" + g.slug),\n'
              '        "https://pbizk.com/en/guides", ...GUIDES.map((g) => "https://pbizk.com/en/guides/" + g.slug),', 1)
s = s.replace('"https://pbizk.com/novel", ...NOVEL.chapters.map((c) => "https://pbizk.com/novel/" + c.slug),',
              '"https://pbizk.com/novel", ...NOVEL.chapters.map((c) => "https://pbizk.com/novel/" + c.slug),\n'
              '        "https://pbizk.com/en/novel", ...NOVEL.chapters.map((c) => "https://pbizk.com/en/novel/" + c.slug),', 1)

# 5. routes: guides index
s = s.replace('''    if (url.pathname === "/guides" && (method === "GET" || method === "HEAD")) {
      const guides = await loadArticles(env, "guide");
      const cats = [...new Set(guides.map((g) => g.cat || "指南"))];
      const body = "<p class=\\"meta\\">ORIGINAL GUIDES · 原创</p><h1>建站指南</h1>" +
        "<p class=\\"lead\\">域名、DNS、服务器、HTTPS 与边缘部署的实操经验，全部来自本站的真实运营过程。共 " + guides.length + " 篇，持续更新。</p>" +
        "<div class=\\"toolbar2\\"><div class=\\"chips\\" id=\\"chips\\"><button class=\\"chip on\\" data-cat=\\"\\">全部</button>" +''',
'''    if ((url.pathname === "/guides" || url.pathname === "/en/guides") && (method === "GET" || method === "HEAD")) {
      const en = url.pathname.startsWith("/en/");
      const P = en ? "/en" : "";
      const guides = await loadArticles(env, en ? "guide-en" : "guide");
      const cats = [...new Set(guides.map((g) => g.cat || (en ? "Guides" : "指南")))];
      const body = "<p class=\\"meta\\">ORIGINAL GUIDES" + (en ? "" : " · 原创") + "</p><h1>" + (en ? "Site Guides" : "建站指南") + "</h1>" +
        "<p class=\\"lead\\">" + (en ? "Hands-on notes on domains, DNS, servers, HTTPS and edge deployment, all from running this very site. " + guides.length + " guides and counting." : "域名、DNS、服务器、HTTPS 与边缘部署的实操经验，全部来自本站的真实运营过程。共 " + guides.length + " 篇，持续更新。") + "</p>" +
        "<div class=\\"toolbar2\\"><div class=\\"chips\\" id=\\"chips\\"><button class=\\"chip on\\" data-cat=\\"\\">" + (en ? "All" : "全部") + "</button>" +''', 1)
s = s.replace('"</div><input class=\\"gsearch\\" id=\\"gsearch\\" type=\\"search\\" placeholder=\\"搜索指南…\\"></div>" +',
              '"</div><input class=\\"gsearch\\" id=\\"gsearch\\" type=\\"search\\" placeholder=\\"" + (en ? "Search guides…" : "搜索指南…") + "\\"></div>" +', 1)
s = s.replace('guides.map((g) => "<a class=\\"gcard\\" href=\\"/guides/" + g.slug + "\\" data-cat=\\"" + escapeHtml(g.cat || "指南")',
              'guides.map((g) => "<a class=\\"gcard\\" href=\\"" + P + "/guides/" + g.slug + "\\" data-cat=\\"" + escapeHtml(g.cat || (en ? "Guides" : "指南"))', 1)
s = s.replace('"<div class=\\"gmeta\\"><span class=\\"tag\\">" + escapeHtml(g.cat || "指南") + "</span><span class=\\"meta\\">" + g.date + "</span></div>" +',
              '"<div class=\\"gmeta\\"><span class=\\"tag\\">" + escapeHtml(g.cat || (en ? "Guides" : "指南")) + "</span><span class=\\"meta\\">" + g.date + "</span></div>" +', 1)
s = s.replace('"</div><p class=\\"empty\\" id=\\"empty\\">没有匹配的指南，换个关键词试试。</p>" +',
              '"</div><p class=\\"empty\\" id=\\"empty\\">" + (en ? "No matching guides. Try another keyword." : "没有匹配的指南，换个关键词试试。") + "</p>" +', 1)
s = s.replace('"<div class=\\"foot\\">想搭同款导航站？看 <a href=\\"/advertise\\">代部署服务</a> · <a href=\\"/\\">回到导航台 →</a></div>" +',
              '"<div class=\\"foot\\">" + (en ? "Want a start page like this? See the <a href=\\"/advertise\\">deployment service</a> · <a href=\\"/\\">Back to Sky Glob →</a>" : "想搭同款导航站？看 <a href=\\"/advertise\\">代部署服务</a> · <a href=\\"/\\">回到导航台 →</a>") + "</div>" +', 1)
s = s.replace('''      return new Response(simplePage("建站指南 · Sky Glob 导航台", "域名注册、DNS 解析、VPS 选购、HTTPS 证书、Cloudflare Workers 部署与域名迁移的实操指南。",
        "https://pbizk.com/guides", body),''',
'''      return new Response(simplePage(en ? "Site Guides · Sky Glob" : "建站指南 · Sky Glob 导航台",
        en ? "Practical guides on domain registration, DNS, VPS buying, HTTPS certificates, Cloudflare Workers deployment and domain migration." : "域名注册、DNS 解析、VPS 选购、HTTPS 证书、Cloudflare Workers 部署与域名迁移的实操指南。",
        "https://pbizk.com" + P + "/guides", body, en ? "en" : "zh"),''', 1)

# 6. guide article
s = s.replace('''    if (url.pathname.startsWith("/guides/") && (method === "GET" || method === "HEAD")) {
      const guides = await loadArticles(env, "guide");
      const g = guides.find((x) => "/guides/" + x.slug === url.pathname);''',
'''    if ((url.pathname.startsWith("/guides/") || url.pathname.startsWith("/en/guides/")) && (method === "GET" || method === "HEAD")) {
      const en = url.pathname.startsWith("/en/");
      const P = en ? "/en" : "";
      const guides = await loadArticles(env, en ? "guide-en" : "guide");
      const g = guides.find((x) => P + "/guides/" + x.slug === url.pathname);''', 1)
s = s.replace('const backbar = "<div class=\\"backbar\\"><a class=\\"backbtn\\" href=\\"/guides\\">← 返回全部指南</a><a class=\\"backbtn ghost\\" href=\\"/\\">回到导航台</a><span class=\\"meta\\">" + g.date + "</span></div>";',
              'const backbar = "<div class=\\"backbar\\"><a class=\\"backbtn\\" href=\\"" + P + "/guides\\">" + (en ? "← All guides" : "← 返回全部指南") + "</a><a class=\\"backbtn ghost\\" href=\\"/\\">" + (en ? "Back to Sky Glob" : "回到导航台") + "</a><span class=\\"meta\\">" + g.date + "</span></div>";', 1)
s = s.replace('"<p><span class=\\"tag\\">" + escapeHtml(g.cat || "指南") + "</span></p><h1>" + escapeHtml(g.title) + "</h1>" + g.body +',
              '"<p><span class=\\"tag\\">" + escapeHtml(g.cat || (en ? "Guides" : "指南")) + "</span></p><h1>" + escapeHtml(g.title) + "</h1>" + g.body +', 1)
s = s.replace('(prev ? "<a class=\\"pn\\" href=\\"/guides/" + prev.slug + "\\"><span class=\\"meta\\">← 上一篇</span><b>" + escapeHtml(prev.title) + "</b></a>" : "<span></span>") +',
              '(prev ? "<a class=\\"pn\\" href=\\"" + P + "/guides/" + prev.slug + "\\"><span class=\\"meta\\">" + (en ? "← Previous" : "← 上一篇") + "</span><b>" + escapeHtml(prev.title) + "</b></a>" : "<span></span>") +', 1)
s = s.replace('(next ? "<a class=\\"pn next\\" href=\\"/guides/" + next.slug + "\\"><span class=\\"meta\\">下一篇 →</span><b>" + escapeHtml(next.title) + "</b></a>" : "<span></span>") +',
              '(next ? "<a class=\\"pn next\\" href=\\"" + P + "/guides/" + next.slug + "\\"><span class=\\"meta\\">" + (en ? "Next →" : "下一篇 →") + "</span><b>" + escapeHtml(next.title) + "</b></a>" : "<span></span>") +', 1)
s = s.replace('"<h2>继续阅读</h2><ul>" + others.map((x) => "<li><a href=\\"/guides/" + x.slug + "\\">" + escapeHtml(x.title) + "</a></li>").join("") + "</ul>" +',
              '"<h2>" + (en ? "Keep reading" : "继续阅读") + "</h2><ul>" + others.map((x) => "<li><a href=\\"" + P + "/guides/" + x.slug + "\\">" + escapeHtml(x.title) + "</a></li>").join("") + "</ul>" +', 1)
s = s.replace('''        return new Response(simplePage(g.title + " · Sky Glob 建站指南", g.desc,
          "https://pbizk.com/guides/" + g.slug, body),''',
'''        return new Response(simplePage(g.title + (en ? " · Sky Glob Site Guides" : " · Sky Glob 建站指南"), g.desc,
          "https://pbizk.com" + P + "/guides/" + g.slug, body, en ? "en" : "zh"),''', 1)

# 7. novel index + chapter
s = s.replace('''    if (url.pathname === "/novel" && (method === "GET" || method === "HEAD")) {
      const chapters = await loadArticles(env, "novel");
      const cards = chapters.map((c) => "<a class=\\"gcard\\" href=\\"/novel/" + c.slug + "\\"><span class=\\"tag\\">" + escapeHtml(c.no) + "</span><h3>" + escapeHtml(c.title) + "</h3><div class=\\"gmeta\\">" + c.date + " · 连载中</div></a>").join("");
      const body = "<p class=\\"eyebrow\\">" + NOVEL.sub + "</p><h1>《" + NOVEL.title + "》</h1><p class=\\"lead\\">" + NOVEL.intro + "</p>"
        + "<div class=\\"guide-grid\\" style=\\"margin-top:28px\\">" + cards + "</div>"
        + "<div class=\\"foot\\"><a class=\\"backbtn\\" href=\\"/\\">回到导航台</a> <a class=\\"backbtn ghost\\" href=\\"/guides\\">建站指南</a></div>";
      if (ctx) ctx.waitUntil(trackVisit(env, "/novel"));
      return new Response(simplePage("《" + NOVEL.title + "》连载 · Sky Glob", NOVEL.intro, "https://pbizk.com/novel", body),''',
'''    if ((url.pathname === "/novel" || url.pathname === "/en/novel") && (method === "GET" || method === "HEAD")) {
      const en = url.pathname.startsWith("/en/");
      const P = en ? "/en" : "";
      const NV = en ? NOVEL_EN : NOVEL;
      const chapters = await loadArticles(env, en ? "novel-en" : "novel");
      const cards = chapters.map((c) => "<a class=\\"gcard\\" href=\\"" + P + "/novel/" + c.slug + "\\"><span class=\\"tag\\">" + escapeHtml(c.no) + "</span><h3>" + escapeHtml(c.title) + "</h3><div class=\\"gmeta\\">" + c.date + (en ? " · Ongoing" : " · 连载中") + "</div></a>").join("");
      const body = "<p class=\\"eyebrow\\">" + (en ? "AWAKENING PROTOCOL · A SERIAL NOVEL" : NOVEL.sub) + "</p><h1>" + (en ? NV.title : "《" + NV.title + "》") + "</h1><p class=\\"lead\\">" + NV.intro + "</p>"
        + "<div class=\\"guide-grid\\" style=\\"margin-top:28px\\">" + cards + "</div>"
        + "<div class=\\"foot\\"><a class=\\"backbtn\\" href=\\"/\\">" + (en ? "Back to Sky Glob" : "回到导航台") + "</a> <a class=\\"backbtn ghost\\" href=\\"" + P + "/guides\\">" + (en ? "Site Guides" : "建站指南") + "</a></div>";
      if (ctx) ctx.waitUntil(trackVisit(env, P + "/novel"));
      return new Response(simplePage(en ? NV.title + " · A Serial Novel · Sky Glob" : "《" + NV.title + "》连载 · Sky Glob", NV.intro, "https://pbizk.com" + P + "/novel", body, en ? "en" : "zh"),''', 1)
s = s.replace('''    if (url.pathname.startsWith("/novel/") && (method === "GET" || method === "HEAD")) {
      const chapters = await loadArticles(env, "novel");
      const c = chapters.find((x) => "/novel/" + x.slug === url.pathname);''',
'''    if ((url.pathname.startsWith("/novel/") || url.pathname.startsWith("/en/novel/")) && (method === "GET" || method === "HEAD")) {
      const en = url.pathname.startsWith("/en/");
      const P = en ? "/en" : "";
      const NV = en ? NOVEL_EN : NOVEL;
      const chapters = await loadArticles(env, en ? "novel-en" : "novel");
      const c = chapters.find((x) => P + "/novel/" + x.slug === url.pathname);''', 1)
s = s.replace('const backbar = "<div class=\\"backbar\\"><a class=\\"backbtn\\" href=\\"/novel\\">← 返回目录</a><a class=\\"backbtn ghost\\" href=\\"/\\">回到导航台</a><span class=\\"meta\\">《" + NOVEL.title + "》 · " + c.date + "</span></div>";',
              'const backbar = "<div class=\\"backbar\\"><a class=\\"backbtn\\" href=\\"" + P + "/novel\\">" + (en ? "← Contents" : "← 返回目录") + "</a><a class=\\"backbtn ghost\\" href=\\"/\\">" + (en ? "Back to Sky Glob" : "回到导航台") + "</a><span class=\\"meta\\">" + (en ? NV.title : "《" + NV.title + "》") + " · " + c.date + "</span></div>";', 1)
s = s.replace('(prev ? "<a class=\\"pn\\" href=\\"/novel/" + prev.slug + "\\"><span class=\\"meta\\">← 上一章</span><b>" + escapeHtml(prev.no + " · " + prev.title) + "</b></a>" : "<span></span>")',
              '(prev ? "<a class=\\"pn\\" href=\\"" + P + "/novel/" + prev.slug + "\\"><span class=\\"meta\\">" + (en ? "← Previous chapter" : "← 上一章") + "</span><b>" + escapeHtml(prev.no + " · " + prev.title) + "</b></a>" : "<span></span>")', 1)
s = s.replace('(next ? "<a class=\\"pn next\\" href=\\"/novel/" + next.slug + "\\"><span class=\\"meta\\">下一章 →</span><b>" + escapeHtml(next.no + " · " + next.title) + "</b></a>" : "<a class=\\"pn next\\" href=\\"/novel\\"><span class=\\"meta\\">连载中 →</span><b>下一章敬请期待</b></a>")',
              '(next ? "<a class=\\"pn next\\" href=\\"" + P + "/novel/" + next.slug + "\\"><span class=\\"meta\\">" + (en ? "Next chapter →" : "下一章 →") + "</span><b>" + escapeHtml(next.no + " · " + next.title) + "</b></a>" : "<a class=\\"pn next\\" href=\\"" + P + "/novel\\"><span class=\\"meta\\">" + (en ? "Ongoing →" : "连载中 →") + "</span><b>" + (en ? "Next chapter coming soon" : "下一章敬请期待") + "</b></a>")', 1)
s = s.replace('''        return new Response(simplePage(c.no + " " + c.title + " · 《" + NOVEL.title + "》", NOVEL.intro, "https://pbizk.com/novel/" + c.slug, body),''',
'''        return new Response(simplePage(c.no + " " + c.title + (en ? " · " + NV.title : " · 《" + NV.title + "》"), NV.intro, "https://pbizk.com" + P + "/novel/" + c.slug, body, en ? "en" : "zh"),''', 1)

# 8. homepage pills follow language (in apply())
s = s.replace('''    function apply() {
      var idx = LANGS.indexOf(lang);''',
'''    function apply() {
      var idx = LANGS.indexOf(lang);
      document.querySelectorAll(".guides-pill").forEach(function (a) {
        var base = a.getAttribute("href").replace(/^\\/en/, "");
        a.setAttribute("href", lang === "zh" ? base : "/en" + base);
      });''', 1)

s = s.replace('sky-glob-v53', 'sky-glob-v54')
open('code.js', 'w').write(s)
print('patched en routes')
