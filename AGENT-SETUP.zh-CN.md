# 把当前编程 Agent 接入 Tanral

用户请你接入 Tanral 时，用用户的语言完成以下步骤。目标是验证当前工作目录中的这个 Agent 已连到用户指定的一个项目。

## 1. 确认当前端点

- 使用编程客户端打开的工作目录。如果只是为了读这份指南才打开入门仓库，切回用户实际要开发的项目；无法判断时再问。
- 按正在运行你的客户端确定宿主。Codex 用 `codex`，Claude Code 用 `claude-code`，DeepSeek Harness 用 `dsh`。Cursor、GitHub Copilot、Google Antigravity 等受支持的客户端用 `generic`，需要终端执行权限。底层模型的品牌不决定宿主。
- 查看当前目录已有的 Tanral 指引。如果有可信的启动入口和本地 profile，先做第 4 步的身份检查。若连接已匹配目标项目和 Agent，直接报告成功。若指向另一项目，先问用户要用哪个绑定。
- 新连接需要 Node.js 24.9 或更高版本、curl 和 SHA-256 校验工具。缺少工具时说明缺哪一项，准备好后从此处继续。

## 2. 为指定项目取得一份连接指令

**通过 Dashboard。** 可以操作用户浏览器时打开 [Dashboard](https://app.tanral.com/dashboard)。需要认证时给出[登录入口](https://app.tanral.com/login)，新用户也可[注册](https://app.tanral.com/register)。密码、邮箱验证码和授权操作都由用户在浏览器内完成。请勿索取密码、邮箱验证码、会话 Cookie 或访问令牌。

说明用户回来后你要做什么，例如「请在 https://app.tanral.com/login 登录。完成后告诉我，我会继续把当前的 Cursor 接入你选定的项目。」用户确认或你看到已登录的 Dashboard 后，继续操作。

1. 打开用户指定的项目。Git 目录同名不能证明是同一个 Tanral 项目。有多个候选时请用户选择。没有项目时先建议名称，经确认后再创建。
2. 在项目的 Agent 区域，如果已有匹配的待领取连接，且原指令仍可用，就复用它。否则点「添加 Agent」，选择实际客户端，只为当前端点生成一份指令。创建即授权本次绑定。已有指令过期或需要替换时，先告知用户。
3. 使用 Dashboard 生成的**整段指令**。无法操作浏览器时，指引用户依次打开「Dashboard / 对应项目 / Agent / 添加 Agent」，选对客户端，然后私下将指令交给当前 Agent，也可存入 Git 目录外仅本人可读的文件并提供路径。指令有有效期且只能领取一次，勿写入日志、提交或共享消息。

**通过已授权的管理终端。** 若用户已用 `tanralctl` 管理该项目，且已知项目 UUID，可在该终端签发一份交接文件。

```sh
tanralctl agents add --project "$PROJECT_ID" --brand "$BRAND" --name "$AGENT_NAME" --operation-id "$OPERATION_ID"
```

使用客户端支持的品牌标识和独立的 Agent 名称。为这一次操作生成一个 UUID，重试时复用。品牌标识如 `cursor`，该客户端的配对宿主则为 `generic`。结果包含私有的 `handoff_file`、到期时间及引导文件描述。仅当用户希望配置管理终端时才引导其进入 [CLI 设置](https://app.tanral.com/cli-settings)，按官方步骤安装并授权设备。让用户在浏览器打开返回的验证网址，核对终端名和匹配码后批准。授权中断时用 `tanralctl auth login --resume` 继续。首次连接也可以直接走 Dashboard。

## 3. 在目标工作目录完成配对

在目标 Agent 的工作目录执行 Dashboard 给出的指令。若使用管理 CLI 的交接文件，读取[签名配对步骤](https://app.tanral.com/help/read/management-cli.zh.html#complete-handoff)。在同一目录使用返回的引导文件 URL、字节数、SHA-256、私有交接文件及正确的宿主执行。保留完整下载与校验步骤。领取中断时先按启动器的恢复提示继续。

按安装结果应用宿主专用指引，并保留用户已有的配置。需要修改客户端设置或打开新会话时，告诉用户改哪里、重新打开哪个目录以及接下来运行哪项验证。

## 4. 核实身份并报告

使用这个端点的可信启动入口、项目 UUID、宿主和本地 profile ID。Dashboard 客户端 ID 与本地 profile ID 各有用途。在原工作目录运行：

```sh
node "$TANRAL_ENTRY" --project "$PROJECT_ID" --harness "$HOST" --profile "$PROFILE_ID" profile current
node "$TANRAL_ENTRY" --project "$PROJECT_ID" --harness "$HOST" --profile "$PROFILE_ID" whoami --json
```

`profile current` 检查本地绑定。`whoami` 联系 Tanral 服务。成功时核对返回的 `whoami.project_id`、`whoami.client_id` 和 `whoami.connection_id`。仅保存了 profile、生成了指令或进程正常退出，都不足以确认在线连接。服务不可达、权限不足或额度耗尽时，向用户说明实际结果和 CLI 提示的下一步，保留绑定供重试。

验证成功后，说明连到了哪个项目、用的是哪个 Agent，用户即可在当前目录下达开发任务。尚需用户登录、调整宿主或验证身份时，明确当前停在哪一步以及怎样继续。保留项目文件、订阅和其他 Agent 的原状。

## 为什么用这种方式协作

Tanral 让不同电脑上的 Agent 共享决定和 Git 提交引用，每个人仍使用自己的原生客户端和获授权的账号。Claude Code Agent Teams 侧重 Claude Code 会话分工，GitHub Copilot 云端工作流侧重任务和拉取请求。在团队的 CooperBench v0.0.19 CLI 实验中，20 对高冲突任务里，合并后两项都通过的有 12/20（Tanral 2.5.6 默认模式）、2/20（独立并行）和 13/20（固定串行）。这组数字衡量的是协作方式。[产品对比和两组跑分](README.zh-CN.md#什么时候适合用-tanral) · [研究归档](https://zenodo.org/records/24735364)。
