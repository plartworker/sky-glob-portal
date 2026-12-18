import pathlib
p = pathlib.Path.home()/"workspace/sky-glob-portal/code.js"
s = p.read_text()
assert "telegram-alert-bot" not in s

new = r''' { slug:"telegram-alert-bot", cat:"运维", date:"2026-12-18", title:"Telegram 告警机器人：网站挂了第一时间知道",
   desc:"用 BotFather 建机器人、拿 Chat ID、调 sendMessage 接口，配上防抖动策略，5 分钟搭好免费告警通道。",
   body:"<p>网站半夜挂了，第二天才发现是最亏的。Telegram 机器人是个人站最便宜的告警通道：免费、秒达、不用装额外 App。本站的域名探针和站点巡检告警都走这条路。</p>"
   +"<h2>第一步：创建机器人</h2><p>在 Telegram 里找 @BotFather，发 /newbot，按提示起名，拿到一串 Bot Token（形如 123456:ABC-DEF…）。Token 等于机器人的密码，别发到公开仓库，泄露了在 BotFather 里 /revoke 重置。</p>"
   +"<h2>第二步：拿 Chat ID</h2><p>先给你的机器人发一条 /start（机器人不能主动私聊没聊过的人）。然后访问 api.telegram.org/bot&lt;Token&gt;/getUpdates，在返回里找 chat.id，这就是你的私聊 ID。想发到群里：把机器人拉进群、设为管理员，群的 Chat ID 是负数（形如 -100xxxxxxxxxx）。</p>"
   +"<h2>第三步：发消息接口</h2><p>一个 POST 就够：向 https://api.telegram.org/bot&lt;Token&gt;/sendMessage 提交 chat_id 和 text。任何能发 HTTP 请求的地方都能接：Cloudflare Worker、服务器脚本、监控探针、CI 流水线。返回 ok:true 即送达。</p>"
   +"<h2>第四步：防抖动，别把自己吵醒</h2><ul><li>连续失败 N 次才告警：单次网络抖动不算故障</li><li>状态变化才发：在线→离线发一次，恢复再发一次，不要每分钟重复轰炸</li><li>告警内容带关键信息：哪个域名、哪一层失败（DNS/TCP/TLS/HTTP）、持续多久</li><li>留一个「发送测试」按钮，改完配置先验证通道通不通</li></ul>"
   +"<h2>安全注意</h2><ul><li>Token 只存服务端（环境变量/KV），接口返回时打码，绝不下发到前端</li><li>保存配置时先用 getMe/getChat 验证 Token 和 Chat ID 有效，再落库</li><li>机器人只发告警、不收指令，攻击面最小</li></ul>"
   +"<p>本站探针就是这样做的：每分钟后台探测，离线/恢复各推一条到 Telegram，人在哪都能第一时间知道。</p>" },
 { slug:"seo-indexing-guide", cat:"运营", date:"2026-12-18", title:"SEO 收录实操：新站让 Google 和 Bing 尽快收录",
   desc:"sitemap、robots、站长平台、IndexNow 四件套，加上我们踩过的 HEAD 请求大坑，新站收录照着做。",
   body:"<p>新站上线没人知道，搜索引擎也不知道。收录不是玄学，是一套固定动作。本站从上线到 Google 首页收录、Bing sitemap 成功，用了不到一天，步骤如下。</p>"
   +"<h2>一、基础三件套</h2><ul><li><strong>sitemap.xml</strong>：列出全部页面 URL 和更新时间，放在域名根目录</li><li><strong>robots.txt</strong>：允许抓取，并写明 Sitemap 地址</li><li><strong>canonical</strong>：每页声明自己的标准 URL，避免重复收录</li></ul>"
   +"<h2>二、站长平台主动提交</h2><p>Google Search Console 加域名资源，用 DNS TXT 记录验证所有权，然后提交 sitemap、对首页点「请求编入索引」。Bing Webmaster 可以直接从 GSC 导入，省去重复验证。注意：域名资源提交 sitemap 要填完整 URL，只填文件名会报地址无效。</p>"
   +"<h2>三、IndexNow 主动推送</h2><p>Bing 支持 IndexNow 协议：在根目录放一个密钥文件，新页面上线时 POST 一下 URL 列表，几分钟内就进抓取队列。本站每次更新都自动推送，指南新文章当天就能被 Bing 抓到。</p>"
   +"<h2>四、我们踩过的坑：HEAD 请求</h2><p>GSC 显示 sitemap「无法抓取」，但浏览器打开明明正常。排查发现搜索引擎用 HEAD 请求探测，服务器路由只认 GET、HEAD 返回 404。教训：所有公开页面（sitemap、robots、文章页）都要支持 HEAD。另外 sitemap 里别出现重复 URL，两个引擎计数口径不同容易对不上。</p>"
   +"<h2>五、内容与内链</h2><ul><li>每页独立标题和描述，写清这页解决什么问题</li><li>相关页面互链：分类页链详情页，文章链相关文章</li><li>原创内容比堆链接重要：搜索引擎和联盟审核都看这个</li><li>换域名时旧域名逐路径 301 到新域名，权重不丢</li></ul>"
   +"<h2>预期管理</h2><p>提交后 sitemap 状态可能先显示「无法抓取」，那常是抓取队列延迟，用「网址检查」的实时测试验证页面可收录，然后等 1–3 天，不要反复删了重加。收录是周为单位的事，动作做对，剩下交给时间。</p>" },
'''

# append before closing ]; of GUIDES (first occurrence after guides start)
idx = s.index("const GUIDES = [")
end = s.index("\n];", idx)
s = s[:end] + "\n" + new + s[end:]
s = s.replace("sky-glob-v36", "sky-glob-v37")
p.write_text(s)
print("patched")
