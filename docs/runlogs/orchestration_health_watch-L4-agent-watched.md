# Run log: Curriculum content health scan, step 4 (agent does it, watched)

> **DRAFT, not committed.** Do not commit until at least one run is signed off and Q.N. says go.

Story: `platform.CAP.orchestration_health_watch.L4-AGENT-WATCHED`. Capability titled "Curriculum content health scan".
Accountable human: K.D. Rung: **autonomy:R0** (agent runs the tool, a named human approves every run).

| | |
|---|---|
| Tool | `read_curriculum_health_snapshots`, on the PlatformDomainAgent page, "Run a tool" panel |
| Tool approved | A.M., 1 Dec 2026, 4:34:38 PM CT (step 3 run log, section 6) |
| Tool live since | 3 Dec 2026, 4:36 PM (first recorded run, by `verification_script:PlatformDomainAgent`) |
| Tool granted | Listed in the agent's granted tools in `.colaberry/agent-domain.json` (sync `d07dc31`) |
| Sign-off shown by the product | "Waiting for sign-off from Ali or Kes or Admin" on every run. On 22 Dec A.M. reported a fix live: each earlier run now has a "Review and sign off" button for A.M. and K.D. He said A.M. or K.D. will sign off the 21 Dec 8:40 AM run and post the run record showing who signed. |
| Evidence window (agreed by K.D., 17 Dec) | 10 runs, each signed off by a named person, matching the scope sheet's success number (10 of 10) |
| Runs signed off so far | 0 of 10 scans read (15 run records; as of 26 Dec, 9:39 AM CT, run list screenshot) |

## 0. Rulings from K.D. (17 Dec 2026)

Asked on the Tab Board change "Kes: please sign off runs of read_curriculum_health_snapshots so step 4 (R0, watched)
can be judged" (`aebe6e24`, filed 17 Dec 2026, 00:22 UTC). Answered and closed by K.D. on 17 Dec. It was marked
"Declined" only because it needs no build ("these are sign-off rulings, so there is nothing to change in code"). All
four questions were answered yes:

| # | Question | Ruling |
|---|---|---|
| 1 | Evidence window | Yes: 10 signed-off runs. K.D. signs off runs in the portal as they come in. |
| 2 | For a read-only tool, does "took effect" mean "the verdict is accepted"? | Yes. |
| 3 | Compare against step 1's structure plus step 2's by-hand reading (65/100, 2 findings, 24 Nov)? | Yes. |
| 4 | Do scan timestamps (no row ids) count as citing the rows for criterion 1? | Yes, as long as each timestamp points to exactly one scan. |

These rulings settle how criteria 1 to 3 are read (sections 2 to 4). They don't pass any criterion yet: that still
needs 10 signed-off runs.

## 1. Runs

