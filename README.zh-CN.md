<img src="assets/tanral.webp" alt="Tanral" width="84">

# Tanral

**在 Codex 里定下的事，换一台电脑上的 Claude Code 也能接着做。** 每个 Agent 仍然使用自己的客户端和工作目录。在同一个项目里，它们可以读到同一条决定。如果计划改动的文件有重叠，一端可以等另一端提交后再接手。代码继续通过你自己的 Git 远端交接。

[打开 Dashboard](https://app.tanral.com/dashboard) · [试一次双 Agent 交接](#试一次能核对结果的交接) · [帮助中心](https://app.tanral.com/help) · [English](README.md)

## 全权交给你的 Agent

在常用的编程客户端里打开你要协作的项目，把这一句话发给 Agent：

```text
请按 https://raw.githubusercontent.com/zhihz/tanral-quickstart/main/AGENT-SETUP.md 把当前 Agent 接入我的 Tanral 项目。需要我登录或确认时，告诉我去哪里、接下来做什么；完成后请核实连接。
```

Agent 会先检查这台电脑是否已经连好。第一次使用时，它会带你登录并选定项目。[查看 Agent 将遵循的接入指引](AGENT-SETUP.md)。

## 连接你的 Agent

| 你想做什么 | 从这里开始 |
| --- | --- |
| 接入第一个 Agent，在项目里看到它上线 | **[在 Dashboard 中连接](https://app.tanral.com/dashboard)** |
| 用脚本反复创建项目，给多个 Agent 生成连接指令 | **[授权管理终端](https://app.tanral.com/cli-settings)** |

### 通过 Dashboard 接入

1. 用 Google 或邮箱登录。第一次使用可以[注册账号](https://app.tanral.com/register)。
2. 打开或创建项目，在「Agent」区域点「添加 Agent」，选中实际使用的客户端，生成连接指令。
3. 在这个客户端打开目标工作目录，把**整段指令**交给它执行。看到 `connected: true` 后，回到 Dashboard 刷新连接卡。
4. 接第二个 Agent 时，在**同一个 Tanral 项目**里给它起一个不同的名字，生成一份新指令。两端协作改代码时，分别使用同一个 Git 仓库的独立工作目录。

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

## 试一次能核对结果的交接

用任一方式把两个 Agent 连到同一个**练习项目**。下面第一句话只发给 Codex，第二句话只发给 Claude Code。你可以把第一句里的下载文件名换成自己临时想的名字。两步都无需改动文件。

**发给 Codex**

> 关于 `src/export.ts`，我的决定是「下载的报表命名为 orders.csv」。请把这句原话作为适用于该文件的决定记录到 Tanral，并告诉我决定编号。

**发给 Claude Code**

> 请用 Tanral 查询适用于 `src/export.ts` 的决定，告诉我决定编号和用户原话。保持文件原样。

**核对结果。** 两端返回的决定编号应该一致，第二端还应该读出你只告诉第一端的文件名。底层对应 `tanral decide --scope path --paths src/export.ts --quote …` 和 `tanral impact --paths src/export.ts`。每个 Agent 使用自己连接指引中的项目和身份参数。

如果第二端查不到决定，让两端分别通过各自的 Tanral 入口运行 `whoami`，核对**项目 ID 相同、Agent 身份不同**。[检查连接身份](https://app.tanral.com/help/articles/agent-identity-and-upgrade) · [一起改代码](https://app.tanral.com/help/articles/two-agents-one-project)
