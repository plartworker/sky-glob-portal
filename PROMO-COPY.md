# Sky Glob 推广文案包

> 站点：https://pbizk.com ｜ 开源：https://github.com/plartworker/sky-glob-portal
> 一句话定义（各平台通用，利于 AI 搜索引用）：Sky Glob 是部署在 Cloudflare 边缘网络上的个人导航台，把常用的互联网收进一页。
> 联系方式：微信 wxid_9pz6itmbw6pj12 ｜ Telegram @SKY_GLOB ｜ 邮箱 j2eework@hotmail.com
> 代部署：基础版 ¥150 / 标准版 ¥350 / 年维护 ¥800（招商页 https://pbizk.com/advertise）
> 发布总原则：先发 V2EX 和掘金（开发者浓度最高），隔天知乎、即刻，英文版等 GitHub Release 更新后再发。每个平台配 2–3 张截图：首页全景（夜幕灰蓝皮肤）、Ctrl+K 命令面板、手机端。截图前先 Ctrl+F5 强刷，确保是最新版。

---

## 一、V2EX · 分享创造

**标题备选**
1. 做了个跑在 Cloudflare Workers 上的个人导航台，单文件、开源，求拍砖
2. 把常用的互联网收进一页：我的导航台 Sky Glob 上线了
3. 受够了浏览器收藏夹，我自己写了个导航页（Workers + KV，零服务器）

**正文**

起因很简单：收藏夹里几百个链接，真正每天打开的就那么几十个，还分散在不同设备上。市面上的导航页要么广告多，要么不能自己改。干脆自己写了一个。

Sky Glob，部署在 Cloudflare Workers 上，整个站就是一个 JS 文件 + KV 存配置和文件 + D1 数据库存文章和统计，没有服务器，免费额度完全够用，全球边缘节点打开很快。

现在里面收了 43 个我自己天天用的站，分五类：AI 与开发、云与域名、网络与代理、实用工具、创作与灵感。每个站都有详情页，带健康巡检状态——每 6 小时自动巡检，连续 3 次不可达自动废弃并推 Telegram，不会点进去才发现挂了；每周还会自动收录热门新工具（去重后追加）。

几个自己比较满意的点：

- **命令搜索**：搜索框输入 `!gh 关键词` 直达 GitHub 搜索，`!b` 必应、`!yt` YouTube、`!bd` 百度，还有拼音首字母筛选，打 "yt" 就能找到 YouTube
- **Ctrl+K 命令面板**：站点、分类、皮肤、语言全键盘操作，j/k 上下选
- **状态联动**：首页直接显示我域名探针的在线情况和 Nezha 节点状态，服务器挂了打开导航页就知道
- **11 套皮肤**：月白清晖、星云幻境、宣纸淡墨、浮世绘……默认夜幕灰蓝，夜间还能自动切
- **13 种语言**：中英日韩法德西意葡俄荷波瑞，点一下全站切换
- 工具箱：二维码、密码生成、JSON 格式化、Base64、时间戳，不用再去搜在线工具站
- **常用直达队列**：点开 10 次以上的站自动进顶部 Dock，最多 6 个，新进的覆盖最旧的
- **原创内容**：8 篇建站指南（域名/DNS/VPS/SEO 实操）+ 连载小说《觉醒协议》，文章存 D1，后台可扩展
- 天气、汇率、世界时钟在侧边栏，PWA 可装到桌面，手机平板电脑都适配
- 开场有个金色光轨动画，纯属个人审美，不喜欢可以点掉

后台可以增删站点、拖拽排序、星标同步，登录有速率限制和可选 TOTP 两步验证。

在线体验：https://pbizk.com
开源地址：https://github.com/plartworker/sky-glob-portal （MIT，想自己部署的照 README 来，十分钟）

不想折腾的也可以找我代部署，绑你自己的域名、换你的站点列表和品牌，联系方式在招商页 https://pbizk.com/advertise 。

求拍砖：站点列表有没有你觉得该加的？皮肤哪套最好看？

**发布建议**
- 节点选「分享创造」，工作日上午 9–11 点或晚上 8–10 点发，避开周末凌晨
- 首楼自己补一张截图 + 一句「已开源，欢迎 star」
- 有人问技术细节认真回，V2EX 的长尾流量靠评论区质量
- 不要同一天在多个节点重复发，会被当营销号

---

## 二、掘金文章

