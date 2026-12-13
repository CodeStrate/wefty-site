---
title: "The terminal dock"
description: "A terminal inside Wefty, for continuing and resuming sessions."
---

Wefty has its own terminal, built from the same parts as VS Code's (node-pty and xterm.js), so you don't need another window open beside it.

## Opening terminals

- **The terminal button** in the toolbar shows or hides the dock. With no tabs open, it opens one in your home folder.
- **+** in the dock opens a new tab in your home folder.
- **Open in Terminal** on a project, or **Open Folder in Terminal** on any session or memory, opens a tab in that folder.
- **Resume** and **Continue In** open a tab and start the agent (see [Handoff and continue](../handoff/)).

Each tab is a login shell, so it loads your profile and your `PATH`, `nvm` and so on are there:

- **macOS and Linux:** your `$SHELL` with `-l`.
- **Windows:** PowerShell 7 if `pwsh` is on your `PATH`, otherwise Windows PowerShell 5.1.

Tabs are named after the shell and folder, like `zsh - billing-service`, or after the session they resume. A tab's title doesn't follow later `cd`s. Hover a tab to see its folder.

## Hiding, closing and resizing

- **Hiding the dock** keeps every tab running, with its scrollback.
- **Closing a tab (×)** ends its shell and whatever was running in it. Closing the last tab hides the dock.
- **Quitting Wefty** ends all of them.
- **Maximize terminal** fills the window with the terminal; click it again to restore.
- **Resizing:** drag the dock's left edge.

The terminal follows the theme you pick in Settings, colours included.

## Keys

| | macOS | Windows and Linux |
|---|---|---|
| New line in an agent's prompt | <kbd>Shift+Enter</kbd> | <kbd>Shift+Enter</kbd> |
| Copy | <kbd>⌘C</kbd> | <kbd>Ctrl+Shift+C</kbd> |
| Paste | <kbd>⌘V</kbd> | <kbd>Ctrl+Shift+V</kbd> |
| Interrupt | <kbd>Ctrl+C</kbd> | <kbd>Ctrl+C</kbd> |

<kbd>Shift+Enter</kbd> sends a line feed instead of <kbd>Enter</kbd>, so agents like Claude Code start a new line instead of sending the prompt.

## Dragging into the terminal

Drop items on the terminal to type text at the prompt. Nothing runs until you press <kbd>Enter</kbd>.

- **A session** types its resume command.
- **A memory** types its path.
- **Files from Finder** type their paths.
