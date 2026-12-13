---
title: "Troubleshooting"
description: "Fixes for common problems."
---

## A session or agent is missing

1. Check the agent is added under **Harnesses** in the sidebar. Only Claude Code is scanned at first.
2. Open **Settings → Harnesses**. An agent that says "Not found on this Mac" has no data where Wefty looks ([First run](../first-run/#where-sessions-come-from) lists the places).
3. Check **Settings → Hidden Projects**: a project you removed is still there.
4. Click **Rescan agent folders** (the circular arrows at the top of the sidebar).

Sessions with no messages, and subagent sessions, are never listed.

## macOS says the app can't be opened

Open it once, then go to **System Settings → Privacy & Security** and click **Open Anyway**. Builds before 0.2.0 said "damaged"; for those, run:

```sh
xattr -cr /Applications/Wefty.app
```

On Windows, SmartScreen's "Windows protected your PC" needs **More info → Run anyway**.

## Continue In or Resume does nothing useful

- **"command not found":** the agent's CLI isn't on your login shell's `PATH`. Run the same command in your usual terminal to check it's installed.
- **Wefty asks where the project is:** the folder moved or was renamed. Pick its new location, and Wefty remembers it (see [If the project moved](../handoff/#if-the-project-moved)).
- **The resume button is greyed out:** Cursor sessions can't be resumed from a CLI.

## Shift+Enter sends the prompt

This was fixed in 0.2.2. Update Wefty (see [Install](../install/#updating)).

## Can't move a session to the Trash

The menu item is greyed out, with the reason under it:

- **Antigravity:** deleting a single conversation isn't supported yet.
- **Cursor:** every chat is in one database; delete it in Cursor.
- **Opencode:** "Install the opencode CLI" means Wefty couldn't find `opencode`. It looks on your `PATH` and in the usual install folders (`~/.opencode/bin`, Homebrew, `~/.local/bin`, `~/.bun/bin`, npm on Windows). "Update opencode" means the session is in the older `storage/` format.

## Reporting a bug

Open an issue on [GitHub](https://github.com/CodeStrate/Wefty/issues) with:

- your OS and Wefty version (shown in **Settings → Updates**);
- the agent (harness) involved;
- what you did, what you expected, and what happened;
- the log, if you can get it.

Wefty logs to the terminal it's started from. On macOS:

```sh
/Applications/Wefty.app/Contents/MacOS/Wefty
```

If an agent's session doesn't look right, a sample of its file with personal content removed helps a lot.
