---
title: "Handoff and continue"
description: "When one agent stops, let another pick the work up."
---

A handoff is a Markdown brief of a session, built from the transcript already on disk. No AI writes it and nothing is sent anywhere. You can paste it into any agent, or have Wefty start another agent on it. Your repository isn't touched: no handoff file in the project, no commit, no branch.

## What a handoff contains

In order:

1. **Header:** the title; the agent, model and branch; the project folder; when it started and was last active (UTC); the message count and the transcript's path; and the command to resume it natively.
2. **A note to the next agent** to continue from where the work left off, and to ask before redoing anything already done.
3. **"This session stopped mid-action"**, if the last thing in the transcript is a tool call. It names that call, and adds "(it never returned)" when it has no output. This is what you see when an agent was cut off by a usage limit.
4. **An instruction to run `git status` and `git diff` first**, and to trust the working tree over the summary.
5. **Goal (first request):** your first prompt, quoted, up to 2,000 characters.
6. **Open threads:** up to 10 lines from the last six turns that read like unfinished work: unchecked `- [ ]` boxes, or lines mentioning TODO, next steps, remaining, still need, not yet or follow up.
7. **Last actions:** the last 8 tool calls. A successful call shows the first two lines of its output. A failed one is marked "(failed)" and shows the last 400 characters of its output, where the error usually is.
8. **Where it left off:** the last 12 prompts and replies, each cut at 1,200 characters.
9. **Files touched:** up to 40, relative to the project.
10. **Related memory files:** memories the session read or wrote, with their paths.

Each handoff is saved in Wefty's data folder as `handoffs/<session>.md`, and rebuilt each time you use it:

| OS | Data folder |
|---|---|
| macOS | `~/Library/Application Support/Wefty` |
| Windows | `%APPDATA%\Wefty` |
| Linux | `~/.config/Wefty` |

## Copy, insert or continue

![The session's ⋯ menu with Continue In open](../../../assets/shots/handoff-menu.png)

From the session's **⋯** menu:

- **Copy Handoff** (also the clipboard button beside **⋯**) copies the Markdown, for pasting into any chat or agent.
- **Insert Handoff Path in Terminal** types the handoff's path, quoted if needed, into the terminal tab in front, followed by a space so you can keep typing your prompt. It types into that tab whatever folder it's in. If no terminal is open, one opens in the project folder.
- **Continue In** opens a new terminal tab in the project folder and starts the agent you pick with the prompt "Read `<handoff path>` and continue the work it describes." The tab is named after the agent and the session, and the session panel closes.

| Continue In | Command Wefty runs |
|---|---|
| Claude Code | `claude '<prompt>'` |
| Codex | `codex '<prompt>'` |
| Opencode | `opencode --prompt '<prompt>'` |
| Antigravity | `agy -i '<prompt>'` |

The agent you pick must be installed and on your shell's `PATH`, because the terminal is a normal login shell. Cursor has no CLI, so it isn't in the list.

Picking the session's own agent ("New session from the handoff") starts a fresh session from the brief. That helps when the original has grown too long. To carry on in the same session, resume it instead.

## Resume in the same agent

The terminal button at the top of a session, or **Resume in Terminal** on a row, opens a terminal tab in the session's folder and runs:

| Agent | Command |
|---|---|
| Claude Code | `claude --resume <id>` |
| Codex | `codex resume <id>` |
| Opencode | `opencode --session <id>` |
| Antigravity | `agy --conversation <id>` |
| Cursor | Can't resume; **Open Folder in Terminal** instead |

**Copy Resume Command** copies the same command. For Claude Code, Codex and older Opencode sessions it starts with `cd` into the folder, so it works from any terminal. **Copy Session ID** copies only the ID.

## If the project moved

When you resume, continue or insert a handoff for a project whose folder has been moved or renamed, Wefty asks:

> **Project billing-service isn't where it used to be**

1. Click **Choose Folder…** and pick where the project is now (**Use This Folder**).
2. Wefty remembers the new location. The project's sessions and memories move to it in the library, and the terminal opens there.

Cancel, and nothing opens. Wefty won't start an agent in a folder that no longer exists.
