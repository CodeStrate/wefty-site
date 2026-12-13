---
title: "Memories"
description: "The notes your agents keep between sessions, and editing them."
---

"Memories" covers every file an agent reads to remember things: instruction files like `CLAUDE.md` and `AGENTS.md`, rules, and the memory notes agents write themselves.

![A project's CLAUDE.md open in the library, with the session that read it](../../../assets/shots/memory.png)

## Where memories come from

| Agent | Applies to every project | Applies to one project |
|---|---|---|
| Claude Code | `~/.claude/CLAUDE.md` | `CLAUDE.md`, `CLAUDE.local.md`, `.claude/CLAUDE.md` and `.claude/rules/*.md` in the project; memory notes in `~/.claude/projects/<project>/memory/*.md` |
| Codex | `~/.codex/AGENTS.md` | `AGENTS.md` in the project; memories Codex generates in `~/.codex/memories_<n>.sqlite` |
| Opencode | `~/.config/opencode/AGENTS.md` | `AGENTS.md` in the project |
| Cursor | | `.cursorrules`, `.cursor/rules/*` and `AGENTS.md` in the project |
| Antigravity | | Not read yet |

Some details:

- **Project files** are looked for in each folder your sessions ran in. Files in your home folder count as global.
- **`AGENTS.md`** only appears once Codex, Opencode or Cursor is added. A file several agents use is grey (**Shared**) instead of one agent's colour.
- **Claude Code's `MEMORY.md`** is shown as **Memory Index**. A line in it like `- [Title](file.md) — what it's for` becomes that memory's description.
- **Codex's generated memories** are read-only: they live in a database, not a file. Each shows the memory with the thread summary under it. Wefty reads the 500 newest.
- **Files over 512 KB** are skipped.

Each memory gets a badge for its kind: **Instructions**, **Memory**, **Rules** or **Generated memory**.

**Title and description.** A memory's title is the `name` in its front matter, or its first `#` heading, or the file name. Its description comes from the front matter's `description`, the memory index, or the file's first line of text.

## Reading a memory

The panel shows:

- **Properties:** the project; **Applies to** (all projects, or this project); the location, its last update and its size. Any other front matter fields appear as extra rows, instead of raw YAML.
- **Links To** and **Linked From:** other memory files this one links to, and those that link to it. Wefty follows three kinds of link to `.md`, `.mdc` and `.markdown` files:
  - Markdown links, `[text](file.md)`;
  - `@path` imports, as in `CLAUDE.md`;
  - `[[wiki]]` links.
- **Used in Sessions:** sessions that read or wrote the file. It starts closed when there are more than five.
- **Contents:** the file rendered as Markdown.

## Editing

1. Click the **pencil** (Edit) at the top of the panel.
2. Change the text. The title shows **(edited)** until you save.
3. Press <kbd>⌘S</kbd> (<kbd>Ctrl+S</kbd>), or click **Save**. The eye button goes back to the preview.

Saving writes straight to the agent's own file. As the editor says, agents read it the next time they start.

The **⋯** menu has **Reveal in Finder**, **Copy Path** and **Move to Trash…**. Codex's generated memories can't be edited, revealed, copied by path or trashed.