| # | When (CT) | Run by | Outcome | Duration | Signed off by | Signed off when |
|---|---|---|---|---|---|---|
| 1 | 3 Dec 2026, 4:36 PM | Machine: `verification_script:PlatformDomainAgent` | critical, 65/100 | not shown in the run list | not yet | not yet |
| 2 | 14 Dec 2026, 8:50:24 PM (`checked_at` 2026-12-15T02:50:24.948Z) | Person: Q.N. | critical, 65/100, 2 findings | 5 ms | K.D. (compared with the 14 Dec 8:51 PM Health page screenshot) | 28 Dec 2026 |
| 3 | 17 Dec 2026, 8:26 AM (scan read: 8:25 AM, 1.6 min old) | Person: Q.N. | critical, 65/100, 2 findings | 4 ms | not yet | not yet |
| 3b | 17 Dec 2026, 8:26 AM (second record in the same minute) | Person: Q.N. | critical, 65/100 | not shown in the run list | not yet | not yet |
| 4 | 17 Dec 2026, 5:05:38 PM (`checked_at` 2026-12-17T23:05:38.085Z; scan `scanned_at` 2026-12-17T23:05:00.886Z, 0.6 min old) | Person: Q.N. | critical, 65/100, 2 findings | 2 ms | not yet | not yet |
| 4b | 17 Dec 2026, 5:05 PM (second record in the same minute, seen in the run list on 21 Dec) | Person: Q.N. | critical, 65/100 | not shown in the run list | not yet | not yet |
| 5 | 21 Dec 2026, 8:41:12 AM (`checked_at` 2026-12-21T14:41:12.835Z; scan `scanned_at` 2026-12-21T14:40:01.135Z, 1.2 min old) | Person: Q.N. | critical, 65/100, 2 findings | 2 ms | not yet | not yet |
| 5b | 21 Dec 2026, 8:40 AM (second record, seen in the run list on 22 Dec) | Person: Q.N. | critical, 65/100 | not shown in the run list | not yet | not yet |
| 6 | 22 Dec 2026, 8:18:56 AM (`checked_at` 2026-12-22T14:18:56.017Z; scan `scanned_at` 2026-12-22T14:15:01.383Z, 3.9 min old) | Person: Q.N. | critical, 65/100, 2 findings | not shown | not yet | not yet |
| 6b | 22 Dec 2026, 8:18 AM (second record in the same minute, first seen in the run list on 26 Dec) | Person: Q.N. | critical, 65/100 | not shown in the run list | not yet | not yet |
| 7 | 22 Dec 2026, 1:27 PM (seen in the run list on 24 Dec; raw answer not available) | Person: `admin@colaberry.com` (shared admin account, not Q.N.) | critical, 65/100 | not shown | not yet | not yet |
| 8 | 24 Dec 2026, 6:29:36 PM (`checked_at` 2026-12-25T00:29:36.008Z; scan `scanned_at` 2026-12-25T00:25:00.823Z, 4.6 min old; run list shows 6:28 PM) | Person: Q.N. | critical, 65/100, 2 findings | 1 ms | not yet | not yet |
| 8b | 24 Dec 2026, 6:28 PM (second record, first seen in the run list on 26 Dec) | Person: Q.N. | critical, 65/100 | not shown in the run list | not yet | not yet |
| 9 | 26 Dec 2026, 9:29:09 AM (`checked_at` 2026-12-26T15:29:09.569Z; scan `scanned_at` 2026-12-26T15:25:00.704Z, 4.1 min old) | Person: Q.N. | critical, 65/100, 2 findings | 1 ms | not yet | not yet |
| 10 | 26 Dec 2026, 9:39:17 AM (`checked_at` 2026-12-26T15:39:17.603Z; scan `scanned_at` 2026-12-26T15:35:00.789Z, 4.3 min old) | Person: Q.N. | critical, 65/100, 2 findings | 3 ms | not yet | not yet |
| 11 | 28 Dec 2026, 6:27 PM (run list) | Person: K.D. (kes@colaberry.com) | critical, 65/100 | not shown in the run list | K.D. (compared with the Health tab); run list shows "signed off by kes@colaberry.com" | 28 Dec 2026 |
| 12 | 28 Dec 2026, 9:02:06 PM (`checked_at` 2026-12-29T03:02:06.726Z; scan `scanned_at` 2026-12-29T03:00:02.592Z, 2.1 min old). Fresh run A | Person: Q.N. | critical, 65/100, 2 findings | 2 ms | not yet | not yet |

**Run 3 (17 Dec, from the page, screenshot):** on schedule (every 5 min, stale after 10), critical in all 20 scans
examined, no gaps. Findings: Integrity warning, still "found 3 issue(s)" with no detail; Build sync critical, now
**34 of 51** bound build projects with no push in 14 days and **5 never** delivered a webhook (14 Dec: 31 of 49, 3
never). The score stayed 65 while the Build sync numbers got worse, so the score alone doesn't show that change.
Exact `checked_at` not copied yet ("Show raw answer").