**标题备选**
1. 单文件 + Cloudflare Workers，我把个人导航台做成了开源项目
2. 零服务器成本的导航站实践：Workers + KV + 边缘渲染
3. 从收藏夹到产品：一个导航台的完整技术复盘

**正文**

### 为什么做这个

作为一个每天在 AI 工具、云控制台、代理面板之间横跳的开发者，我的浏览器收藏夹早就失控了。试过几个现成导航页：要么塞满广告，要么自定义能力约等于零，要么打开慢得像拨号。

于是我决定自己写一个，目标很明确：**快、能改、零运维**。最终成果是 Sky Glob（https://pbizk.com），一个跑在 Cloudflare Workers 上的个人导航台，今天把实现思路完整复盘一下，代码已开源。

### 架构：一个文件走天下

整个站是一个 JS 文件，部署在 Cloudflare Workers，数据存在 KV 里。没有服务器、没有数据库、没有构建步骤，改完直接部署，全球边缘节点秒开，免费额度对个人站绰绰有余。

几个关键设计：

- **KV 存配置**：站点列表、分类、赞助位、访问统计都进 KV，后台改完即时生效；配置带 10 个历史版本，改错了能回滚
- **服务端渲染 SEO 页**：5 个分类落地页 + 43 个站点详情页 + sitemap + llms.txt 全部由 Worker 动态生成，Google/Bing/AI 爬虫都能直接读，不依赖前端 JS
- **IndexNow 自动推送**：后台保存配置时自动把主要页面推给 Bing，收录不用等爬虫心情
- **健康巡检**：Cron 每周巡检全部站点，延迟和状态写回 KV，卡片上直接显示毫秒数，异常标红并可 Telegram 告警
- **安全**：登录速率限制（5 次失败锁 10 分钟）、常量时间密码比较、可选 TOTP 两步验证、完整安全响应头

### 体验层做了什么

- **命令搜索**：`!gh`/`!b`/`!yt`/`!bd` 等 bang 命令直达各站搜索，拼音首字母 + 模糊匹配过滤卡片，回车打开第一个结果
- **Ctrl+K 命令面板**：站点、分类、11 套皮肤、13 种语言、工具动作，全部键盘可达
- **状态联动**：首页聚合域名探针和 Nezha 节点状态，导航页兼职运维看板
- **工具箱**：二维码、强密码、JSON、Base64、时间戳、取色，省掉一堆在线工具站
- **皮肤系统**：11 套主题各 34 个 CSS 变量，宣纸淡墨、浮世绘、莫奈花园……切换零闪烁，支持跟随系统和夜间自动切换
- **性能预算**：踩过坑——全页 backdrop-filter 毛玻璃在低端机滚动直接掉帧。现在的规则是静态光晕、粒子限帧、离屏卡片 content-visibility，滚动丝滑
- PWA、响应式（手机/平板/桌面三档）、金色光轨开场动画

### 踩过的坑

1. **HEAD 请求**：sitemap 在 Google Search Console 显示「无法抓取」，查了半天发现 Google 抓取前发 HEAD 探测，而我的路由只放行 GET，返回 404。公开页面全部补上 HEAD 后立刻成功。
2. **域名迁移**：从免费子域名迁到自己的 .com，canonical、sitemap、301 全套切换，旧域名按路径一一跳转，权重无损转移。
3. **重复 URL**：GitHub 在两个分类都有卡片，sitemap 里出现两条相同详情页，Google 数 51、Bing 去重数 50——生成时加 Set 去重解决。

### 开源与代部署

代码开源在 GitHub：https://github.com/plartworker/sky-glob-portal ，照 README 部署十分钟搞定，换成你自己的站点列表和域名就是你的导航台。

如果不想折腾，我也提供代部署服务：基础版 ¥150（部署+绑域名）、标准版 ¥350（定制站点列表、品牌、皮肤）、年维护 ¥800。详情见 https://pbizk.com/advertise ，或微信 wxid_9pz6itmbw6pj12 / Telegram @SKY_GLOB 联系我。

欢迎 star、issue、PR，也欢迎在评论区晒你的导航页。

**发布建议**
- 标签：Cloudflare、前端、开源、JavaScript；专栏选「前端」或「工具」
- 工作日上午 10 点左右发，掘金流量峰值在工作时间
- 封面图用首页截图（夜幕灰蓝皮肤全景），标题别太长
- 文末引导 star 和评论，掘金算法看互动

---

## 三、知乎

