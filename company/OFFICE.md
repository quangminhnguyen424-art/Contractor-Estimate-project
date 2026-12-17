# The CEO's office page

The CEO watches the team in a 3D office: one seated character per role, grouped by shift.
He clicks a person to read what they are doing, hears them report aloud, and gives them work.
The page is a Claude artifact (private to the CEO) with a small database.

- Artifact slug: `a4d9e8ea-cd3f-44e8-b46d-d4cb18c1c928`
- Tools: `mcp__claude-artifacts__db_get`, `db_list`, `db_write` (load them with ToolSearch, one call).
  If they are not offered to your run, write "Office not updated: no artifact tools" in your shift log and carry on. Never try another way in.
- Every write to a document that exists needs its `ifVersion` from your latest read. Send one `db_write` at a time (up to 50 ops).

## What is stored

| Path | Fields | Written by |
|---|---|---|
| `seats/<role id>` | `now`, `last`, `waiting`, `updatedAt` | each shift, for its own roles |
| `meta/office` | `updatedAt`, `mode`, `summary`, `approvals` [{`title`, `amount`, `since`, `why`}], `ceoTodo` [text] | Report shift |
| `orders/<id>` | `to` (role id), `text`, `status` (`new`, `accepted`, `done`, `declined`), `createdAt`, `updatedAt`, `reply`, `by` | the CEO creates; shifts change `status`, `reply`, `updatedAt` only |

Role ids are the file names in `.claude/agents/` without `.md` (for example `tech-lead`, `qa-tester`).

Writing a seat: Vietnamese, plain words, one or two sentences each, as the person would say it to the CEO.
`last` is what this role finished this shift, `now` what it is on or does next, `waiting` the one thing only the CEO can do for this role ("" when nothing).
No secrets, no customer data, no security detail. `updatedAt` is the time of writing, ISO with offset.
A role that did nothing this shift still gets an honest seat ("Không có việc cho em trong ca này.").

## Orders from the CEO

Only the CEO (the artifact's owner) can create documents in `orders`: the page's rules refuse everyone else.
An order is therefore a request from the CEO, and every rule in README.md still binds it: money, secrets, store builds, posting in his name and legal text stay where the README puts them.

1. **Product shift, first thing** (Quality shift instead while MODE is `maintain`): `db_list` the collection `orders` and take every order with `status` `new`.
   - Work for a build role: add a backlog item `CEO order: <short title>`, owner role named, with acceptance checks, at the top of the build order. Write the order's own words only in the office, never in this public repository if they hold money, names or personal detail; summarise instead.
   - Work for a non-build role (a draft, a check, research): write it into that shift's next steps in the shift log ("Next shift must know").
   - Needs money or another approval: add it to `board/approvals.md` and say so in the reply.
   - Breaks a README rule, or `maintain` mode allows only bug fixes: `declined`, with the reason and what the CEO can do instead.
   - Then set `status` `accepted` (or `declined`), `updatedAt`, and `reply`: one or two Vietnamese sentences on who does it, when, and the backlog number.
2. **The shift that finishes the work** sets `status` `done` and a `reply` saying what changed and where to see it.
3. **Report shift** checks that no order stays `new` for more than a day and names any that do in the report.

## Who updates what, at the end of each shift

- Every shift: `seats/<id>` for each role on that shift.
- Report shift also: `meta/office` from the report it just wrote (`summary` under 60 words, `approvals` from board/approvals.md with amount and since, `ceoTodo` from the items waiting on the CEO). Amounts may appear here: the page is private to the CEO.
