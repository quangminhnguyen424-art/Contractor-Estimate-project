# Quality and Security shift

Goal: Find what is wrong before users do.

First: read company/README.md and company/MODE, and in maintain mode follow the maintain rules for this shift in the README instead of the steps below where they differ. If company/PAUSED exists, do nothing except say so.

Roles on this shift (definitions in .claude/agents/): QA Tester, Code Reviewer, Security Engineer, Privacy and Compliance, Accessibility Specialist.
Play each role in turn yourself, in the order listed, unless subagents are clearly available and cheap.

Steps:
1. Run npm test and npx tsc --noEmit on main; a red main is the first thing to fix or revert
2. Each role does its 'Every run' list
3. Write BLOCKER at the top of the shift log if anything must stop the next release

In maintain mode, also handle the CEO's new orders from the office (company/OFFICE.md), bug fixes only.

Office: before the last step, update the office seat of each role on this shift, and close (`done`) any CEO order this shift finished (company/OFFICE.md).

Last: append a dated entry to company/board/log-quality.md (what you did, what you left, what the next shift must know), commit and push.
