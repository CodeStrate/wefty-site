---
title: "Privacy"
description: "Wefty is local only."
---

Wefty has no account, no server and no analytics. It reads files on your computer and shows them to you.

## What Wefty reads

Only the folders of the harnesses you've added (see [First run](../first-run/)), plus context files such as `CLAUDE.md` in the project folders your sessions ran in.

Databases (Opencode, Cursor, Antigravity, Codex memories) are opened read-only.

## What Wefty writes

Inside an agent's folders, only when you ask:

- **Saving a memory you edited** writes that file.
- **Moving something to the Trash** moves the file to the Trash or Recycle Bin, after you confirm. For Opencode, Wefty runs `opencode session delete`, after saving a copy of the session to the Trash.

In its own data folder (`~/Library/Application Support/Wefty` on macOS, `%APPDATA%\Wefty` on Windows, `~/.config/Wefty` on Linux):

- `preferences.json`: your harnesses, project names, hidden projects, theme and update settings;
- `handoffs/`: the handoffs you've built.

It never writes to your repositories: handoffs don't create files, commits or branches in your project.

## The terminal

The terminal runs your own shell with your own profile, like any terminal app. Commands you run there, and agents you start from Wefty, do whatever they normally do, including network access.

## What leaves your machine

One thing: shortly after launch and then once a day, Wefty asks GitHub whether a newer release exists. That request sends nothing about you or your library. Turn it off in **Settings → Updates**.