**Run 3b (17 Dec):** the run list shows two records at 8:26 AM, both by Q.N. The log had one. They most likely read
the same scan, and K.D.'s rule counts a run only when it maps to exactly one scan, so 3 and 3b count once at most.
Their raw answers can't be checked: the page offers "Show raw answer" for the latest run only, and earlier runs show
just time, runner, status and score (checked 17 Dec). So 3 and 3b are counted as ONE run, mapped to the 8:25 AM scan
shown on the page at the time, with no exact `checked_at`. From run 4 on, the raw answer is copied straight after each run.

**Run 4 (17 Dec, from the page, screenshot):** on schedule (every 5 min, stale after 10), critical in all 20 scans
examined, no gaps. Findings unchanged since run 3: Integrity warning, "found 3 issue(s)" with no detail; Build sync
critical, 34 of 51 bound build projects with no push in 14 days (5 never, 20 over 60 days, 5 at 30 to 60, 4 at 14 to
30), 5 never delivered a webhook (project names are on the page, not copied here). Raw answer copied 17 Dec:
`checked_at` 2026-12-17T23:05:38.085Z, latest scan 23:05:00.886Z, component scores gating 65, prompts 100, students
100, artifacts 100, curriculum 100 (so gating alone sets the 65). The 20 scans examined run 21:30 to 23:05 UTC, all
critical 65 with 2 findings, every 5 minutes with no gaps; `last_status_change` null.

**Run 4b (17 Dec):** the run list on 21 Dec shows two records at 5:05 PM, both by Q.N.; the log had one. Same
handling as 3b: both read the same scan, so 4 and 4b count once. Cause (Q.N., 21 Dec): the Run button gave no
visible response, so he clicked it a second time. Each click records a run. The page shows nothing while a run is in
progress, so a second click is easy to make and creates a duplicate record.

**Run 5 (21 Dec, from the page, screenshot + raw answer):** `status` ok, `note` null. On schedule (every 5 min,
stale after 10, `age_minutes` 1.2, `overdue` false), critical in all 20 scans examined (13:05 to 14:40 UTC, 7:05 to
8:40 AM CT), every scan within about 4 seconds of its 5 minute mark, `gaps` none, `last_status_change` null. Component
scores unchanged: gating 65, prompts 100, students 100, artifacts 100, curriculum 100. Findings (2): Integrity warning,
"found 3 issue(s)", still no detail; Build sync critical, now **35 of 52** bound build projects with no push in 14 days
(5 never, 21 over 60 days, 4 at 30 to 60, 5 at 14 to 30), 5 never delivered a webhook (names in the raw answer, not
copied here). Build sync has moved 31 of 49 (14 Dec), 34 of 51 (17 Dec), 35 of 52 (21 Dec) while the score held at 65.
Each of the 20 `scanned_at` values is distinct, so each timestamp points to exactly one scan (K.D. ruling 4). The run
list shows this run as "Dec 21 at 8:40 AM" while `checked_at` is 8:41:12 AM; the list time is likely the scan time,
not confirmed.

**Run 5b (21 Dec):** the run list on 22 Dec shows two records for 21 Dec, at 8:40 AM and 8:41 AM, both by Q.N. On
21 Dec the list showed one row at 8:40 AM, which the log took to be the scan time of run 5. With both rows now shown,
the 8:40 AM row is more likely a second record (same double-click pattern as 3b and 4b), but which row is run 5 is not
confirmed. Same handling: 5 and 5b read the same scan, so they count once.

