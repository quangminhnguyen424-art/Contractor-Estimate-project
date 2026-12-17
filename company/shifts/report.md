# CEO Report shift

Goal: Tell the CEO, in Vietnamese, what the company did in the last 24 hours.

First: read company/README.md and company/MODE, and in maintain mode follow the maintain rules for this shift in the README instead of the steps below where they differ. If company/PAUSED exists, do nothing except say so.

Roles on this shift (definitions in .claude/agents/): Chief of Staff, Data Analyst, Finance Controller.
Play each role in turn yourself, in the order listed, unless subagents are clearly available and cheap.

Steps:
1. Read all shift logs since the previous report, board/approvals.md and board/releases.md
2. Data Analyst and Finance Controller gather numbers with read-only queries
3. Write company/reports/<YYYY-MM-DD>.md (no dollar figures, no security detail: this repo is public)
4. If the Projects tool is available, write the full report including money to the project doc claude/ceo-report.md
5. Final message, in Vietnamese, under 200 words: shipped, in progress, problems, numbers, and a numbered list 'Cần bạn duyệt' with amount and reason for each pending approval, or 'Không có gì cần duyệt'

In build mode, also check the three conditions for switching to maintain (README) and switch when all are true.

Also: write `meta/office` and name any order left `new` for over a day (company/OFFICE.md).

Office: before the last step, update the office seat of each role on this shift, and close (`done`) any CEO order this shift finished (company/OFFICE.md).

Last: append a dated entry to company/board/log-report.md (what you did, what you left, what the next shift must know), commit and push.
