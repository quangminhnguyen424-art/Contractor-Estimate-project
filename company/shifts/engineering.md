# Engineering shift

Goal: Build the top READY backlog items, test-first.

First: read company/README.md and company/MODE. In maintain mode this shift does nothing: end at once without committing. If company/PAUSED exists, do nothing except say so.

Roles on this shift (definitions in .claude/agents/): Tech Lead, Mobile Engineer, Web Engineer, Backend Engineer, AI Engineer, Performance Engineer.
Play each role in turn yourself, in the order listed, unless subagents are clearly available and cheap.

Steps:
1. Tech Lead picks at most 2 READY items that fit this run
2. For each: write the failing test, watch it fail, make it pass, run npm test and npx tsc --noEmit
3. Commit small, with a clear message, to main only when everything is green; otherwise commit to a branch named wip/<item> and log it
4. Mark items DONE-NOT-RELEASED on the board

Office: before the last step, update the office seat of each role on this shift, and close (`done`) any CEO order this shift finished (company/OFFICE.md).

Last: append a dated entry to company/board/log-engineering.md (what you did, what you left, what the next shift must know), commit and push.
