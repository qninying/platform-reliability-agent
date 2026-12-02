# Run log: Curriculum content health scan, step 3 (request the tool)

Story: `platform.CAP.orchestration_health_watch.L3-TOOL-REQUEST`. Capability titled "Curriculum content health scan".
Accountable human: K.D.

| | |
|---|---|
| Filed | 23 Nov 2026, 1:17:31 PM CT, at Change Requests (`/admin/change-requests`), domain `platform` |
| Filed by | Q.N. (Forward Deployed Engineer) |
| Request title | "Read-only: return the latest curriculum content health snapshots (score, status, findings, run time)" |
| Form used | "A tool for my agent" (scope sheet) |
| Status on 25 Nov | submitted, 1 day old (screenshot of "Your requests", 25 Nov) |
| Status on 28 Nov | submitted, 5 days, marked red. The body still does not expand in "Your requests" after the 25 Nov queue change (screenshot, 28 Nov) |
| Status on 1 Dec | submitted, 7 days, marked red. The view-only request filed the same day now shows "approved" (A.M., 30 Nov) with its full body; the tool request still shows its title only (screenshot, 1 Dec) |
| Status on 2 Dec | approved. "Approved by A.M. on 12/1/2026, 4:34:38 PM CT" (screenshot of "Your requests", 2 Dec) |
| Decided by | A.M., 1 Dec 2026, 4:34:38 PM CT, 8 days after filing |

## 1. What the tool does, in one sentence

`read_curriculum_health_snapshots` (task key `curriculum_health_check`) returns the latest rows of the
`orchestration_health` table (score, status, findings, run time) so the agent can answer "how healthy is the
curriculum content right now, and is that answer fresh?"

## 2. Scope

- **May touch:** one table, `orchestration_health`, in production, read only.
- **Reader named on the request:** K.D.
- **Must never touch, and who approves a run:** not recoverable by the builder (see below).

**The filed text cannot be read back.** After filing, "Your requests" shows a tool request's title, domain, filer
and time only. Unlike a view-only request, it does not expand, so the builder cannot see the body they submitted.
No copy was kept outside the product. The fields above come from the builder's notes made when filing on 23 Nov.
Whether the filed body states what the tool must never touch and who approves a run can only be checked by the
decider, who sees the full record. If either is missing, criterion 1 is not met and the request needs amending.

## 3. Why the story's listed tools were not requested

The story lists `read_agent_registry`, `read_cron_run_logs` and `read_activity_log`. Those fit the original
"scheduler watchdog" brief. Step 1 showed that the code actually scores course content, and the capability was
retitled to match. The one tool that serves the retitled capability reads the health snapshots, so that is the only
tool requested.

## 4. Evidence cited

- **Step 1** (`orchestration_health_watch-L1-by-hand.md`, "Mechanical vs judgment"): the mechanical part is
  reading the last snapshot (score, status, findings, time) and comparing its time with now. That part is what the
  tool takes. The judgment part stays with a person: whether the score answers the question being asked, and whether
  a gap is a real outage.
- **Step 2** (`orchestration_health_watch-L2-in-the-app.md`): on 24 Nov the read-only page
  `/admin/orchestration-health` produced the outcome by hand (65/100, 2 findings), with six product gaps recorded.
  The biggest are no run history, no status-change view, and an error count with no date.
- **Scope sheet** (`orchestration_health_watch-L0-scope-sheet.md`): the success number is 10 of 10 answers matching
  the latest snapshot, with any scan older than 10 minutes reported as stale.

## 5. What the tool takes and what stays with a person

- **Tool:** reads the latest snapshot and reports score, status, findings and how old the scan is.
- **Person (K.D.):** decides whether the score answers the question being asked, whether a gap is a real outage, and
  whether a status change needs someone told (step 1's judgment column). Nothing is written, re-run or switched off
  by the agent.

## 6. Decision

**Approved** by A.M. on 1 Dec 2026, 4:34:38 PM CT, in the product. A.M. said on 24 Nov that he would approve and
on 25 Nov that he signs in the product; the record moved as he said it would.

- **Reason given:** none shown. The approved record carries only the approver and the time.
- **What the approval covers:** the request as filed. Because the body still cannot be read back (section 2), this run
  log cannot confirm from the record that "must never touch" and "who approves a run" were stated. The approver saw
  the full body and approved it, which is the only check available.

**Findings from the record (first tool request decided on the platform):**

1. **An approved tool request still shows its title only.** The view-only request approved on 30 Nov shows its full
   body under the title; this approved tool request shows title, domain, filer, filed time and approver, but no
   body. The builder can't see what was approved.
2. **No reason field.** Neither approved record shows a reason or note, so an approval can't carry its conditions
   (for example who approves each run).
3. **Approval is not the tool.** The record does not say whether `read_curriculum_health_snapshots` now exists or
   who builds it. Step 4 can't start until the tool exists and a named person approves every run.