### 3a. 回答版（适合挂在「有哪些好用的导航网站」「如何管理浏览器收藏夹」类问题下）

**标题（问题）备选**：有哪些简洁好用的网址导航？/ 程序员都用什么导航页？/ 浏览器收藏夹太乱怎么办？

**正文**

谢邀。先说结论：收藏夹管理这件事，靠整理不如靠换工具。我自己的解法是写了个导航台，用了之后收藏夹基本闲置了。

它叫 Sky Glob（https://pbizk.com），部署在 Cloudflare 边缘网络上，打开快、没广告。里面是我精选的 43 个站：AI 与开发、云与域名、网络与代理、实用工具、创作与灵感五类，每个都有详情页和健康状态，死链自动废弃。

对我来说最实用的三点：

1. **搜索即导航**：输入 `!gh 关键词` 直接去 GitHub 搜，拼音首字母打两个字母就能定位站点，Ctrl+K 命令面板全键盘操作，手不用离开键盘
2. **状态一屏看全**：我的域名探针、服务器节点状态、天气、汇率、世界时钟都在首页，打开导航页顺便把运维巡检做了
3. **能自己改**：后台增删站点、拖拽排序，11 套皮肤、13 种语言，手机电脑平板都适配，还能装成 PWA 放桌面

代码开源了（github.com/plartworker/sky-glob-portal），想自己部署照 README 来就行；不想折腾的我也接代部署，绑自己的域名和站点列表，招商页在 pbizk.com/advertise。

利益相关：作者本人。站点列表是我的个人口味，欢迎评论区推荐你觉得该加的站。

### 3b. 文章版（专栏长文）

**标题备选**
1. 我把浏览器收藏夹做成了一个网站，还开源了
2. 个人导航台的正确打开方式：零服务器、全球加速、自己说了算

**正文**（在掘金版基础上改叙事角度，弱化代码细节、强化故事和截图）

（结构建议：收藏夹失控的痛点 → 试过现成方案为什么不行 → 自己写的目标 → 成品长什么样（多图）→ 三个最满意的功能 → 部署成本为零的秘密（Cloudflare Workers）→ 开源地址与代部署 → 征集站点推荐）

**发布建议**
- 回答版优先：搜「导航网站推荐」「收藏夹管理」找高关注问题，回答里自然带链接，别硬塞
- 知乎对营销敏感，正文必须先有干货，链接放后半段，声明利益相关反而加分
- 文章版周末上午发，知乎周末流量不差
- 同一内容别在多个问题下复制粘贴，会被折叠

---

## 四、即刻动态

**版本 A（上线宣布）**

把常用的互联网收进一页 ✨

自己写的导航台 Sky Glob 上线了：43 个精选站点、命令搜索（!gh 直达 GitHub）、Ctrl+K 命令面板、11 套皮肤、13 种语言，还能看服务器节点状态。跑在 Cloudflare 边缘网络上，打开飞快，没广告。

👉 https://pbizk.com
开源：github.com/plartworker/sky-glob-portal

求推荐你每天必开的网站，我加进去。

**版本 B（日常种草）**

今天把导航台从免费子域名迁到了自己的 .com，Google sitemap 一次成功，51 个页面全被发现，之前折腾半天的「无法抓取」原来是域名太寒酸 😂

Sky Glob：pbizk.com，单文件 Cloudflare Workers 导航台，开源可自部署。皮肤我最喜欢夜幕灰蓝，你们呢？

**版本 C（代部署招揽，低频发）**

接个小活：帮你部署一个属于自己的导航台（同款 Sky Glob），绑你的域名、放你的常用站、换你的品牌色。基础 ¥150 起，详情 pbizk.com/advertise，微信 wxid_9pz6itmbw6pj12。

**发布建议**
- 配图：首页截图 + 手机端截图，即刻吃颜值
- 话题带 #独立开发 #效率工具 #开源
- 版本 A 先发，B 隔几天，C 每月最多一次，别刷屏

---

## 五、Telegram 频道文案

**版本 A（正式发布）**

🌐 **Sky Glob 导航台上线**

把常用的互联网，收进一页。

▪️ 43 个精选站点 · 5 大分类（AI/云/网络/工具/创作）
▪️ 命令搜索 !gh !b !yt + 拼音首字母，Ctrl+K 命令面板
▪️ 域名探针 + Nezha 节点状态实时显示
▪️ 11 套皮肤 · 13 种语言 · 天气/汇率/世界时钟
▪️ 工具箱：二维码/密码/JSON/Base64
▪️ Cloudflare 边缘部署，全球秒开，PWA 可安装