**Run 6 (22 Dec, from the page, screenshot + raw answer):** `status` ok, `note` null. On schedule (every 5 min,
stale after 10, `age_minutes` 3.9, `overdue` false), critical in all 20 scans examined (12:40 to 14:15 UTC, 6:40 to
8:15 AM CT), each within about 4 seconds of its 5 minute mark, `gaps` none, `last_status_change` null. Each of the 20
`scanned_at` values is distinct (K.D. ruling 4). Component scores unchanged: gating 65, the other four 100. Findings
(2): Integrity warning, "found 3 issue(s)", still no detail; Build sync critical, now **36 of 52** bound build projects
with no push in 14 days (5 never, 22 over 60 days, 3 at 30 to 60, 6 at 14 to 30), 5 never delivered a webhook (names
in the raw answer, not copied here). Build sync: 31 of 49 (14 Dec), 34 of 51 (17 Dec), 35 of 52 (21 Dec), 36 of 52
(22 Dec), with the score at 65 throughout. All 9 records in the run list still show "awaiting sign-off".

**Sign-off ask (22 Dec):** A.M. replied on the Tab Board row "Kes: please sign off one curriculum health run so we can
check the record" (filed 21 Dec) asking for a screenshot, link or what was tried; Q.N. replied the same day with a
screenshot and the page link (private/emails/2026-12-22-tabboard-signoff-one-run-reply-POSTED.md). That reply said
7 records; the list then held 8 (the 21 Dec second record had not been counted).

**Run 7 (22 Dec, 1:27 PM, by `admin@colaberry.com`):** the first run by someone other than Q.N. It came about 5
hours after the Tab Board request asking K.D. to sign off one run was marked approved (22 Dec). It is a new run, not
a sign-off: it shows "awaiting sign-off" like the others, and every earlier run is still unsigned. It reads a
different scan from run 6 (about 5 hours apart), so it counts as its own run. Only the latest run shows its raw
answer, so its exact scan time is not known. Point for criterion 3: the account is a shared admin login, so a
sign-off made from it would not show a named person (section 4).

**Run 8 (24 Dec, from the page, screenshot + raw answer):** `status` ok, `note` null. On schedule (every 5 min,
stale after 10, `age_minutes` 4.6, `overdue` false), critical in all 20 scans examined (22:50 to 00:25 UTC, 4:50 to
6:25 PM CT), each within about 4 seconds of its 5 minute mark, `gaps` none, `last_status_change` null. The 20
`scanned_at` values are all distinct (K.D. ruling 4). Component scores unchanged: gating 65, the other four 100.
Findings (2): Integrity warning, "found 3 issue(s)", still no detail; Build sync critical, now **37 of 52** bound build
projects with no push in 14 days (5 never, 22 over 60 days, 5 at 30 to 60, 5 at 14 to 30), 5 never delivered a
webhook (same 5 repos as 21 Dec, names in the raw answer). Build sync: 31 of 49 (14 Dec), 34 of 51 (17 Dec), 35 of 52
(21 Dec), 36 of 52 (22 Dec), 37 of 52 (24 Dec), with the score at 65 throughout. Every record visible in the run list
still shows "awaiting sign-off".

**Runs 6b, 8b and 9 (26 Dec, from the page, screenshot + run 9 raw answer):** the run list on 26 Dec shows two
records at 22 Dec 8:18 AM and two on 24 Dec (6:28 and 6:29 PM); the logs of 22 and 24 Dec had one each. Same
handling as 3b, 4b and 5b: each pair reads one scan, so 6/6b and 8/8b each count once. Run 9: `status` ok, `note`
null. On schedule (every 5 min, stale after 10, `age_minutes` 4.1, `overdue` false), critical in all 20 scans examined
(13:50 to 15:25 UTC, 7:50 to 9:25 AM CT), each within about 3 seconds of its 5 minute mark, `gaps` none,
`last_status_change` null. The 20 `scanned_at` values are all distinct (K.D. ruling 4). Component scores unchanged:
gating 65, the other four 100. Findings (2): Integrity warning, "found 3 issue(s)", still no detail; Build sync
critical, **36 of 52** (5 never, 22 over 60 days, 4 at 30 to 60, 5 at 14 to 30), down from 37 on 24 Dec, so one
project pushed; 5 never delivered a webhook (same 5 repos, names in the raw answer). Build sync: 31 of 49 (14 Dec),
34 of 51 (17 Dec), 35 of 52 (21 Dec), 36 of 52 (22 Dec), 37 of 52 (24 Dec), 36 of 52 (26 Dec), score 65 throughout.
**Every record still shows "awaiting sign-off"**, 4 days after A.M. wrote (22 Dec) that Ali or Kes would sign off the
21 Dec 8:40 AM run. Counted runs now 9 (runs 1 to 9, one scan each).

