# Run log: Scheduler and agent liveness watch, step 3 (request the tool)

Story: `platform.CAP.scheduler_liveness_watch.L3-TOOL-REQUEST`. Accountable human: K.D.

| | |
|---|---|
| Request | Tab Board change, filed 8 Dec 2026, 1:30 PM CT: "Ali: add a read-only tool, read_timer_registry_entry: one timer's registry entry and schedule override (Ellis task 1)" |
| Filed by | Q.N. (Forward Deployed Engineer) |
| Decision | **Approved by Kesetebirhan Delele, 8 Dec 2026** |
| Built | Build handed over 16 Dec; the row was closed the same day. The tool runs from the PlatformDomainAgent page |
| Addendum | Reply on the row, 20 Dec 2026, 2:36 PM CT, adding the approver of a run, the never-touch list, and the step 1 and step 2 evidence |

## Order of events, stated plainly

The tool was requested and approved on 8 Dec, before this capability had its own steps (they arrived on 18 Dec).
So the decision was made on the evidence of 8 Dec, not on the step 1 and step 2 run logs, which were written on
20 Dec. The 20 Dec reply adds what this story asks a request to state. It changes nothing about the tool and asks
for no new decision.

## 1. The tool, its scope, what it must never touch, who approves a run

- **Tool:** `read_timer_registry_entry`. One call reads one timer's registry entry and its schedule override, and
  returns the timer name, agent name, registry schedule, override schedule (or "none"), enabled flag, trigger_type,
  and the ids of the rows read.
- **Scope:** production, read only, on demand, one timer per call. Two tables: `ai_agents` (the timer's row) and
  `cron_schedule_configs` (its override row, if any).
- **Must never touch** (20 Dec reply): any write to any table; any table other than those two; enable, disable, run
  now or edit on any agent; activity logs or run history (task 2's question); sending any alert or message.
- **Who approves a run** (20 Dec reply): K.D. or A.M. signs off each run on the PlatformDomainAgent page.

**What the tool takes, and what stays with a person:** the tool takes reading each timer's registry row and
override, the mechanical part found in step 1. A person keeps deciding what the answers mean, and who is told.

## 2. The evidence cited

- **Step 1** ([scheduler_liveness_watch-L1-by-hand.md](scheduler_liveness_watch-L1-by-hand.md)): reading each
  timer's registry row and schedule is mechanical. Whether the schedule shown is the one that actually fires cannot
  be seen on the page; it needs the override row, which only this tool reads.
- **Step 2** ([scheduler_liveness_watch-L2-in-the-app.md](scheduler_liveness_watch-L2-in-the-app.md)): the product
  cannot complete the capability today (the recorded page is a 404, no alert becomes a ticket, no report exists).
  So the agent reads and answers K.D., and tells no one else.

## 3. The decision

**Approved by Kesetebirhan Delele on 8 Dec 2026.** His email that day reads: "I've approved Tool 1 on the Tab Board."
On the row, the Decision stage is complete and the build was handed over on 16 Dec.

Two things on the record, noted without action:
- The row's timeline does not itself name who decided. Only the stage and K.D.'s email show it.
- On 17 Dec, after the row had closed, a message on the row from A.M.'s account asked the builder to say what is
  needed and attach evidence "before I can decide". The request was already decided and built, so it reads as an
  automatic prompt. The 20 Dec reply covers what it asked for.
