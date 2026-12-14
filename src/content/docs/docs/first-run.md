---
title: "First run"
description: "What Wefty finds on first launch, and where it looks."
---

On first launch Wefty scans for Claude Code sessions and starts a one-minute tour. Press <kbd>←</kbd> and <kbd>→</kbd> to move through the tour and <kbd>Esc</kbd> to leave. Replay it any time from **Help → Show Tour**, or the **Start Tour** button in the Help window (<kbd>⌘?</kbd> on macOS, <kbd>Ctrl+?</kbd> elsewhere).

## Your agents

Wefty calls each agent a **harness**. Only Claude Code is scanned at first. To add the others, click **+** next to **Harnesses** in the sidebar. Each one in that menu says whether Wefty **found** it on your computer. You can add one that isn't installed yet.

| Harness | Sessions | Resume | Status |
|---|---|---|---|
| Claude Code | Yes | `claude --resume` | Tested |
| Codex CLI | Yes | `codex resume` | Sessions tested; generated memories untested |
| Opencode | Yes | `opencode --session` | Untested |
| Antigravity CLI (`agy`) | Yes | `agy --conversation` | Untested |
| Cursor | Yes | None: opens a terminal in the folder | Limited (see below) |

To stop scanning a harness, right-click it in the sidebar and choose **Remove from Library**, or switch it off in **Settings → Harnesses**. Its files aren't touched. One harness always stays on, so the last one can't be removed.

## Cursor support is limited

Since 0.3.0, Cursor sessions get less than the other agents: Wefty doesn't read the details the new session features use from Cursor's chat history. A Cursor session shows your prompts, the replies, and each tool call's name and arguments, but:

- no times, so no day dividers;
- no questions you were asked, so no decision cards;
- no tool output, so tool calls say "No result recorded." and are never marked failed.

Cursor also can't resume, can't be picked under **Continue In**, and its chats can't be moved to the Trash from Wefty. You can still hand a Cursor session off to another agent: **Copy Handoff** and **Continue In** work from any session.

Cursor support will follow user feedback, and a later release will mark Cursor as a legacy harness. If you rely on it, [open an issue](https://github.com/CodeStrate/Wefty/issues).

## Where sessions come from

Wefty reads what the agents already write to disk. Paths are shown for macOS and Linux; on Windows `~` is your user folder.

| Harness | Where Wefty looks |
|---|---|
| Claude Code | `~/.claude/projects/*/*.jsonl` |
| Codex | `~/.codex/sessions` and `~/.codex/archived_sessions`; names from `~/.codex/session_index.jsonl` |
| Opencode | `~/.local/share/opencode/opencode.db` (2.x), or `storage/` beside it (older versions). `$XDG_DATA_HOME` is used if set |
| Antigravity | `~/.gemini/antigravity-cli`: the `conversation_summaries.db` index, or the `brain/` folders when there's no index |
| Cursor | `state.vscdb` in Cursor's user folder (`~/Library/Application Support/Cursor/User` on macOS) |

SQLite files are opened read-only with Node's built-in SQLite, so you don't need the `sqlite3` tool.

A project is one working folder. Sessions from different agents in the same folder share a project.

Claude Code names its project folders after the project's path with `/`, `.` and `_` all turned into `-`. That can't be reversed exactly. When a session doesn't record its folder, Wefty searches your disk for the matching path.

## Staying up to date

Wefty watches the folders of the harnesses you've added, and rebuilds the library when an agent writes. The footer of the sidebar says when the library was last updated. To force a scan, click the **Rescan agent folders** button (the circular arrows) at the top of the sidebar.

## If something is missing

- **A whole agent is missing:** check it's added under **Harnesses**. Its row in **Settings → Harnesses** shows how many sessions and memories it found.
- **A project is missing:** it may be hidden. Projects you removed are listed in **Settings → Hidden Projects**; click **Show in Library** to bring one back.
- **A session is missing:** sessions with no messages aren't listed, and nor are subagent sessions (Claude Code side chains, Opencode child sessions). Without its index, Antigravity can't tell subagent conversations apart, so a few may appear.
- **Antigravity shows few titles or folders:** that happens without `conversation_summaries.db`. Titles then come from `annotations/<id>.pbtxt` and folders from `history.jsonl`.

See [Troubleshooting](../troubleshooting/) for more.