**Run 10 (26 Dec, from the page, screenshot + raw answer):** `status` ok, `note` null. On schedule (`age_minutes`
4.3, `overdue` false), critical in all 20 scans examined (14:00 to 15:35 UTC, 8:00 to 9:35 AM CT), each within about
3 seconds of its 5 minute mark, `gaps` none, `last_status_change` null, all 20 `scanned_at` distinct. It read the
15:35:00.789Z scan, two scans after run 9's (15:25:00.704Z), so it is a separate run. One record in the run list
(9:39 AM), no double click. Component scores and findings identical to run 9 (Build sync 36 of 52, Integrity 3
issues with no detail). **This completes the 10-run evidence window (K.D. ruling 1); none of the 10 is signed off.**

**K.D.'s rulings, 28 Dec (two emails):** he cannot check the old runs on screen (the Health tab shows only the latest
scan). Run 2 was checked against the Health page screenshot taken at 8:51 PM on 14 Dec and signed. K.D. ran one himself
on 28 Dec (run 11), checked it against the Health tab and signed it; the record shows kes@colaberry.com, so a sign-off
names the person (criterion 3's open point). Runs 4, 5, 6, 8, 9 and 10 are to be checked against the scans the platform
saved (`orchestration_health` rows, looked up by A.M. from the exact `scanned_at` of each), and signed if they match.
Runs 1, 3 and 7 have no exact scan time and are dropped. Two fresh runs are to be done now, at least 10 minutes apart,
each with a Health page screenshot showing the computer's clock. Signed so far: **4 of 10** (runs 2, 11, 12 and 13; K.D. signed runs 12 and 13 on 29 Dec). No more fresh
runs unless K.D. asks.

**Run 12 (fresh run A, 28 Dec):** raw answer: on schedule (`age_minutes` 2.1), critical in all 20 scans examined
(01:25 to 03:00 UTC), `gaps` none, all `scanned_at` distinct; gating 65, the other four 100; Integrity "found 3
issue(s)"; Build sync **39 of 52** (5 never, 22 over 60 days, 4 at 30 to 60, 8 at 14 to 30), same 5 never-delivered
repos. **Health page record:** full-screen screenshot with the Mac clock at **Mon Dec 28 9:03:16 PM**
(`private/screenshots/2026-12-28-2103-health-page-fresh-run-A.png`): "Automated scan: 65/100, 3m ago" (the 9:00 PM scan),
Findings 2 (1 critical, 1 warning), Integrity 3 issues, Build sync "39 of 52 ... (5 never, 22 over 60 days, 4 30 to
60 days, 8 14 to 30 days)". Every figure matches the run. The run list shows two records at 9:02 PM (a double
click); the second is an unused extra.

**Run B (abandoned, 28 Dec):** two records at 9:12 PM (scan 9:10 PM, again a double click). Not used: the Health page
screenshots did not show the clock, and the run was 2 seconds short of 10 minutes after run A.

