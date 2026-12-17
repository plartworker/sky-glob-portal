# Sky Glob 推广与收录清单

## 已完成（2026-12-18）
- sitemap.xml（首页 + 5 个分类落地页 /ai /cloud /network /tools /creative）
- robots.txt 放行 Google/Bing/GPTBot/ClaudeBot/PerplexityBot 并声明 Sitemap
- llms.txt（供 AI 搜索读取的站点说明 + 全部站点清单）
- JSON-LD 结构化数据、关键词化标题/描述、canonical、OG 分享卡
- noscript 站点清单（爬虫不执行 JS 也能读到 40 个站点）
- IndexNow 已推送 6 个 URL 给 Bing（全部返回 200）

## 需要站长本人做（各约 5 分钟）
1. Google Search Console（search.google.com/search-console）
   - 添加资源 sts.loc.cc → 选 DNS 验证 → 把 TXT 记录值发给 Muse 添加
   - 验证后提交 sitemap：https://sts.loc.cc/sitemap.xml
   - 对首页点「请求编入索引」
2. Bing Webmaster Tools（bing.com/webmasters）
   - 可直接从 Google Search Console 导入，免重复验证
   - 提交 sitemap，查看 IndexNow 接收情况
3. 百度搜索资源平台（ziyuan.baidu.com）：验证后提交 sitemap（国内流量）

## 内容与外链（决定排名上限）
- 品牌词优先：先让「Sky Glob 导航台」能搜到，再做长尾词
  （AI工具导航、开发者导航页、Cloudflare 导航台、个人导航页模板）
- 发介绍帖：V2EX 分享创造、掘金、知乎、少数派、GitHub 仓库 README
- 提交导航目录：各类网址导航收录站、Product Hunt、工具聚合站
- 自己的探针站、GitHub 个人页、程序员客栈资料里互相挂链接
- 持续更新站点列表，巡检保持无死链——搜索引擎奖励活跃站点

## AI 搜索（GEO）
- llms.txt 已就位；保持站点描述清晰、分类明确，AI 更容易引用
- 在公开文章里用一句话定义自己：「Sky Glob 是部署在 Cloudflare 边缘网络的个人导航台」
- 被 Bing 收录后，Copilot/ChatGPT 搜索更容易引用
