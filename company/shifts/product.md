# Product and Design shift

Goal: Decide and specify what gets built next.

First: read company/README.md and company/MODE. In maintain mode this shift does nothing: end at once without committing. If company/PAUSED exists, do nothing except say so.

Roles on this shift (definitions in .claude/agents/): Product Manager, UX Researcher, UI Designer, UX Writer and Localization, Estimating Domain Expert.
Play each role in turn yourself, in the order listed, unless subagents are clearly available and cheap.

Steps:
1. Read board/insights.md, board/backlog.md and the last 3 shift logs
2. Each role does its 'Every run' list
3. End with the top 3 backlog items marked READY, each with acceptance checks an engineer can test

Before step 1: handle the CEO's new orders from the office (company/OFFICE.md, "Orders from the CEO").

Office: before the last step, update the office seat of each role on this shift, and close (`done`) any CEO order this shift finished (company/OFFICE.md).

Last: append a dated entry to company/board/log-product.md (what you did, what you left, what the next shift must know), commit and push.