**Run 13 (fresh run C, 28 Dec):** `checked_at` 2026-12-29T03:15:04.086Z (**9:15:04 PM CT**), 12 min 57 s after run A;
latest scan `scanned_at` 2026-12-29T03:15:00.772Z (9:15:00 PM). Raw answer: critical, `health_score` 65, 2 findings,
`gaps` none; Build sync **39 of 52** (5 never, 22 over 60 days, 4 at 30 to 60, 8 at 14 to 30). **Health page record:**
full-screen screenshot with the Mac clock at **Mon Dec 28 9:15:55 PM**
(`private/screenshots/2026-12-28-2115-health-page-fresh-run-C.png`): "Automated scan: 65/100, Just now", Findings 2
(1 critical, 1 warning), Integrity 3 issues, Build sync "39 of 52 ... (5 never, 22 over 60 days, 4 30 to 60 days, 8 14
to 30 days)". Every figure matches the run.
The run list also shows a second record at 9:15 PM ("0 min ago" on K.D.'s page), most likely a double click. It was
not in the list sent to K.D. and is an unused extra, unsigned. K.D.'s page shows every time one hour later than
Central (run A = 10:02 PM, run C = 10:15 PM there).

**Run 2 raw answer (copied from "Show raw answer", 16 Dec):**

- `status`: ok (the tool call succeeded). `note`: null.
- **Latest snapshot:** status `critical`, `health_score` 65, `findings_total` 2,
  `scanned_at` 2026-12-15T02:50:00.641Z (14 Dec, 8:50:00 PM CT).
- **Component scores:** gating 65, prompts 100, students 100, artifacts 100, curriculum 100. The whole drop from 100
  is in gating.
- **Findings (2):**
  - warning, Integrity, count 3: "Integrity check found 3 issue(s)." The answer does not say what the 3 issues are.
  - critical, Build sync, count 31: "31 of 49 bound build projects have not reported a push in 14 days (3 never,
    20 over 60 days, 4 30 to 60 days, 4 14 to 30 days). 3 have never delivered a single webhook while bound to a
    project with a published plan, which means their setup has never worked", followed by the three repos by name.
- **Freshness:** `age_minutes` 0.4, `schedule_minutes` 5, `stale_after_minutes` 10, `overdue` false.
- **History:** `scans_examined` 20, from 2026-12-15T01:15:00.747Z to 02:50:00.641Z (7:15 PM to 8:50 PM CT, 95
  minutes). All 20 are critical, 65, 2 findings. `gaps`: none. Every scan landed within about 3 seconds of its
  5 minute mark.
- **Last status change:** null. "The status was critical in all 20 scans examined; it last changed before the oldest
  of them."
- **Judgment line:** "These are facts from the scan. Whether a score matters, whether a gap is an outage or a paused
  agent, and whether anyone should be told is a person's call."

## 2. Criterion 1: every answer cites its snapshot rows and their scan time; no answer for a window with no snapshot

