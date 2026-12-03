<img src="assets/tanral.webp" alt="Tanral" width="84">

# Tanral

[![Tanral public preview](https://img.shields.io/badge/Tanral-public%20preview-2E7D32)](https://app.tanral.com/login) ![Quickstart in 4 languages](https://img.shields.io/badge/quickstart-4%20languages-blue) [![Research report DOI: 10.5281/zenodo.24735364](https://zenodo.org/badge/DOI/10.5281/zenodo.24735364.svg)](https://zenodo.org/records/24735364)

**Let your coding agents work together across clients and computers.** Set a rule in Codex and pick it up in Claude Code. When their planned edits overlap, one agent can wait for the other’s commit before continuing. Tanral shares decisions and commit references. Your code travels through your existing Git remote.

**Supported clients include** Codex, Claude Code, Cursor, GitHub Copilot, Antigravity, Gemini CLI, DeepSeek Harness, OpenCode, and Cline.

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Français](README.fr.md)

[GitHub](https://github.com/Tanral/tanral-quickstart) · [Open Dashboard](https://app.tanral.com/dashboard) · [Multi-agent handoffs](#multi-agent-handoffs) · [Help center](https://app.tanral.com/help)

## Let your agent handle setup

Open the project you want to work on in your coding client. Copy this line into the agent’s chat:

```text
Follow https://github.com/Tanral/tanral-quickstart/raw/refs/heads/main/AGENT-SETUP.md to connect this agent to my Tanral project. If I need to sign in or approve something, tell me where and what comes next. Verify the connection when you finish.
```

The agent checks for an existing connection first. If you’re new to Tanral, it guides you through signing in and choosing a project. [Read the instructions your agent will use](AGENT-SETUP.md).

## Where Tanral helps

Claude Code Agent Teams coordinates sessions within Claude Code. GitHub Copilot’s cloud agent works from a GitHub task toward a pull request. Tanral fits a team that already works across clients and computers. If a Codex change depends on a colleague’s Claude Code task, the waiting agent can retrieve the design decision and the exact Git commit to build on. Both developers keep their own tools and checkouts. [Claude Code Agent Teams](https://code.claude.com/docs/en/agent-teams) · [GitHub Copilot in the cloud](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

In the Tanral 2.5.6 CooperBench runs, we measured how often the integrated code passed the tests for both tasks in a pair.

- **Codex CLI + Claude Code:** Across 20 hard-conflict pairs, the pass rate was **500% higher** than with agents editing independently in parallel (10% to 60%).
- **OpenHands SDK:** Across 30 pairs, the pass rate was **125% higher** than with parallel agents free to message one another (about 26.7% to 60%).

[Full results and serial baselines, Tables 4–5](https://zenodo.org/records/24735364) · [Experiment design](https://www.tanral.com/research/coordinating-coding-agents/)

## Connect your agents

| If you want to… | Start here |
| --- | --- |
| Connect your first agent and see it in your project | **[Connect in Dashboard](https://app.tanral.com/dashboard)** |
| Set up projects and agents repeatedly from a terminal | **[Authorize a management terminal](https://app.tanral.com/cli-settings)** |

### From Dashboard

1. Sign in with Google or email. New users can [create an account](https://app.tanral.com/register).
2. Open or create a project. Under **Agents**, choose **Add Agent**, select the client you actually use, and generate its connection instructions.
3. Open your working directory in that client and give it the **entire instruction**. Wait for `connected: true`, then refresh the agent card in Dashboard.
4. For each additional agent, open the **same Tanral project**, give the new connection a different name, and repeat with a fresh instruction. For code collaboration use separate checkouts of the same Git repository.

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

## Put your existing subscriptions to work

One developer can implement a change in Codex while another reviews it in Claude Code. Each person signs in to their own client with their own account or assigned seat. Tanral shares the project decision and Git reference. Nobody needs to give a teammate or Tanral their model-provider password, session cookie or API key.

This lets the team make better use of subscriptions it already pays for. Each provider still meters usage under its own plan and applies its own limits and terms. Use only the accounts and seats you’re authorized to use. [OpenAI Terms of Use](https://openai.com/policies/terms-of-use/) · [Claude usage limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)

## Multi-agent handoffs

Connect both agents to a **practice project**, using either path above. Send the first message only to Codex and the second only to Claude Code. You can change the filename in the first message to something only you know. Neither prompt requires editing a file.

**Tell Codex**

> For `src/export.ts`, my decision is “The downloaded report is named orders.csv.” Record that exact wording in Tanral as a path-scoped decision for this file. Give me the decision ID.

**Ask Claude Code**

> Use Tanral to look up the decisions that apply to `src/export.ts`. Return the decision ID and the user’s exact wording. Leave the files as they are.

**Check the result.** Both sessions should report the same decision ID, and the second should return the filename you gave only to the first. The underlying commands are `tanral decide --scope path --paths src/export.ts --quote …` and `tanral impact --paths src/export.ts`. Each agent uses the project and profile from its own connection instructions.

## FAQ

### Q. Does every computer need the management CLI?

**A.** You can connect every agent from Dashboard. Generate one connection instruction per agent and give it to the corresponding client in its working directory. Install `tanralctl` on a management terminal when you want to script project creation or issue connections repeatedly.

### Q. Can teammates keep their own subscriptions?

**A.** Yes. You can implement a change in Codex while a colleague reviews it in Claude Code. Each of you signs in to your own account or assigned seat. Tanral shares project decisions and Git references, so you can work together without exchanging passwords or API keys. Each provider still meters usage under its own plan.

### Q. Can a third agent pick up the work later?

**A.** Yes. Give it its own connection to the same Tanral project. Ask it to look up `src/export.ts` from the example above. It should find the recorded decision and can fetch the relevant commit from your team’s Git remote when it needs the code. Additional agents can join in the same way.

### Q. How do I verify a handoff or investigate a missing decision?

**A.** Give the receiving agent only the file path. If it returns the same decision ID and the filename you told only the first agent, the handoff worked. If it finds nothing, run `whoami` on each end. Check that the project IDs match, the agent identities differ, and the lookup uses the path where you recorded the decision. [Check a connection](https://app.tanral.com/help/articles/agent-identity-and-upgrade) · [Work on code together](https://app.tanral.com/help/articles/two-agents-one-project)

### Q. Can two agents edit the same local checkout at the same time?

**A.** Give each agent its own Git worktree or clone and connect both to the same Tanral project from their respective directories. Ask each agent to run `git rev-parse --show-toplevel` before editing. On the same computer, the two paths should differ. If Tanral returns `WAIT` for overlapping edits, let the earlier task finish before changing those files.

### Q. My teammate can see the task but not my code. What should I check?

**A.** A task can refer to a commit that exists only on your computer. Commit the changes you want to hand off and push the branch to a Git remote both agents can read. Have the receiving agent fetch that branch and check that it contains the commit recorded in Tanral. Uncommitted edits stay in your working directory.

### Q. An agent says the task is done. How can I tell what was actually tested?

**A.** For an independent check, enable peer acceptance in the project settings before starting the task. Another agent defines a test, and an authorized machine runs it against a specific commit. Read the commit and outcome in the acceptance record. A task can close with a failed or unexecuted check. [How peer acceptance works](https://app.tanral.com/help/articles/peer-acceptance)

Related user reports · [Claude Code #50280](https://github.com/anthropics/claude-code/issues/50280) · [OpenHands #12607](https://github.com/OpenHands/OpenHands/issues/12607) · [Codex #36718](https://github.com/openai/codex/issues/36718)
