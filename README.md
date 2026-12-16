# 真需求日报 · Real Demand Daily

多语言 AI 创业简报公开站。纯静态 HTML/CSS/JS，无构建步骤，GitHub Pages 从 `main` 分支根目录发布：
https://hhhtms-cmd.github.io/real-demand-daily/

## 架构（三板块 + 日期索引）

每种语言一个目录：`zh/ en/ es/ ja/`。法语 fr、德语 de 已于 2026-12-12 按 Zoe 要求下线（生成器 data.py 的 LANGS 开关关闭，UI 与译文数据保留，加回即可恢复）；韩语 ko 为第二批候选。每种语言内：

- `index.html` 首页：最新一期完整简报 + 最近日期索引
- `opportunities.html` 板块一「AI 创业前沿」：每日 Top 3，大白话真/伪需求判断，按日期倒序
- `leaders.html` 板块二「AI 大佬动态」：领军人物观点/趋势 + 我们的见解，每日最多 3 条
- `allin.html` 板块三「All-In Podcast 拆解」：四人观点与分歧分析，每周一期；列表只列有新一期拆解的日期，无更新的日期不出现、不写「本期无新一期」占位（Zoe 2026-12-13）
- `archive.html` 日期索引：全部日期 + 当天一句话总结，点进当天完整简报
- `all.html` 总览页（Zoe 2026-12-16）：全部期次完整内容按日期倒序排在一页，最新在最上、第一天 2026-12-11 在最底；顶部日期小目录锚点跳到各期，导航「总览 / All / Todo / すべて」入口。每日新期由 build.py 从 issues.py 自动进入总览页，不要手写死；每日单页与板块列表保留不变。
- `YYYY-MM-DD.html` 每日简报页：内按三板块分节（All-In Podcast 仅有新期那天出现该节，无新期整节不显示、不占位置）
- 根目录 `index.html`：按浏览器语言/上次选择自动跳转，顶部语言切换器切换时保持在同一页
- `assets/style.css` / `assets/app.js`：全站共用样式与锚点兜底逻辑

## 每日新增一期（4 种语言都要同步更新）

1. 在源数据 `issues.py` 顶部插入新一期：`date`、`summary`（一句话总结，4 语言）、
   `items`（Top 3，每条 title/sell/value/verdict/source，4 语言）、
   `leaders`（大佬动态，4 语言）、`allin`（有新期才填，否则 `None`）。
2. 运行 `python3 build.py` 重新生成 `site/`。生成器会自动同步：
   当日页（4 语言）、三板块列表、日期索引一句话总结、首页最新一期、总览页 all.html（新期自动排到最上）。
3. 把 `site/` 全部文件推送到本仓库 `main` 分支根目录。
4. 列表总结规则（Zoe 2026-12-12）：列表/索引/板块页/首页预览的一句话总结
   必须用关键字讲他们在做的事（如「广告浪费审计；老工具接上 Agent；给老系统搭桥」），
   不以公司名打头——没人认识小公司名字；公司名只留在当日正文条目内。
5. 公开版纪律：不出现客户名单、方法论细节、试点价格、内部信息；
   每条收入数字标注验证状态（已验证 / 自报 / 未验证）与来源类型，不编造数字。

## 新增一种语言

1. `data.py` 的 `LANGS` 加代码（如 `ko`），`LANG_NAME` 加名称，`UI` 加整套界面文案。
2. `issues.py` 每期 `summary/items/leaders/allin` 补该语言译文。
3. 根目录跳转页 supported 列表由 `LANGS` 自动生成，重新生成并推送即可。

## 留言区

留言区（Giscus 占位 + 粘贴翻译框）已于 2026-12-12 按 Zoe 要求从所有页面移除，
app.js 中翻译相关代码已清理，锚点 JS 兜底保留。以后想恢复：
在 build.py 的 issue_body() 末尾加回 comments section（UI 文案 comments/comment_note/
translate 等仍在 data.py），仓库 Settings 开 Discussions、安装 giscus app 后
把占位 div 换成 giscus.app 生成的 script（data-mapping="pathname"，data-lang 按页面语言）；
翻译框恢复时在 app.js 加回粘贴翻译逻辑（Translator API 优先、Google Translate 兜底）。

## 邮箱订阅

订阅框已于 2026-12-12 按 Zoe 要求从所有页面移除。以后想恢复：
在 build.py 的 shell() 模板 </main> 前加回订阅 section（UI 文案 subscribe/sub_note 等仍在 data.py），
选定服务（如 Beehiiv/Substack）后把表单 action 换成其订阅端点即可。

## 板块锚点规则（2026-12-12 Zoe 反馈后定）

当日简报页三板块小节带稳定锚点 id，4 语言一致：
AI 创业前沿 `id="opportunities"`、AI 大佬动态 `id="leaders"`、All-In Podcast 拆解 `id="allin"`。
板块列表页条目链接必须带对应锚点（如 leaders.html 条目 → `2026-12-12.html#leaders`），
点进去直接落到该板块，不要从页首开始；日期索引点整期可到页首。
新增一期时由 build.py 自动生成锚点与带锚点链接，不要手改生成后的 HTML。
