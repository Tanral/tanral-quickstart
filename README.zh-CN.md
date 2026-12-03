<img src="assets/tanral.webp" alt="Tanral" width="84">

# Tanral

[![Tanral 公开预览](https://img.shields.io/badge/Tanral-public%20preview-D6A62F)](https://app.tanral.com/login) ![入门指南支持 4 种语言](https://img.shields.io/badge/quickstart-4%20languages-blue) [![研究报告 DOI：10.5281/zenodo.24735364](https://zenodo.org/badge/DOI/10.5281/zenodo.24735364.svg)](https://zenodo.org/records/24735364)

**在 Codex 里定下的事，换一台电脑上的 Claude Code 也能接着做。** 每个 Agent 仍然使用自己的客户端和工作目录。在同一个项目里，它们可以读到同一条决定。如果计划改动的文件有重叠，一端可以等另一端提交后再接手。代码继续通过你自己的 Git 远端交接。

**已支持的客户端（部分）：** Codex、Claude Code、Cursor、GitHub Copilot、Antigravity、Gemini CLI、DeepSeek Harness、OpenCode、Cline。

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Français](README.fr.md)

[GitHub](https://github.com/Tanral/tanral-quickstart) · [打开 Dashboard](https://app.tanral.com/dashboard) · [多 Agent 交接](#多-agent-交接) · [帮助中心](https://app.tanral.com/help)

## 全权交给你的 Agent

在常用的编程客户端里打开你要协作的项目，把这一句话发给 Agent：

```text
请按 https://github.com/Tanral/tanral-quickstart/raw/refs/heads/main/AGENT-SETUP.zh-CN.md 把当前 Agent 接入我的 Tanral 项目。需要我登录或确认时，告诉我去哪里、接下来做什么；完成后请核实连接。
```

Agent 会先检查这台电脑是否已经连好。第一次使用时，它会带你登录并选定项目。[查看 Agent 将遵循的接入指引](AGENT-SETUP.zh-CN.md)。

## 什么时候适合用 Tanral

Claude Code Agent Teams 让多个 Claude Code 会话分工；GitHub Copilot 云端 Agent 适合从 GitHub 任务做到拉取请求。Tanral 适合已经在不同客户端、不同电脑上开发的团队。比如你在 Codex 里写前端，同事在 Claude Code 里改接口，前端 Agent 可以等接口提交后，查到约定的字段和对应的 Git 提交，再接着写。两个人保留各自的工具和工作目录。[Claude Code Agent Teams](https://code.claude.com/docs/en/agent-teams) · [GitHub Copilot 云端工作流](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

Tanral 团队使用 CooperBench v0.0.19 评测默认模式下的 Tanral 2.5.6。只有**合并后的代码同时通过两项任务的测试**，这一对才算通过。

| 工具与任务集 | 并行基线 | Tanral | 固定顺序串行 |
| --- | --- | --- | --- |
| Codex CLI + Claude Code，20 对高冲突任务 | 2/20（各自独立修改） | **12/20** | 13/20 |
| OpenHands SDK，30 对任务 | 8/30（允许互发消息） | **18/30** | 17/30 |

两组中，Tanral 都比各自的并行基线多通过 10 对任务。固定串行在第一组多通过 1 对，在第二组少通过 1 对。两组任务有重叠，各条件的 Git 初始设置也有差异。表中未对 Claude Code Agent Teams 或 Copilot 云端 Agent 直接跑分。[研究归档，表 4、表 5](https://zenodo.org/records/24735364) · [实验设计](https://www.tanral.com/research/coordinating-coding-agents/)

## 连接你的 Agent

| 你想做什么 | 从这里开始 |
| --- | --- |
| 接入第一个 Agent，在项目里看到它上线 | **[在 Dashboard 中连接](https://app.tanral.com/dashboard)** |
| 用脚本反复创建项目，给多个 Agent 生成连接指令 | **[授权管理终端](https://app.tanral.com/cli-settings)** |

### 通过 Dashboard 接入

1. 用 Google 或邮箱登录。第一次使用可以[注册账号](https://app.tanral.com/register)。
2. 打开或创建项目，在「Agent」区域点「添加 Agent」，选中实际使用的客户端，生成连接指令。
3. 在这个客户端打开目标工作目录，把**整段指令**交给它执行。看到 `connected: true` 后，回到 Dashboard 刷新连接卡。
4. 每增加一个 Agent 时，在**同一个 Tanral 项目**里给它起一个不同的名字，生成一份新指令。两端协作改代码时，分别使用同一个 Git 仓库的独立工作目录。

Codex 和 Claude Code 有专用适配。Cursor、GitHub Copilot、Google Antigravity 等客户端通过通用 CLI 接入，需要能够执行终端命令。如果安装结果给出一段宿主指引，按提示添加到对应客户端，再开一个新会话。运行 Agent 的机器需要 Node.js 24.9 或更高版本、curl 和 SHA-256 校验工具。[连接指南](https://app.tanral.com/help/articles/connect-an-agent)

### 通过管理终端接入

在配有 Node.js 22.12 或更高版本的 macOS 或 Linux 终端上，执行 Dashboard「CLI 设置」提供的签名安装与授权指令。打开核对链接，确认终端名称和匹配码后批准。获得授权的终端可以用 `tanralctl` 准备项目，每个实际工作的 Agent 各领一份独立的项目连接。

下载或克隆本入门仓库，进入目录后运行：

```sh
tanralctl --version
node examples/connect-two.mjs --new
```

脚本会在你的账号下创建 **1 个项目**，并为 Codex 和 Claude Code **各签发 1 份一次性交接文件**。保留终端打印的恢复命令，中断后可继续同一次操作。再次运行 `--new` 会另建一个项目。

把每份文件私下交给对应机器，保存在 Git 仓库之外。在目标 Agent 的工作目录里，按签名配对步骤操作，使用脚本打印的引导文件地址、字节数和 SHA-256，宿主分别填 `codex` 和 `claude-code`。文件可在显示的到期时间前领取。Agent 领取成功后，Dashboard 才会显示「已连接」。[完成目标机配对](https://app.tanral.com/help/articles/management-cli#complete-handoff) · [查看示例脚本](examples/connect-two.mjs)

## 让已有订阅各尽其用

一位同事可以在 Codex 里实现功能，另一位在 Claude Code 里审查改动。每个人继续在原客户端登录自己的账号，使用本人订阅或团队分配的席位。Tanral 负责传递项目决定和 Git 引用，协作时无需把模型服务的密码、会话 Cookie 或 API 密钥交给同事或 Tanral。

这样，团队已经付费的工具都能用在合适的工作上。各家服务仍按原套餐计量，使用时须遵守对应的条款、席位授权和用量限制。[OpenAI 使用条款](https://openai.com/policies/terms-of-use/) · [Claude 用量说明](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)

## 多 Agent 交接

用任一方式把两个 Agent 连到同一个**练习项目**。下面第一句话只发给 Codex，第二句话只发给 Claude Code。你可以把第一句里的下载文件名换成自己临时想的名字。两步都无需改动文件。

**发给 Codex**

> 关于 `src/export.ts`，我的决定是「下载的报表命名为 orders.csv」。请把这句原话作为适用于该文件的决定记录到 Tanral，并告诉我决定编号。

**发给 Claude Code**

> 请用 Tanral 查询适用于 `src/export.ts` 的决定，告诉我决定编号和用户原话。保持文件原样。

**核对结果。** 两端返回的决定编号应该一致，第二端还应该读出你只告诉第一端的文件名。底层对应 `tanral decide --scope path --paths src/export.ts --quote …` 和 `tanral impact --paths src/export.ts`。每个 Agent 使用自己连接指引中的项目和身份参数。

如果第二端查不到决定，让两端分别通过各自的 Tanral 入口运行 `whoami`，核对**项目 ID 相同、Agent 身份不同**。[检查连接身份](https://app.tanral.com/help/articles/agent-identity-and-upgrade) · [一起改代码](https://app.tanral.com/help/articles/two-agents-one-project)

**让第三个 Agent 接手。** 比如稍后打开 Cursor，用独立连接加入同一项目，只把上面的查询指令发给它。它也应能读出同一个决定编号和文件名。更多 Agent 可以按同样的方式加入。
