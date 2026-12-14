---
title: "Reading a session"
description: "The transcript view: what an agent did, what it asked you, and what you answered."
---

Click a session anywhere (a timeline bar, a graph node, a list row) to open it in the panel on the right.

:::note
Cursor sessions show less: no day dividers, decision cards or tool output. See [Cursor support is limited](../first-run/#cursor-support-is-limited).
:::

![A Claude Code session open beside the list](../../../assets/shots/session.png)

## At the top

- **Badges:** the agent, the git branch, and the model, when the agent recorded them.
- **Project** and **Folder**. Hover the folder for its full path.
- **Started**, **Last active** (hover for the exact time) and **Messages**. Messages counts your prompts and the agent's replies, not tool calls.
- **Memories:** memory and context files this session read or wrote. Click one to open it.
- **Files Touched:** closed by default. Paths are relative to the project. Up to 40 files are listed.

The buttons at the top right:

- **Resume in terminal**: greyed out for Cursor, which has no CLI to resume.
- **Copy handoff**.
- **More actions (⋯)**: see [Handoff and continue](../handoff/).
- **Close**.

## Show only

![The Show only menu](../../../assets/shots/show-only-menu.png)

The menu beside the search box picks what the conversation shows:

| Choice | Shows |
|---|---|
| **Everything** | Prompts, replies, tool calls and questions |
| **Conversation** | Your prompts and the agent's replies, without tools |
| **Your prompts** | Your prompts, and the questions the agent asked you with your answers |
| **Agent responses** | The agent's replies |
| **Decisions** | Only the questions the agent asked you |
| **Tool uses** | Tool calls. Questions are tool calls too, so they appear here as well |

When you pick anything other than **Everything**, a line under the search box says how many entries are shown, or why there are none. For example, Decisions shows "The agent didn't ask you to decide anything here."

The **⇅** button flips between oldest first (the default) and newest first.

## Search

Type in **Search conversation** to keep only the entries containing that text. It matches message text and tool names, and it combines with **Show only**: pick **Tool uses** and type `npm` to find every npm command.

Search here is plain text, not words: `test fail` only matches that exact phrase.

## Day dividers

Each day the session ran on gets a divider, like "Friday 11 December". Dates outside this year include the year. A session you came back to over several days shows where each day starts. Dividers follow the order you picked, so with newest first the latest day is on top.

## Decisions

When an agent stops to ask you something with a list of options, Wefty shows it as a card instead of a tool call.

![Decision cards: an option picked, several options picked, and an answer typed in your own words, across two days](../../../assets/shots/decisions.png)

- **Header and question:** the short header the agent gave the question (or "Question"), then the question in full.
- **Options:** each option the agent offered, with its description. Circles mean pick one; squares mean pick any.
- **Your answer:**
  - **Picked an option:** it's ticked, with nothing more to say.
  - **Typed your own answer:** the card says "You answered in your own words:" and shows what you wrote.
  - **Dismissed:** the card says "You dismissed this question."
  - **Never answered:** if the session ended while the question was open, it says "Not answered: the session stopped here."

![A question that was dismissed, followed by the prompt sent instead](../../../assets/shots/decision-dismissed.png)

Where the questions come from:

| Agent | Tool | How your answer is found |
|---|---|---|
| Claude Code | `AskUserQuestion` | Recorded with the tool's result |
| Codex | `request_user_input_async` | Codex doesn't wait for an answer and keeps working. Your later prompt that quotes the question (`> question`) answers it. The prompt is still shown, without the quoted question |
| Opencode | `question` | Recorded with the tool's result |
| Antigravity | `ask_question` | The tool's output, one line per question (`A1: …`) |
| Cursor | None | |

A question counts as dismissed when its tool call failed without an answer. An answer counts as picked when it matches an option's label, ignoring case. For several choices, the labels are separated by commas. Anything else counts as typed in your own words.

## Tool calls

Tool calls in a row are folded into one line, such as **Used 6 tools · Write, Edit, Bash**. The line names up to four tools and ends in **· 1 failed** in red when any failed. Click it to list the calls. Each call shows the tool and what it was given: a path relative to the project, a `$ command`, a search pattern, a URL.

Click a call to open it. If the description was cut short on its line, the full one is shown, followed by the tool's output. A failed call is marked **Failed**, with its output in red. A call that never returned says "No result recorded."

![The tool calls of a session, with a failed test run opened at its end](../../../assets/shots/tool-uses.png)

**Long output keeps its end.** Wefty keeps about 4,000 characters of each tool's output: the first third and the last two thirds, with a line like `… 12,345 characters omitted …` between them. Errors usually come last, so a failing test run keeps its summary. Handoffs use the same output.

Which failures are marked:

- **Claude Code:** the tool reported an error.
- **Opencode:** the tool errored. With Opencode 2.x, a command that exited with a non-zero code is marked too, since Opencode reports it as completed.
- **Antigravity:** a command reported `exited with code` something other than 0.
- **Codex:** Wefty doesn't mark Codex tool calls as failed; open the call to read its output.

## Other details

- **Copy a message:** hover over a prompt or reply and click the copy button at its top right.
- **Slash commands and Claude Code's compaction summaries** appear as small grey centred lines, not as your prompts.
- **The model's private reasoning isn't shown.**
- **Long sessions:** the first 80 entries load; **Show more** at the bottom loads more. Wefty reads up to 3,000 entries of a session; for longer ones a note at the end says only the first part is shown.
- **Long messages:** a single message is cut short after 12,000 characters.
