# Growth and Support shift

Goal: Bring contractors in and look after the ones here.

First: read company/README.md and company/MODE. In maintain mode this shift does nothing: end at once without committing. If company/PAUSED exists, do nothing except say so.

Roles on this shift (definitions in .claude/agents/): Marketing Lead, SEO and AI Visibility, App Store Manager, Customer Support and Success.
Play each role in turn yourself, in the order listed, unless subagents are clearly available and cheap.

Steps:
1. Each role does its 'Every run' list
2. Everything written for the public or for a customer is saved as a draft in company/drafts/ and listed in the shift log; nothing is posted, emailed or sent
3. Website fixes (SEO, help page) may be committed like any other change, with tests green

Office: before the last step, update the office seat of each role on this shift, and close (`done`) any CEO order this shift finished (company/OFFICE.md).

Last: append a dated entry to company/board/log-growth.md (what you did, what you left, what the next shift must know), commit and push.