🔗 https://pbizk.com
💻 开源：https://github.com/plartworker/sky-glob-portal
📣 代部署/赞助：https://pbizk.com/advertise

**版本 B（简短版，适合转发到群）**

分享个自己做的导航台 Sky Glob：pbizk.com
43 个精选站、命令搜索、11 套皮肤、节点状态一屏看全，Cloudflare 边缘部署秒开，开源可自部署 👉 github.com/plartworker/sky-glob-portal

**发布建议**
- 频道置顶版本 A，配首页截图
- 群里只发版本 B，且先参与讨论再发，别进群就甩链接
- 频道 @SKY_GLOB 可同步改简介带上 pbizk.com

---

## 六、英文版 · Product Hunt / Hacker News

### Product Hunt

**Name**: Sky Glob
**Tagline**: Your whole web, on one page — a personal start page on the edge
**备选 Tagline**: A single-file, open-source navigation hub on Cloudflare Workers

**Description**

Sky Glob is a personal navigation hub that runs entirely on Cloudflare Workers — one JS file plus KV storage, no servers, no database, globally fast on the edge.

It collects 40 curated sites across AI & dev, cloud & domains, network tools, utilities, and creative resources, each with a detail page and weekly health checks (dead links get flagged automatically).

Highlights:
- Command search: `!gh`, `!b`, `!yt` bang shortcuts + pinyin-initial filtering
- Ctrl+K command palette for sites, themes, and languages
- Live status strips for domain probes and Nezha server nodes
- 11 themes, 13 languages, weather / FX / world clock widgets
- Built-in toolbox: QR codes, password generator, JSON, Base64
- PWA, fully responsive, golden light-trail intro animation

Open source (MIT): https://github.com/plartworker/sky-glob-portal
Try it: https://pbizk.com

**First comment（作者自评）**

Hi PH! I built Sky Glob because my bookmarks folder had become unusable and existing start pages were full of ads or impossible to customize. It runs as a single file on Cloudflare Workers, so hosting costs me nothing and it loads instantly worldwide. Deploy your own in ~10 minutes from the README, or just use mine. Would love feedback on which sites to add next!

### Hacker News（Show HN）

**Title**: Show HN: Sky Glob – a single-file personal start page on Cloudflare Workers

**Text**

I got tired of my bookmarks folder and ad-heavy start pages, so I built my own: https://pbizk.com

It's a single JS file on Cloudflare Workers + KV — no servers, no build step, free tier is plenty. 40 curated sites in 5 categories, each with a detail page and weekly health checks. Command search with bang shortcuts (!gh, !b, !yt), Ctrl+K palette, 11 themes, 13 languages, live domain-probe and server-node status, weather/FX/world-clock widgets, and a small toolbox (QR, passwords, JSON, Base64). SEO pages, sitemap and llms.txt are server-rendered by the Worker; IndexNow pushes updates to Bing automatically.

Open source: https://github.com/plartworker/sky-glob-portal

Happy to answer questions about the architecture — the fun bugs involved HEAD requests breaking Google's sitemap fetcher and duplicate URLs confusing two search engines in opposite ways.

**发布建议**
- Product Hunt：周二至周四太平洋时间凌晨 12:01 上线（北京时间下午 3–4 点），提前准备好截图和首评
- Hacker News：美东工作日上午 8–10 点发（北京时间晚上 8–10 点），标题别带营销词，评论区有问必答，HN 看重技术讨论
- 两边都等 GitHub README 英文版完善后再发，流量进来要接得住

---

## 发布排期建议（汇总）

| 顺序 | 平台 | 时机 |
|---|---|---|
| 1 | V2EX 分享创造 | 工作日上午 9–11 点 |
| 2 | 掘金 | 次日工作日上午 10 点 |
| 3 | 知乎回答 | 掘金同日或次日，挑高关注问题 |
| 4 | 即刻 A 版 | 任意晚间 8–10 点 |
| 5 | Telegram 频道 | 与 V2EX 同日 |
| 6 | Product Hunt / HN | GitHub 英文 README 就绪后的周二至周四 |

每篇发布后把链接记下来，隔一周看 GSC/Bing 的外链和收录变化，效果好的平台再补一篇更新帖（如「上线一周数据复盘」）。
