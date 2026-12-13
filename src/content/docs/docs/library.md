---
title: "The library"
description: "Every session and memory, as a timeline, a graph or a list."
---

The main window shows the library in one of three views, picked with the buttons at the top right: **Timeline**, **Graph** and **List**. The sidebar decides what's in it, and search narrows it further.

## Timeline

![The timeline: one lane per project, sessions as coloured bars, memories as diamonds](../../../assets/shots/timeline.png)

- **Lanes.** Each project gets a lane, and the project with the newest activity is on top. Memories that apply to every project sit in the **Global** lane at the bottom.
- **Bars** are sessions. Each runs from the first message to the last, coloured by agent. A session that ran over several days is a long bar.
- **Diamonds** are memory and context files, placed at their last edit. A grey diamond is a file several agents share, such as `AGENTS.md`. Hollow diamonds are memories Codex generated itself.
- **The dotted line** is now.
- **Hover** an item to light up what's related to it, and click to open it.
- **Pan** by dragging empty space or scrolling sideways. **Zoom** with <kbd>⌘</kbd>-scroll (<kbd>Ctrl</kbd>-scroll on Windows and Linux), a pinch, or the **−** and **+** at the bottom right. Zooming stops before items shrink to dots.
- **Fit** (the corner button) shows everything again.

Long titles stop short of the next item in their lane.

## Graph

![The graph: each project is a hub with its sessions and memories around it](../../../assets/shots/graph.png)

- **Hubs.** Each project is a grey hub, with its sessions (circles) and memories (diamonds) around it. Global memories gather on their own hub.
- **Solid lines** join an item to its project.
- **Dashed lines** join memories that link to each other, and sessions to the memory files they read or wrote.
- **Drag** a node to untangle the graph, click a hub to open that project, and scroll to zoom. **Fit graph** brings everything back into view.

## List

![The list: everything grouped by date, newest first](../../../assets/shots/list.png)

Everything in one column, grouped under **Today**, **Yesterday**, **Previous 7 Days**, **Previous 30 Days** and **Earlier**. Each row shows the project, the age, and for sessions the message count. Prompts and replies count as messages; tool calls don't. Move between rows with <kbd>↑</kbd> and <kbd>↓</kbd>.

Right-click a row for:

- **Resume in Terminal** (sessions whose agent can resume);
- **Open Folder in Terminal**;
- **Copy Resume Command**, which includes the `cd` into the folder for Claude Code, Codex and older Opencode sessions;
- **Copy Path**;
- **Reveal in Finder** (**Show in File Explorer** on Windows, **Show in File Manager** on Linux);
- **Move to Trash…** (see [Removing things](#removing-things)).

## Search

Press <kbd>⌘F</kbd> (<kbd>Ctrl+F</kbd>) or click the magnifier. Every word you type must match, in any order.

- **Sessions** match on title, first prompt, folder path and git branch.
- **Memories** match on title, description and file path.

A project's folder is part of its sessions' paths, so typing the folder name finds them. A name you gave the project with **Rename…** isn't searched.

- **List:** filters the rows.
- **Timeline and graph:** fades everything that doesn't match, so you keep your place, and moves the view to what it found. The timeline's footer says when nothing matches.

To search inside one conversation, use the search box in the session itself (see [Reading a session](../sessions/)).

## The sidebar

- **Library:** **Everything**, **Sessions** or **Memories**.
- **Harnesses:** click one to show only that agent's items. **+** adds a harness.
- **Projects:** click one to show only that project.

Right-click a project for:

- **Rename…**: a display name in Wefty only. The folder isn't renamed.
- **Open in Terminal**.
- **Remove from Library**: hides the project. Nothing on disk changes. Bring it back from **Settings → Hidden Projects**.
- **Move Project Data to Trash…**: see below.

Hide the sidebar with <kbd>⌃⌘S</kbd> (<kbd>Ctrl+Alt+S</kbd>). The sidebar, the detail panel and the terminal can all be resized by dragging their edges.

## Drag and drop

- **Into the terminal:** drag a list row, a timeline bar, or a graph node onto the terminal. In the graph, drag the node past the canvas edge to carry it out. A memory types its path; a session types its resume command. Files dragged from Finder type their paths. Nothing runs until you press <kbd>Enter</kbd>.
- **Into Wefty:** drop a session transcript, a memory file, or a project folder Wefty already knows onto the window to open it. Files that aren't in your library are refused with a message.

## Removing things

Everything goes to the Trash (the Recycle Bin on Windows), never deleted outright, and Wefty always asks first.

| Item | Can it be moved to the Trash? |
|---|---|
| Claude Code and Codex sessions | Yes. The transcript file goes to the Trash; a trashed session can't be resumed until you restore it |
| Opencode 2.x sessions | Yes, through the `opencode` CLI, which must be installed. Wefty first saves the session's export to the Trash as JSON; restore it with `opencode session import <file>` |
| Older Opencode sessions (`storage/`) | No: update Opencode first |
| Antigravity conversations | No, not yet |
| Cursor chats | No: Cursor keeps every chat in one database, so delete them in Cursor |
| Memory and context files | Yes, except Codex's generated memories, which live in a database |

**Move Project Data to Trash…** moves the project's Claude Code and Codex sessions and its memory files. That includes context files inside the project folder, such as `CLAUDE.md` and `AGENTS.md`; the dialog warns you when it does. Your code isn't touched. Opencode, Antigravity and Cursor sessions stay where they are.

For Claude Code sessions, the folder Claude keeps beside a transcript, holding subagent transcripts and tool output, goes to the Trash too.
