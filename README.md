<p align="center">
  <a href="https://reefruan.github.io/tonerelay-portal/#experience"><img src="public/brand/tonerelay-icon.svg" width="80" height="80" alt="ToneRelay S 曲线图标" /></a>
</p>

# ToneRelay Portal — Lightroom MCP 风格与效果画廊

[中文](README.md) | [English](README.en.md)

面向摄影与 **Adobe Lightroom Classic** 的参考图、调色风格和对话修图入口。先浏览喜欢的颜色与光影，再把目标带进与 Agent 的对话。云版 Lightroom 目前是[实验性支持](https://github.com/ReefRuan/tonerelay-lightroom-mcp/blob/main/INSTALL.md#lightroom-桌面版云版实验性)。

ToneRelay connects AI agents to Lightroom Classic through the Model Context Protocol (MCP), for conversational AI photo editing, reference-based color grading, and photography workflows. This repository is its website and style gallery—not the MCP runtime.

[打开画廊](https://reefruan.github.io/tonerelay-portal/#gallery) · [看看怎样修图](https://reefruan.github.io/tonerelay-portal/#experience) · [安装与使用](https://reefruan.github.io/tonerelay-portal/#experience) · [给 MCP 点 Star](https://github.com/ReefRuan/tonerelay-lightroom-mcp) · [Bilibili 主页](https://space.bilibili.com/2869626) · [联系作者](https://reefruan.github.io/tonerelay-portal/contact.html)

<p align="center">
  <a href="https://reefruan.github.io/tonerelay-portal/#experience"><img src="docs/assets/readme-portal-dialogue.jpg" width="900" alt="ToneRelay Portal 体验页：对话修图与 Lightroom 实际结果" /></a>
</p>

<sub>体验页实拍截图。Lightroom 与 Agent 对话画面来自实际修图工作流；图片来源与许可见下方「图片来源与许可」。</sub>

## 先找到喜欢的颜色，再开始修图

**[推荐先逛风格与效果画廊 →](https://reefruan.github.io/tonerelay-portal/#gallery)** 颜色、光影和参考图比风格名称更直观。点击小图进入画廊，找到喜欢的方向，再带进修图对话。

<a href="https://reefruan.github.io/tonerelay-portal/#gallery"><img src="docs/assets/readme-gallery-preview.png" width="360" alt="点击浏览 ToneRelay 风格与效果画廊中的摄影参考图" /></a>

在[在线画廊](https://reefruan.github.io/tonerelay-portal/#gallery)浏览六个胶片风格包：FUJICOLOR C200、NATURA 1600、PRO 160NS、PRO 400H、PROVIA 100F 与 SUPERIA X-TRA 400。

点开卡片，可以查看参考照片、颜色关系、适用场景和来源；喜欢的包可以单独下载，再把说明和参考图交给 Agent。无需登录，也不需要搭建后端。

<p align="center">
  <a href="docs/assets/readme-style-detail.png"><img src="docs/assets/readme-style-detail.png" width="760" alt="C200 风格包详情：十张参考照片、风格说明与下载入口，点击放大" /></a>
</p>

风格包提供 Markdown 说明和参考图，**不是 Lightroom 预设**，下载它也不等于安装了 MCP；目前不承诺按包编号自动安装。完整目录、ZIP 与逐图署名见 [风格与效果包](style-packs/README.md)。

画廊还提供两个明确标为候选的效果包：[自适应肤色保护 E01](https://reefruan.github.io/tonerelay-portal/?preset=skin-tone-adaptive-fidelity#gallery) 与[朦胧发光人像 E02](https://reefruan.github.io/tonerelay-portal/?preset=luminous-mist-portrait#gallery)。它们的 Lightroom 成对效果尚待验证；E02 仅分发文字与原站照片链接，不包含第三方照片文件。

## 看结果，继续讨论怎么修

接入 ToneRelay 后，Agent 可以读取当前照片与目录预览、调整显影参数、回读 Lightroom 实际渲染结果，再根据反馈继续精修。还可以结合参考图仿色、主体蒙版与批量星级整理；具体能力以当前安装版本为准。

<p align="center">
  <a href="https://reefruan.github.io/tonerelay-portal/#experience"><img src="docs/assets/readme-portal-experience.png" width="900" alt="ToneRelay 对话修图介绍页：Lightroom 工作流与 Agent 对话中的实际结果" /></a>
</p>

> “参考这张图的颜色，先做一版。”
>
> “暗部再亮一点，肤色别偏黄，给我看前后对比。”

<p align="center">
  <a href="https://reefruan.github.io/tonerelay-portal/#experience"><img src="docs/assets/readme-dialogue-workflow.png" width="900" alt="ToneRelay 当前网页的多轮对话修图展示：Lightroom 画面、第一版结果与反馈后的修改" /></a>
</p>

<sub>上图来自 Portal 的对话修图展示区；其中的 Lightroom 与 Agent 对话画面来自作者此前的实际工作流，并非为本次文档更新重新执行修图。[更多实际操作画面与图片来源](public/experience/SOURCES.md)。Agent 负责判断目标，ToneRelay 负责执行与回读；不是每张照片都能一键得到相同结果。</sub>

## 局部光影与预览

让 Agent 在 Lightroom 虚拟副本上画蒙版，在对话里看效果。画笔大小、羽化和流量都可以继续调整。可用功能以已安装的 MCP 版本为准，详见 [常见问题](docs/faq.md)。

## 从一张照片，到一整组照片

52 个 MCP 工具，涵盖显影与色彩、编辑版本回读、图库批量操作、预览和导出。当前一览已同步公开 0.7.0 源码，包含批量导入、完整显影参数读取、版本差异比较与历史参数重放；具体可用工具以安装版本为准。

[![ToneRelay MCP 工具一览：修图参数与回读、批量操作与导出、图片测量与对比](docs/assets/mcp-tools-overview/tools-list.zh.two-column.jpg)](docs/assets/mcp-tools-overview/tools-list.zh.two-column.jpg)

## 把当前照片送到 PhotoCraft 或 Photoshop

在 Lightroom Classic 里选好要继续修的那一版，把下面任一条提问发给能操作本机编辑器的 Agent。需要安装对应的桌面应用。

### 推入 PhotoCraft，接着调曲线

> 把当前虚拟副本按原尺寸送到 PhotoCraft。用 16 位 TIFF 保留这版调色和裁切，打开并核对尺寸后交给我。

TIFF 保留渲染后的画面。如果想从原片重新调白平衡，可以换一种方式。

> 在 PhotoCraft 打开这版对应的 RAW，把 Lightroom 调整另存为独立 XMP。检查参数是否载入，别覆盖已有的 XMP。

必要时在 PhotoCraft 中手动载入设置。两个软件对同一份显影参数的呈现可能不同。

### 推入 Photoshop，精修穿过彩窗的光

> 把当前选片以原尺寸 16 位 TIFF 在 Photoshop 里打开。保留窗上的颜色和高光，先别替我修，我要自己加一层光。

如果已经开始画光，下一次可以说“切回刚才带图层的 Photoshop 工程，保留未保存的修改，不要重新导出”。Agent 需要能核对本机文档。仅完成导出时，请先查看文件位置。

### 回顾 Lightroom 里的版本

> 把这张图已保存的修前、首调和末调并排放到回复里，标明 A、B、C。找不到的版本请告诉我。

支持比较 1–9 张已保存的预览。外部工程里的改动需要另行保存并导入，才会出现在 Lightroom 里。

## 怎么开始

1. [浏览画廊](https://reefruan.github.io/tonerelay-portal/#gallery)，或先看[对话修图介绍](https://reefruan.github.io/tonerelay-portal/#experience)。
2. 在[安装与使用](https://reefruan.github.io/tonerelay-portal/#experience)复制完整安装提示词，或直接使用[本文末尾的简短入口](#直接复制安装与更新提示词)。需要逐步操作时，查看 MCP 仓库的[技术安装指南](https://github.com/ReefRuan/tonerelay-lightroom-mcp/blob/main/INSTALL.md)。Agent 会先检查本机已有安装，再核对官方来源、访问权限、固定版本与安装说明。
3. 安装可用并完成验证后，打开 Lightroom Classic 与目标 Catalog，从“看看当前照片”开始。遇到问题可查看 Portal 的 [FAQ](docs/faq.md)，卸载见[卸载提示词](docs/uninstall-prompt.md)。

MCP 已公开，当前为可按固定源码版本安装的源码预览，不代表已发布稳定安装包或完成全平台验收。安装以 [MCP 仓库的指南](https://github.com/ReefRuan/tonerelay-lightroom-mcp/blob/main/INSTALL.md)为准；下载时固定完整提交，标签也须核验其指向的完整提交，先查询官方 `main` 最新完整 commit，再锁定该提交完成本次安装。网页复制提示词不等于已经完成安装；未安装时安装，已安装旧版本时查询并更新到执行时官方 main 的最新提交；相同版本与 commit 且健康时只核验并复用。Portal 的安装提示词、FAQ 与卸载说明保留原位，不迁移或改变目录结构。

双源入口分工：[GitHub MCP 源码主源](https://github.com/ReefRuan/tonerelay-lightroom-mcp)／[Gitee MCP 源码备用](https://gitee.com/ReefRuan/tonerelay-lightroom-mcp)，以及 [GitHub Portal 文档主源](https://github.com/ReefRuan/tonerelay-portal)／[Gitee Portal 文档备用](https://gitee.com/ReefRuan/tonerelay-portal)。GitHub 不可达时，可核验并使用 Gitee 的固定完整 commit；镜像可能滞后，不混用不同版本组件。Portal 不提供 MCP 安装源码，源码备用也不代替 pip 依赖源；完整核验与依赖网络规则见[安装提示词](docs/install-prompt.md)。

## Portal 与 Runtime 分工

| 仓库 | 用途 |
| --- | --- |
| **本仓库：[tonerelay-portal](https://github.com/ReefRuan/tonerelay-portal)** | 产品介绍、摄影风格画廊、风格与候选效果包、安装提示词与 FAQ，以及 MCP 安装入口 |
| **[tonerelay-lightroom-mcp](https://github.com/ReefRuan/tonerelay-lightroom-mcp)** | 连接 Agent 与 Lightroom Classic 的本地 MCP Runtime、Lightroom 插件及接入组件；[安装指南](https://github.com/ReefRuan/tonerelay-lightroom-mcp/blob/main/INSTALL.md)、[使用指南](https://github.com/ReefRuan/tonerelay-lightroom-mcp/blob/main/USAGE.md)与 Star 入口都在这里 |

网站的[安装与使用入口](https://reefruan.github.io/tonerelay-portal/#experience)与实际效果展示位于同一页；独立介绍页与 [sitemap.xml](https://reefruan.github.io/tonerelay-portal/sitemap.xml)供分享和搜索引擎读取，不作为另一套安装流程。收录、排名和推荐由各平台决定。

## 本地预览

画廊在“互联网蒸馏预设”之后提供“生成类”分组，目前包含「kigurumi模拟」：蓝发头壳示例、完整单文件 Skill 和蓝发示例提示词，均可一键复制。

```bash
pnpm install
pnpm dev
```

交互式画廊可直接预览；独立介绍页由构建生成，查看完整站点时运行 `pnpm build`，再运行 `pnpm preview`。

FAQ 更新、内容维护、本地验证和部署流程见[开发维护手册](docs/development-runbook.md)。这是一份按需查阅的 Runbook，不注册为 Skill。

网页代码位于 `src/` 和 `public/`；风格与效果包位于 `style-packs/`；安装提示词、FAQ 与卸载提示词仍保留在本仓库 `docs/`，供网页复制和阅读。[安装与使用](https://reefruan.github.io/tonerelay-portal/#experience)提供直观入口；详细步骤见 [MCP 仓库的 INSTALL.md](https://github.com/ReefRuan/tonerelay-lightroom-mcp/blob/main/INSTALL.md)。

## 图片来源与许可

本页新截图来自 Portal 网页，按网页布局显示并可能缩放；截图中的第三方照片仍分别适用原许可，不因截屏而改为项目作者作品。画廊总览可见封面与 C200 详情参考图的署名如下，包内其他照片见各[风格包 `package.json`](style-packs/packages/)及网页逐图来源入口。实际修图与对话截图的来源见 [工作流截图记录](public/experience/SOURCES.md)。

<details>
<summary>画廊总览与 C200 详情截图：摄影师、原图与许可</summary>

总览中的五张封面：

| 风格包 | 摄影师／原图 | 许可 |
| --- | --- | --- |
| C200 | [Chipmunk LIN — 離鄉 / FUJIFILM C200](https://www.flickr.com/photos/130477966@N06/48806348736) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| NATURA 1600 | [Gemini st. — nightwalk](https://www.flickr.com/photos/79635710@N05/9758617445) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| PRO 160NS | [doca doca — 150315B7528PN160NS](https://www.flickr.com/photos/19924293@N08/16203711663/) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| PRO 400H | [Ustynskyi — Lisa](https://www.flickr.com/photos/99473925@N07/13223092445) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| PROVIA 100F | [Un ragazzo chiamato Bi — 3 colors and the moon](https://www.flickr.com/photos/57688343@N00/18029320402) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |

C200 详情中的十张参考照片（顺序对应[包内来源记录](style-packs/packages/fuji-film-c200/package.json)）：

| 编号 | 摄影师／原图 | 许可 |
| --- | --- | --- |
| 01 | [Chipmunk LIN — 離鄉 / FUJIFILM C200](https://www.flickr.com/photos/130477966@N06/48806348736) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| 02 | [Chipmunk LIN — 公園的小柴柴 / FUJIFILM C200](https://www.flickr.com/photos/130477966@N06/48805907483) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| 03 | [Sudipta Arka Das — ...](https://www.flickr.com/photos/34804966@N03/8044297521) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| 04 | [Dane Van — Edit -1-5](https://www.flickr.com/photos/11028609@N05/40348704133) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| 05 | [Toffee Maky — Jug and Glass](https://www.flickr.com/photos/86543134@N03/13442559963) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| 06 | [Chi Bellami — Postbox Trio](https://www.flickr.com/photos/46644449@N02/8128629297) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| 07 | [brenkee — Planned Nature](https://www.flickr.com/photos/55128416@N05/13088517763) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| 08 | [Dane Van — Edit -1-9](https://www.flickr.com/photos/11028609@N05/39899830840) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| 09 | [+AARON++ — 中央体育场 / 南京](https://www.flickr.com/photos/50704193@N07/8284339196) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| 10 | [Chi Bellami — RNLI Bembridge Lifeboat Station, Isle of Wight](https://www.flickr.com/photos/46644449@N02/46786107765) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |

截图不改变以上照片的许可；再分发图片时请保留作者、来源、许可与改动说明，并遵守适用的相同方式共享条件。

</details>

作者及维护者：[Reef Ruan (@ReefRuan)](https://github.com/ReefRuan) · [Bilibili](https://space.bilibili.com/2869626)。喜欢对话修图，欢迎给 [Lightroom MCP 仓库点 Star](https://github.com/ReefRuan/tonerelay-lightroom-mcp)。Copyright (C) 2026 Reef Ruan。

作者创作的代码与文字采用 [GNU AGPL-3.0-only](LICENSE)；适用范围和第三方素材例外见[授权范围](LICENSE-SCOPE.md)。摄影作品属于各原作者；仓库级 AGPL 不会替代它们的原许可。ToneRelay 是独立项目，非 Adobe 官方产品。

## 直接复制安装与更新提示词

在 GitHub 点击下方代码块右上角的复制按钮，粘贴给当前 Agent。这是只有 MCP 双仓库链接的[短入口](docs/install-short-prompt.md)。完整[安装提示词](docs/install-prompt.md)与 [FAQ](docs/faq.md)在 Portal 维护，并同步到 MCP 仓库根目录；取得 MCP 完整源码后，可直接阅读其中的 INSTALL-PROMPT.md、FAQ.md 和 INSTALL.md，无需再次访问 Portal。

[打开网页安装与使用 →](https://reefruan.github.io/tonerelay-portal/#experience) · [打开完整安装提示词 →](docs/install-prompt.md) · [Gitee 提示词备用 →](https://gitee.com/ReefRuan/tonerelay-portal/blob/main/docs/install-prompt.md)

<!-- install-short-prompt:start -->
```text
请在当前 Agent 客户端安装或更新 ToneRelay for Lightroom Classic。
目标：执行时官方公开 MCP 仓库 main 分支的最新代码。先查询并记录一次完整的 40 位 commit，整次安装统一使用该提交，期间 main 前进也不混装；我明确指定版本或 commit 时按我的指定。
官方主源及备用：
https://github.com/ReefRuan/tonerelay-lightroom-mcp
https://gitee.com/ReefRuan/tonerelay-lightroom-mcp

先只读检查：未安装则安装；已有较旧版本即使健康也更新到目标；版本与 commit 均相同且健康时只核验并接入，不重复安装。较新版本、开发版或来源不明时先报告差异，不静默降级。只有我明确要求“只接入客户端”或“不升级”时才跳过更新。
核验公开仓库身份，通过官方 API 或 Git 解析 main，使用所得提交根目录的 INSTALL-PROMPT.md、FAQ.md 和 INSTALL.md。执行一次完整提示词，FAQ 按症状查阅，不递归执行 README。源码附带旧提示词的提交号不能替换本次解析结果。本次已授权普通安装／更新步骤。将完整源码放入 ToneRelay 专用安装根目录，组件统一到该提交。已解析 GitHub main 时，备用源须提供同一提交；最初仅 Gitee 可达时解析其 main，并说明尚未核验 GitHub 的最新状态。
保留照片、Catalog、数据、有效配置、访问模式、绑定、其他客户端条目和用户修改过的 Skill。连续完成必要授权及同一客户端新会话的只读验收。确认通过后只告知最新版本和新建对话即可使用，否则简报阻塞和下一步。不重放结果未知的写入。
```
<!-- install-short-prompt:end -->

<a href="https://reefruan.github.io/tonerelay-portal/#experience"><kbd>打开安装与使用 →</kbd></a> · [查看完整安装提示词 →](docs/install-prompt.md)
