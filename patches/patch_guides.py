import pathlib
p = pathlib.Path.home()/"workspace/sky-glob-portal/code.js"
s = p.read_text()
assert "GUIDES" not in s

guides = r'''
const GUIDES = [
 { slug:"domain-buying-guide", date:"2026-12-18", title:"第一次买域名：注册商、后缀与续费避坑指南",
   desc:"首年低价不等于便宜：看续费价、隐私保护、转出政策与 DNS 托管，买域名前先查清这五件事。",
   body:"<p>很多新手买域名只看首年价格，结果第二年续费翻三倍，搬家还要被注册商卡转出码。这篇把买域名前该查的五件事说清，照着走基本不会踩坑。</p>"
   +"<h2>一、看续费价，不看首年价</h2><p>注册商常用首年 1 美元引流，续费却涨到 15–20 美元。下单前在价格页找到 Renewal（续费）一栏，以续费价乘以你打算持有的年数来算总成本。打算长期用的域名，一次注册多年通常能锁住当前续费价。</p>"
   +"<h2>二、后缀怎么选</h2><p>做品牌站优先 .com，用户输入习惯和信任度都最高；个人项目 .dev、.io、.me 也可以；纯练手用便宜的新后缀无妨，但注意部分新后缀续费价极高，且在一些邮件系统里容易被判垃圾邮件。域名越短越好，避开连字符和数字，方便口头传播。</p>"
   +"<h2>三、隐私保护是否免费</h2><p>WHOIS 隐私保护能隐藏你的姓名、邮箱和地址，避免被爬虫抓去发垃圾邮件。有些注册商免费附带，有些每年另收十几美元，这是选注册商时容易忽略的隐性成本。</p>"
   +"<h2>四、转出政策</h2><p>确认注册商允许自由转出：转出码（Auth Code）能否自助获取、是否收转出费、新注册域名通常有 60 天转出锁定期。把域名和主机买在同一家虽然方便，但鸡蛋别放一个篮子，域名独立托管更安全。</p>"
   +"<h2>五、DNS 托管单独选</h2><p>注册商的 DNS 不一定要用。把 NS 记录切到 Cloudflare 这类专业 DNS 服务，解析更快、功能更全（代理、CDN、免费证书），域名本身仍留在注册商处，互不影响。本站 pbizk.com 就是这样：域名在一处注册，DNS 与托管全走 Cloudflare。</p>"
   +"<h2>小结</h2><ul><li>总成本 = 续费价 × 年数</li><li>品牌站选 .com，短且无连字符</li><li>隐私保护要免费</li><li>转出码必须能自助获取</li><li>DNS 独立托管到专业服务</li></ul>" },
 { slug:"dns-records-explained", date:"2026-12-18", title:"DNS 解析入门：A、CNAME、MX、TXT 记录到底干什么",
   desc:"用大白话讲清四种最常用 DNS 记录的区别、TTL 怎么设、以及改解析为什么要等生效。",
   body:"<p>DNS 是互联网的电话簿：把域名翻译成服务器地址。建站、绑邮箱、验证网站所有权，全靠往这本电话簿里写记录。最常用的四种，搞懂就不慌。</p>"
   +"<h2>A 记录：域名指向 IP</h2><p>把 example.com 指向一台服务器的 IPv4 地址，如 203.0.113.10。网站在自有服务器上时用它。AAAA 是 IPv6 版本。</p>"
   +"<h2>CNAME：域名指向另一个域名</h2><p>把 www.example.com 指向 example.com 或服务商给的主机名，对方换 IP 你不用改。注意：根域名（裸域）按规范不能用 CNAME，很多 DNS 服务商提供 ALIAS/ANAME 或 CNAME 拉平来绕过，Cloudflare 就支持根域名 CNAME 拉平。</p>"
   +"<h2>MX 记录：邮件投递地址</h2><p>告诉全世界发给 @example.com 的邮件该送到哪台邮件服务器，带优先级数字，越小越优先。用企业邮箱时服务商会给你两条 MX 照填即可。删掉 MX，邮箱立刻收不到信，迁移域名前务必先备份。</p>"
   +"<h2>TXT 记录：万能备注栏</h2><p>放任意文本，最常见用途是验证所有权：Google Search Console、联盟平台验证网站，都会让你加一条带暗号的 TXT，证明域名归你管。另外 SPF、DKIM 等邮件防伪记录也都是 TXT。</p>"
   +"<h2>TTL 与生效时间</h2><p>TTL 是缓存有效期（秒）。改记录前先把 TTL 调小（如 300），等旧缓存过期再改，生效就快；平时设大一点（3600 以上）解析更快、更抗抖动。改完没生效先别急，全球缓存刷新需要时间，用公共 DNS 查询工具验证比反复改更靠谱。</p>"
   +"<h2>小结</h2><ul><li>指向 IP 用 A，指向域名用 CNAME</li><li>邮箱靠 MX，删前先备份</li><li>验证所有权加 TXT</li><li>改解析前先降 TTL</li></ul>" },
 { slug:"cloudflare-workers-nav-site", date:"2026-12-18", title:"零服务器成本：用 Cloudflare Workers 搭一个导航站",
   desc:"本站的实际架构复盘：单文件 Worker + KV 存储，全球边缘加速，免费额度运行，附关键设计取舍。",
   body:"<p>Sky Glob 导航台没有一台服务器：整个站是一个 Cloudflare Worker 脚本，数据存在 KV 里，全球边缘节点直接响应。这篇复盘这套架构为什么适合个人站，以及几个关键取舍。</p>"
   +"<h2>为什么选 Workers</h2><p>传统建站要租 VPS、装环境、续证书、做备份。Workers 是无服务器边缘计算：代码部署到 Cloudflare 全球网络，用户请求在离他最近的节点执行，延迟低；免费额度对个人站绰绰有余；HTTPS 证书自动签发续期，不用管。</p>"
   +"<h2>数据放哪：KV</h2><p>站点清单、配置、访问统计、健康巡检结果都存 KV（键值存储）。读多写少的场景非常合适：页面渲染读一次配置，管理后台改完写回。注意 KV 是最终一致性，改完配置全球生效有几十秒延迟，个人站完全可接受。</p>"
   +"<h2>单文件的好处</h2><p>HTML、CSS、JS、API 路由全在一个脚本里：部署就是一次上传，备份就是存一份文件，迁移换个账号粘贴即走。代价是文件变大后要靠结构化组织代码，但对个人项目，简单就是可靠。</p>"
   +"<h2>定时任务与巡检</h2><p>Workers 自带 Cron 定时触发：本站每周自动巡检 40 个收录站点，死链标红；域名探针每分钟在后台探测可用性，异常发 Telegram 告警。没有服务器，这些照样跑。</p>"
   +"<h2>几个实测的坑</h2><ul><li>绑定名对不上：代码里读的 KV 绑定名必须和控制台绑定的一致，否则静默降级为本地模式</li><li>HEAD 请求：搜索引擎抓 sitemap 可能用 HEAD，路由只认 GET 会返回 404 导致抓取失败</li><li>管理密码用 secret 绑定存放，不要写死在代码里</li><li>改域名时旧域名 301 到新域名，权重才能平滑转移</li></ul>"
   +"<p>想搭同款？代码开源在 GitHub（plartworker/sky-glob-portal），也可以看<a href=\"/advertise\">代部署服务</a>。</p>" },
 { slug:"vps-buying-guide", date:"2026-12-18", title:"VPS 选购指南：线路、配置与计费方式怎么看",
   desc:"买 VPS 别只看 CPU 内存：线路质量、机房位置、计费方式和退款政策才是决定体验的关键。",
   body:"<p>同样的 2 核 2G 配置，不同商家体验能差出十倍。差距主要不在硬件，而在下面四件事。</p>"
   +"<h2>一、线路比配置重要</h2><p>国内访问海外 VPS，瓶颈通常是国际出口拥堵。优化线路（如 CN2 GIA）晚高峰依然稳定，普通线路便宜但高峰丢包。选购时看商家是否标注线路类型，并优先选离你近的机房：亚洲选东京/新加坡/香港，美西选洛杉矶/圣何塞，欧洲选法兰克福。</p>"
   +"<h2>二、配置按用途选</h2><ul><li>个人博客/导航站：1 核 1G 足够，甚至可以不用 VPS（见本站 Workers 方案）</li><li>自建服务（探针、面板、网盘）：2 核 2–4G 起</li><li>流量看月流量包还是不限流量，带宽峰值和实际可用是两回事</li></ul>"
   +"<h2>三、计费方式</h2><p>按小时计费（如 Vultr）适合临时测试，用完删掉只付几美分；年付特价机（如 RackNerd 的年付套餐）单价极低，适合长期固定用途，但要确认续费价是否同价、能否退款。年付前先用月付测一周线路再决定。</p>"
   +"<h2>四、商家信誉与退款</h2><p>优先选运营多年的老商家，看退款政策（几天内可退、是否原路返回）、工单响应速度、IP 是否干净（被墙/被滥用的 IP 段会影响建站与邮件）。新商家超低价促销要警惕跑路风险，别一次付三年。</p>"
   +"<h2>小结</h2><ul><li>先看线路和机房，再看配置</li><li>临时用选按小时，长期用选年付特价但先月付实测</li><li>确认续费价、退款政策、IP 质量</li></ul>" },
 { slug:"https-certificate-guide", date:"2026-12-18", title:"HTTPS 与 SSL 证书：免费证书够用吗，过期了怎么办",
   desc:"Let's Encrypt 免费证书与付费证书的区别、自动续期原理、以及证书过期导致网站打不开的排查顺序。",
   body:"<p>浏览器地址栏那把锁，靠的是 SSL/TLS 证书。现在免费证书已经足够好用，关键是别让它过期。</p>"
   +"<h2>免费 vs 付费</h2><p>Let's Encrypt 免费证书的加密强度与付费 DV 证书完全相同，区别在有效期（90 天 vs 1 年）、是否带保险赔付、以及 OV/EV 的企业身份验证。个人站和中小企业站用免费证书没有任何体验损失，搜索引擎也不会区别对待。</p>"
   +"<h2>自动续期是关键</h2><p>90 天有效期意味着必须自动化：用 acme.sh 或 certbot 配定时任务自动续期并重载服务；托管在 Cloudflare 的站点更省事，边缘证书自动签发续期，你什么都不用管。本站全站 HTTPS 就是 Cloudflare 自动处理的。</p>"
   +"<h2>证书过期排查</h2><ul><li>浏览器报 NET::ERR_CERT_DATE_INVALID：证书过期，续期后重载 Web 服务</li><li>报名称不匹配：证书没覆盖当前域名（如只签了 www 没签裸域）</li><li>混合内容警告：页面里还引用 http 资源，改成 https 或相对协议</li></ul>"
   +"<h2>顺手开启 HSTS</h2><p>确认全站 HTTPS 无误后开启 HSTS（强制 HTTPS），浏览器以后自动把 http 跳转到 https，防降级攻击。注意：HSTS 一旦生效很难快速撤销，子域名没全上 HTTPS 前别开 includeSubDomains。</p>" },
 { slug:"domain-migration-seo", date:"2026-12-18", title:"换域名不丢流量：本站从 loc.cc 迁到 pbizk.com 的实操记录",
   desc:"真实迁移全过程：新域名绑定、301 跳转、站长平台地址变更、sitemap 重交，顺序错了权重就丢。",
   body:"<p>2026 年 12 月 18 日，本站主域名从 sts.loc.cc 迁到 pbizk.com，全程没停机。这篇记录正确顺序，换域名照抄即可。</p>"
   +"<h2>第一步：新域名先能打开</h2><p>把新域名绑定到同一套服务（本站是同一个 Worker 加自定义域名），确认 https 能正常访问、证书生效，再动任何跳转。旧域名保持不动。</p>"
   +"<h2>第二步：站内链接全切新域名</h2><p>canonical、sitemap、robots.txt、OG 分享图、页脚链接，全部换成新域名。搜索引擎靠 canonical 判断哪个是主版本，这一步漏了会造成新旧域名互相竞争。</p>"
   +"<h2>第三步：旧域名 301 到新域名</h2><p>旧域名所有路径逐条 301 到新域名对应路径（/ai 跳 /ai，不是全跳首页），保留路径和参数。301 是永久跳转，权重随之转移；302 则不会。注意 http 也要一步直达 https 新域名，避免两跳链。</p>"
   +"<h2>第四步：站长平台通知</h2><ul><li>Google Search Console 新增新域名资源，验证所有权，提交新 sitemap，首页请求编入索引</li><li>地址变更工具可选，301 做对了搜索引擎自己也能识别</li><li>Bing 站长平台导入新站并提交 sitemap</li><li>IndexNow 把主要页面主动推送给 Bing</li></ul>"
   +"<h2>第五步：旧域名别急着扔</h2><p>旧域名至少保留跳转 6–12 个月，别让它过期被别人注册。外链、收藏夹、搜索引擎缓存都需要时间完成转移。</p>"
   +"<p>迁移后本站 sitemap 50 个 URL 全部切到 pbizk.com，Google 与 Bing 均已成功抓取。</p>" },
];
'''

