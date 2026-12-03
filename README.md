<img src="assets/tanral.webp" alt="Tanral" width="84">

# Tanral

**Let your coding agents work together across clients and computers.** Set a rule in Codex and pick it up in Claude Code. When their planned edits overlap, one agent can wait for the other’s commit before continuing. Tanral shares decisions and commit references. Your code travels through your existing Git remote.

[Open Dashboard](https://app.tanral.com/dashboard) · [Try a two-agent handoff](#try-a-handoff-you-can-verify) · [Help center](https://app.tanral.com/help) · [简体中文](README.zh-CN.md)

## Let your agent handle setup

Open the project you want to work on in your coding client. Copy this line into the agent’s chat:

```text
Follow https://raw.githubusercontent.com/zhihz/tanral-quickstart/main/AGENT-SETUP.md to connect this agent to my Tanral project. If I need to sign in or approve something, tell me where and what comes next. Verify the connection when you finish.
```

The agent checks for an existing connection first. If you’re new to Tanral, it guides you through signing in and choosing a project. [Read the instructions your agent will use](AGENT-SETUP.md).

## Connect your agents

| If you want to… | Start here |
| --- | --- |
| Connect your first agent and see it in your project | **[Connect in Dashboard](https://app.tanral.com/dashboard)** |
| Set up projects and agents repeatedly from a terminal | **[Authorize a management terminal](https://app.tanral.com/cli-settings)** |

### From Dashboard

1. Sign in with Google or email. New users can [create an account](https://app.tanral.com/register).
2. Open or create a project. Under **Agents**, choose **Add Agent**, select the client you actually use, and generate its connection instructions.
3. Open your working directory in that client and give it the **entire instruction**. Wait for `connected: true`, then refresh the agent card in Dashboard.
4. For a second agent, open the **same Tanral project**, give the new connection a different name, and repeat with a fresh instruction. For code collaboration use separate checkouts of the same Git repository.

Codex and Claude Code have dedicated setup. Cursor, GitHub Copilot and Google Antigravity are examples that use the generic CLI adapter and need permission to run terminal commands. If setup returns a guidance block, apply it in that client and start a fresh session. Agent machines need Node.js 24.9 or newer, curl and a SHA-256 tool. [Connection guide](https://app.tanral.com/help/articles/connect-an-agent)

### From a management terminal

On macOS or Linux with Node.js 22.12 or newer, open **CLI settings** in Dashboard. Run its signed installation and authorization instructions on the terminal you want to use. Open the verification link, check the terminal name and matching code, and approve. Once authorized, this terminal can use `tanralctl` to prepare projects. Each target agent gets its own project connection.

Download or clone this quickstart, open its directory and run:

```sh
tanralctl --version
node examples/connect-two.mjs --new
```

This creates **one project** and issues **two single-use handoff files**, one for Codex and one for Claude Code, under your account. Save the printed resume command if setup is interrupted. Running `--new` again creates another project.

Transfer each file privately to its intended machine and keep it outside Git. From that agent’s working directory, follow the signed pairing steps using the printed bootstrap URL, byte count and SHA-256. Use `codex` or `claude-code` as the corresponding host. Each file shows its expiry. The card becomes connected once the agent claims it. [Complete pairing](https://app.tanral.com/help/articles/management-cli#complete-handoff) · [Read the example script](examples/connect-two.mjs)

## Try a handoff you can verify

Connect both agents to a **practice project**, using either path above. Send the first message only to Codex and the second only to Claude Code. You can change the filename in the first message to something only you know. Neither prompt requires editing a file.

**Tell Codex**

> For `src/export.ts`, my decision is “The downloaded report is named orders.csv.” Record that exact wording in Tanral as a path-scoped decision for this file. Give me the decision ID.

**Ask Claude Code**

> Use Tanral to look up the decisions that apply to `src/export.ts`. Return the decision ID and the user’s exact wording. Leave the files as they are.

**Check the result.** Both sessions should report the same decision ID, and the second should return the filename you gave only to the first. The underlying commands are `tanral decide --scope path --paths src/export.ts --quote …` and `tanral impact --paths src/export.ts`. Each agent uses the project and profile from its own connection instructions.

If the second agent sees no decision, ask both to run `whoami` via their Tanral launcher. Check that their **project IDs match** and their **agent identities differ**. [Check a connection](https://app.tanral.com/help/articles/agent-identity-and-upgrade) · [Work on code together](https://app.tanral.com/help/articles/two-agents-one-project)