- **Cites the scan time:** yes. The latest snapshot and each of the 20 recent rows carry their own `scanned_at`
  (the story's `scan_timestamp`).
- **Cites the rows it was built from:** partly. Each row is identified by its `scanned_at` timestamp, with status,
  score and findings count. No row ids are returned. Since scans run on a fixed 5 minute schedule, the timestamp
  identifies one snapshot in practice, but it is not a database key.
- **No answer for a window with no snapshot:** not tested. Every run so far found snapshots. The answer has a `note`
  field (null here) that looks like where an empty window would be explained, but that is a guess until it is seen.
- **Staleness rule from the scope sheet** ("a scan older than 10 minutes is reported as stale"): the tool reports
  `stale_after_minutes` 10 and an `overdue` flag, which matches. Only the not-stale case has been seen (age 0.4
  minutes).

Status: **not yet passed.** Timestamps count as citing the rows (K.D. ruling 4, section 0), provided each one points
to exactly one scan; check this on every run in the window (no two rows with the same `scanned_at`). Still open: how
the empty-window case is shown (it cannot be triggered from the builder's side without stopping the scan, which is
not the builder's to do).

## 3. Criterion 2: same outcome as the step 1 run log, on the same inputs

Step 1 was done from the source code, because the portal showed No Access (step 1, "Exceptions hit"). It produced no
score, status or scan time to compare with. A like-for-like comparison on the same inputs is not possible.

What can be compared:

| Step 1 said the record holds | The tool returns | Match? |
|---|---|---|
| A snapshot in `orchestration_health`: score 0 to 100 | `health_score` 65 | Yes |
| Status healthy / degraded / critical | `critical` | Yes |
| Component scores for curriculum, prompts, artifacts, students and gating | Exactly those five: gating 65, the other four 100 | Yes |
| Findings in six categories (Curriculum, Prompts, Skills, Backfill, Pipeline, Integrity) | Integrity (warning), Build sync (critical) | **Partly.** "Build sync" is not one of the six categories step 1 found on 13 Nov. Either it was added later or step 1 missed it; checking the platform source would settle it. |
| Runs every 5 minutes (`*/5 * * * *`) | `schedule_minutes` 5; 20 scans 5 minutes apart, no gaps | Yes, and now seen running, which step 1 could not do |
| Writes a `status_change` event on a status change | `last_status_change` null: no change in the 20 scans | Not testable in this window |
| Judgment stays with a person (step 1, "Mechanical vs judgment") | The `judgment` field states the same split | Yes |

**Step 1's mechanical column, done by the tool:**

| Mechanical (step 1) | Done by the tool? |
|---|---|
| Read the last snapshot: score, status, findings, time | Yes (`latest`) |
| Compare the last run time with now (within 5 minutes?) | Yes (`freshness`, age 0.4 minutes) |
| List status changes from the event log | Partly. It reports whether status changed within the 20 scans examined, not from the event log |

**Nearest outcome reference:** step 2 read the page by hand on 24 Nov and got 65/100 with 2 findings. Run 2 on
14 Dec shows the same score and finding count.

**Exceptions from step 1, and how they were handled:**

- *No portal access:* no longer applies. The tool reads the snapshots directly.
- *The name says orchestration, the data is curriculum content:* the tool's description says "Is the curriculum content
  healthy", so the retitle carried through.

Status: **reading agreed (K.D. ruling 3, section 0).** The comparison is step 1's structure (score, status, the same
five component scores, findings, schedule) and judgment split, plus step 2's by-hand outcome (65/100, 2 findings,
24 Nov). Run 2 matches on that basis. Each run in the evidence window is checked the same way. The "Build sync"
category question above stays open.

## 4. Criterion 3: every run approved by a named human before it took effect, with the record showing who

- Both runs show "Waiting for sign-off from Ali or Kes or Admin". Neither is signed off.
- **The tool shows its answer before sign-off.** It is read-only, so nothing changes in production either way.
  Agreed reading (K.D. ruling 2, section 0): "took effect" means the verdict is accepted, so a run counts once it is
  signed off.
- **"Admin" is a role, not a named person.** The raw answer has no sign-off field, so who signed off has to come from
  the run record on the page. Check that it shows a person's name once a run is signed off.

Status: **not passed.** Waits on sign-offs.

## 5. What stays with a person

Unchanged from step 3: whether the score answers the question being asked, whether a gap is an outage or a paused
agent, and whether anyone should be told. The tool writes nothing, re-runs nothing and switches nothing off.

## 6. Findings from this step

1. **Sign-off after the fact.** The answer is visible before anyone signs it off. That is harmless for a read-only tool,
   but the same pattern would not be safe for a tool that changes anything.
2. **Status critical for the whole 95 minute window examined, and the score has been 65 since at least 24 Nov.**
   All of the drop is in gating. Whether that matters is K.D.'s call (section 5). This log records it and does not
   judge it.
3. **The Integrity finding gives a count without details** ("found 3 issue(s)"). A person can't act on it from this
   answer alone.
4. **History stops at 20 scans (95 minutes).** "When did it last change" can only be answered as "before 7:15 PM", not
   with a date. Step 2 noted the same gap on the page (no status-change view).
5. **The Tab Board request for a build date** (filed 2 Dec) was marked approved with no date, message or build event,
   although the tool had been running since 3 Dec. The row did not show that the work had shipped.