# insert GUIDES before simplePage
s = s.replace("function simplePage(", guides + "\nfunction simplePage(", 1)

# nav link in simplePage
s = s.replace('<a href=\\"/about\\">关于</a><a href=\\"/status\\">状态</a>',
              '<a href=\\"/guides\\">指南</a><a href=\\"/about\\">关于</a><a href=\\"/status\\">状态</a>', 1)

# sitemap add guides
s = s.replace('"https://pbizk.com/changelog", "https://pbizk.com/en",',
              '"https://pbizk.com/changelog", "https://pbizk.com/en", "https://pbizk.com/guides",\n        ...GUIDES.map((g) => "https://pbizk.com/guides/" + g.slug),', 1)

# routes before /advertise
route = r'''
    if (url.pathname === "/guides" && (method === "GET" || method === "HEAD")) {
      const body = "<h1>建站指南</h1><p>域名、DNS、VPS、HTTPS 与边缘部署的实操经验，全部来自本站的真实运营过程。</p>" +
        GUIDES.map((g) => "<div class=\"card\"><p class=\"meta\">" + g.date + "</p><h2 style=\"margin-top:6px\"><a href=\"/guides/" + g.slug + "\">" + escapeHtml(g.title) + "</a></h2><p>" + escapeHtml(g.desc) + "</p></div>").join("") +
        "<p><a href=\"/\">回到导航台 →</a></p>";
      if (ctx) ctx.waitUntil(trackVisit(env, "/guides"));
      return new Response(simplePage("建站指南 · Sky Glob 导航台", "域名注册、DNS 解析、VPS 选购、HTTPS 证书、Cloudflare Workers 部署与域名迁移的实操指南。",
        "https://pbizk.com/guides", body),
        { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }

    if (url.pathname.startsWith("/guides/") && (method === "GET" || method === "HEAD")) {
      const g = GUIDES.find((x) => "/guides/" + x.slug === url.pathname);
      if (g) {
        const others = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 3);
        const body = "<p class=\"meta\"><a href=\"/\">首页</a> / <a href=\"/guides\">建站指南</a> / " + g.date + "</p>" +
          "<h1>" + escapeHtml(g.title) + "</h1>" + g.body +
          "<h2>继续阅读</h2><ul>" + others.map((x) => "<li><a href=\"/guides/" + x.slug + "\">" + escapeHtml(x.title) + "</a></li>").join("") + "</ul>" +
          "<p><a href=\"/guides\">← 全部指南</a> · <a href=\"/\">回到导航台</a></p>";
        if (ctx) ctx.waitUntil(trackVisit(env, "/guides/" + g.slug));
        return new Response(simplePage(g.title + " · Sky Glob 建站指南", g.desc,
          "https://pbizk.com/guides/" + g.slug, body),
          { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
      }
    }

'''
s = s.replace('    if (url.pathname === "/advertise"', route + '    if (url.pathname === "/advertise"', 1)

# footer link
s = s.replace('<a href="/about">关于</a>\n        <a href="/advertise">广告招商</a>',
              '<a href="/guides">建站指南</a>\n        <a href="/about">关于</a>\n        <a href="/advertise">广告招商</a>', 1)

# changelog entry
s = s.replace('const CHANGELOG = [',
              'const CHANGELOG = [\n  { date: "2026-12-18", text: "新增建站指南：域名/DNS/VPS/HTTPS/Workers 部署/域名迁移 6 篇原创实操文章" },', 1)

# SW bump
s = s.replace("sky-glob-v27", "sky-glob-v28")

p.write_text(s)
print("patched", len(s))
