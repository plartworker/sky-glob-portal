<div align="center">

# Sky Glob · Edge Hub

<img src="https://pbizk.com/assets/og-logo.jpg" alt="Sky Glob" width="420">

**收藏夹吃灰？一键变导航**

[![Sky Glob](https://pbizk.com/badge.svg?v=3)](https://pbizk.com/?utm_source=badge) &nbsp; [English](README.md) · 简体中文

[![Product Hunt](https://img.shields.io/badge/Product%20Hunt-Live%20today-DA552F?style=for-the-badge&logo=producthunt&logoColor=white)](https://www.producthunt.com/products/sky-glob?launch=sky-glob)

把常用的互联网，收进一页。一个跑在 Cloudflare Workers 上的个人导航台，单文件部署，KV 存配置与素材、D1 存文章与统计。

**在线演示：https://pbizk.com/** · **IP 检测：https://ip.pbizk.com/**

</div>

---

![收藏夹吃灰？一键变导航](https://pbizk.com/assets/import-bookmarks.gif)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/plartworker/sky-glob-portal)

一键部署：Cloudflare 自动克隆仓库、创建 KV + D1，并让你设置管理密码。静态资源在你上传自己的之前会回退到主站。

## 功能

- 47 个精选站点，5 个分类（AI 与开发 / 云与域名 / 网络与代理 / 实用工具 / 创作与灵感），站点详情页、分类落地页
- 命令面板（Ctrl+K）、搜索建议、bang 命令（!gh / !yt / !bd…）、拼音首字母与模糊搜索
- 常用直达 Dock（热度排序 + 置顶）、星标/热度/最近访问 KV 云端同步
- 11 套皮肤 + 夜间自动切换、2 种语言（中文 / English）（新访客默认英文）
- 小工具抽屉（二维码/密码/时间戳/JSON/Base64/颜色）、番茄钟、便签、分享图
- 域名探针与 Nezha 节点状态联动、美元汇率、世界时钟、三天天气预报
- 管理后台：站点增删、导入导出（JSON/Chrome 书签）、版本历史、TOTP 两步验证、登录限流与日志
- 原创内容：建站指南 11 篇（中英双语）、连载小说《觉醒协议》8 章、访客来源统计（来源/国家/设备/UV）、代部署落地页；每 6 小时站点巡检，连续 3 次打不开自动废弃并 Telegram 通知
- SEO/GEO：sitemap、llms.txt、JSON-LD、IndexNow 自动推送、RSS
- PWA + 新标签页扩展（extension/ 目录）、全设备响应式（手机/平板/电脑）

## 手动部署

1. 在 Cloudflare 创建一个 Worker，把 `code.js` 全部粘贴进去部署。
2. 绑定一个 KV 命名空间（绑定名 `SKY_GLOB_KV` 或 `SKY_GLOB_DATA` 均可）。
3. 设置环境变量（Secret）`ADMIN_PASSWORD` 为你的管理密码。
4. 可选：Cron 触发器 `0 */6 * * *`（每 6 小时站点巡检）；可选绑定 D1 数据库（绑定名 `SKY_GLOB_DB`）存文章与访问统计，不绑则自动回退 KV/内置内容；在后台填 Telegram / Nezha Token 开启告警与节点状态。

## 代部署服务

想要同款导航站或域名探针监控、懒得自己折腾的，可以找我代部署：
Telegram `@SKY_GLOB` · 邮箱 `j2eework@hotmail.com`

## 目录

- `code.js` — Worker 主程序（含全部页面与 API）
- `assets/site.css` / `assets/app.js` / `assets/dict-en.js` — 首页 CSS/JS 与英文词典源文件（生产环境存 KV，assets v152；自部署时回退主站资源）
- `assets/logo/` — 品牌资产（月环 Logo 深/白/透明、金鲤 favicon）
- `sky-ip/` — Sky Glob IP 检测 Worker（https://ip.pbizk.com，英文 /en/*，sitemap.xml 已同步 GSC/Bing）
- `wrangler.toml` — 一键部署的绑定声明
- `extension/` — Chrome/Edge 新标签页扩展
- `PRODUCT.md` / `PROMOTION.md` — 产品化与推广笔记
- `patches/` — 历次功能补丁脚本（开发记录）

## 作者

拾光（Shiguang）· 邮箱 j2eework@hotmail.com · Telegram https://t.me/SKY_GLOB · GitHub https://github.com/plartworker

IP 检测：https://ip.pbizk.com · 域名探针：https://est.tst.loc.cc

## 品牌资产

Sky Glob 名称、月环 Logo、金鲤图标等品牌资产 © 2026 Sky Glob，保留所有权利，不随代码开源，未经许可不得使用。


## Sky Glob IP — IP 检测网站

**https://ip.pbizk.com**（英文版 https://ip.pbizk.com/en）— IP 纯净度评分、DNS 泄漏检测、端口扫描、测速、工具箱（JSON / 二维码 / 子网 / 编解码 / 密码 / 短链接）与 AI 工具，中英双语，自带 sitemap（26 条）。源码在 `sky-ip/`。
