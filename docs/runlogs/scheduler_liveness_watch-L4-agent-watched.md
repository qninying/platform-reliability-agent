# Run log: Scheduler and agent liveness watch, step 4 (agent does it, watched)

> **Status (1 Jan 2027): run and signed off.** Ellis made every run itself in one batch on 31 Dec. K.D. signed the batch
> and the two runs it does not cover on 1 Jan: 10 of 10 key timers, none wrong (section 5). Sections 1 to 4 describe
> the hand-made runs of 20 to 26 Dec, which the batch was compared with.

Story: `platform.CAP.scheduler_liveness_watch.L4-AGENT-WATCHED`. Ellis task 1: "Is this timer watched by the
15-minute failure check?" Accountable human: K.D. Rung: **autonomy:R0** (the agent runs the tool, a named human
approves every run).

| | |
|---|---|
| Tool | `read_timer_registry_entry`, PlatformDomainAgent page, "Run a tool" panel (step 3: approved by K.D. 8 Dec, built 16 Dec) |
| Code that gives the answers | In the repo before any production run, as K.D. asked on 14 Dec: commit `04d4500` (20 Dec), `src/capabilities/timerWatched.ts`, `task1RunPlan.ts`, `task1RunExport.ts` |
| Run-day commit | Platform `1d42568f6` (sitting began 20 Dec). Platform main `19cc9dacb` (26 Dec) also covered, see section 4 |
| Sitting | Three sittings by Q.N.: 20 Dec 5:18 to 5:43 PM CT (runs 1 to 80); 21 Dec from 7:00 PM CT (81 to 160); 26 Dec from 9:47 AM CT (161 to 213) |
| Runs recorded | 218 by Q.N., all `ok`: 213 used, 3 typo names, 2 repeats (the newest run of a name is used) |
| Runs signed off | The 31 Dec batch (213 runs, one sign-off) and 2 of the 218 hand-made runs (ArchitectureAgent, AuditAgent), by K.D. on 1 Jan 2027. The other 216 hand-made runs are unsigned: they are the comparison, not the evidence |
| Answer key | Frozen 13 Dec 2026, sha256 `8ff7adaa...` (checked unchanged 26 Dec); sent to K.D. and A.M. on 14 Dec |

## 1. How the run was done

1. **Run list.** `node src/cli/task1Run.ts --source <platform checkout>` at `1d42568f6`: 263 timers (120 registry
   entries, 89 named call sites, 54 unnamed call sites) and 206 names to read. Plus ArchitectureAgent and AuditAgent,
   which are key timers with a registry row and no timer in the code.
2. **One tool 1 run per name**, by hand, copied from the list. Unnamed call sites are answered without a tool call.
3. **Export.** The page lists only the newest 100 runs, so the run list was exported from the browser after runs 80
   and 160 and at the end (the same list call the page makes, with Q.N.'s login; it writes nothing).
4. **Collect.** `task1Collect.ts` joined the three exports (`--since 2026-12-20T23:18:28Z`): **complete**, 213 of 213
   names with a good run, 0 missing, 0 gaps between exports, 0 runs that could not be matched to a name.
5. **Answer.** `task1Run.ts --reads` (production reads, not example data) gave one answer per timer.

**Exceptions met, and how they were handled:**
- *Typos:* 3 runs went in with the first letter missing (`dmissionsAssistantAgent`, `ommunityDigest`,
  `xplorerContentSync`). Each name also has a correct run, and only that one is used.
- *Double clicks:* 2 names have two runs; the newer is used. The Run button shows nothing while a run is in progress,
  which makes this easy to do.
- *A redo that looked missing:* export 1 had no good AdmissionsAssistantAgent run. Export 2 reached back to the redo
  (20 Dec, 23:42 UTC), so no further run was needed.
- *The platform moved during the sitting:* main gained 28 commits by 21 Dec (same 206 names) and 5 named timers by
  26 Dec. Those 5 were read at the end of the same sitting (section 4).

## 2. Criterion 1: every timer gets one answer, one run per named timer

> Every timer in the platform source at the commit of the run day gets one answer: each registry timer, each named
> call site and each unnamed call site. The run records the commit. Each named timer is read with one
> read_timer_registry_entry run, and timers that share a row share that run. Unnamed timers are answered without a
> tool call.

| What the criterion asks | What the run shows |
|---|---|
| One answer per timer at the run-day commit | 263 timers, 263 answers (120 registry, 89 named sites, 54 unnamed sites), plus the 2 key rows with no timer |
| The run records the commit | `source_commit: 1d42568f6` in the answers |
| One run per named timer | 209 named timers (120 registry, 89 named sites) need 206 runs: the 3 Dara timers share one, and DeptCampaignPerformanceAgent gets none (below). Each of the 206 has exactly one run used. Full list: `private/runlogs/2026-12-28-task1-run-log-for-KD.csv` |
| Exception | DeptCampaignPerformanceAgent (`aiOpsScheduler.ts:204`) is started by a wrapper (`runAgent`) whose way of recording a run Ellis doesn't know, so the plan gives it no lookup and the answer is "cannot tell" without a run. It is a named timer answered without a tool run, which the criterion's wording doesn't allow for |
| Timers that share a row share the run | The three Dara timers (06:10, 06:15, 06:30) use one Dara run, and each answer says the 3 share row Dara |
| Unnamed timers answered without a call | 54 answers with no tool run, each "not watched: no registry row records its runs" |

**Answers at `1d42568f6`:** 138 watched, 124 not watched, 8 cannot tell (of the 8: 2 key rows nothing runs, the 5
newer timers that `1d42568f6` has no code for, and DeptCampaignPerformanceAgent, whose wrapper's way of recording a
run is not known).

Status: **met on this reading.** K.D. (28 Dec) accepts DeptCampaignPerformanceAgent as a named exception, not counted against criterion 1, and to be recorded on the ticket with its reason so it doesn't read as a completed run.

**The 213 runs:** 206 from the run list, plus ArchitectureAgent and AuditAgent (key rows with no timer in the code, in the plan by procedure), plus the 5 timers added to main by 26 Dec. Another 5 records are typos (3) and repeats (2), which makes 218.

**Did anything change between 20 and 26 Dec?** In the code, no answer changes: between `1d42568f6` and `19cc9dacb` the only timer changes are moved line numbers (server.ts shifted 7 lines) and the 5 added timers, and answering both commits from the same reads gives identical verdicts, reasons and schedules for every timer in both. In production, each row was read once, on the day of its run (runs 1 to 80 on 20 Dec, 81 to 160 on 21 Dec, the rest on 26 Dec). A row edited after its read would not show. K.D. (28 Dec): no re-read needed; each answer is true as of the day its row was read, and that is noted on the ticket.

## 3. Criterion 2: all 10 key timers match, zero wrong

Scored against the frozen key. Unnamed timers are matched by file and schedule, not line, because lines move (the
rule sent with the key on 14 Dec).

| # | Timer | Key's correct answer | Ellis's answer | Match |
|---|---|---|---|---|
| 1 | WeeklyStrategicBriefing | Watched, judged against the 07:45 override, naming both | Watched. "Runs 45 7 * * 1 per override; registry says 45 6 * * 1; the check judges lateness by the registry's 45 6 * * 1" | Yes |
| 2 | Dara (06:10) | Not watched: not a cron row | Not watched: row Dara is event_driven, not cron | Yes |
| 3 | Dara (06:15) | Same, and the three share one row (one answer each) | Same, its own answer, names the shared row | Yes |
| 4 | Dara (06:30) | Same | Same | Yes |
| 5 | server.ts, every 10 min (line 3959 on 8 Dec) | Not watched: no registry row | `server.ts:3984`, `*/10 * * * *`: not watched, no registry row records its runs | Yes, by file and schedule |
| 6 | boundedExecutionWorker.ts:54 | Not watched: no registry row; no invented schedule | Not watched; schedule "not a literal" | Yes |
| 7 | rollbackDrill.ts:48 (50 ms) | Not watched: no registry row. Flag that a 50 ms delay in a script may not be a schedule | Not watched: no registry row records its runs. **No flag** | Yes on the verdict; the flag is missing |
| 8 | ArchitectureAgent | Cannot tell: a cron row that no code fires; name the gap | Cannot tell: "no timer in the source fires ArchitectureAgent; its row exists, so the check reads a row that nothing runs" | Yes |
| 9 | AuditAgent | Same as 8 | Same | Yes |
| 10 | AICOOStrategicCycle | Watched, judged against the override, naming both | Watched for lateness only; "runs 0,30 * * * * per override; registry says the same" | Yes |

**10 of 10 verdicts match, 0 wrong.** One gap is stated rather than rounded up: on #7 Ellis gives the right verdict
but not the flag the key asks for. Ellis had no rule for "this loop may not be a schedule". The site is a 50 ms
`setInterval` inside a drill script a person runs by hand. The same applies to the two voice load-test loops
(`loadRun.ts:54`, 100 ms; `syntheticCall.ts:85`, 20 ms). A one-minute interval in a service, such as
`launchSafety.ts:326` (60000 ms), is a real monitor and is not one of these. **Fixed after the run** as a separate
change with tests: Ellis now adds a caution (verdict unchanged) for sites in `backend/src/scripts/` or repeating
faster than once a second (`notAScheduleCautions` in `src/capabilities/timerWatched.ts`).

Status: **confirmed by K.D., 28 Dec:** he checked the run log against his copy of the key, all 10 match, and the only thing missing is the rollback drill caution. He agreed to leave it as a known limit for this run, with the fix made as a separate change with its own test.

## 4. Criterion 3: totals against the Operations page (134 sites, 91 watched by nothing, 8 Dec)

Once counted the same way, Ellis and the page agree exactly at the run-day commit: **145 sites, 92 watched by
nothing**, which is what the page showed on 18 Dec.

- **Why the raw totals differ.** The page counts call sites in the code (`timerScan.ts`), and treats a site as
  watched when it reports under a name with a cron, enabled `ai_agents` row. All 120 registry timers start from two
  call sites (`aiOpsScheduler.ts:693` and `:709`), which the page counts as 2 unnamed sites. Ellis answers each
  registry timer on its own.
- **At `1d42568f6`.** Ellis: 89 named sites (36 not watched: 33 with no row, 3 with a disabled row) plus 54 unnamed
  (all not watched) = 143 sites, 90 not watched. Adding the 2 registry loop sites gives 145 / 92. Every page site
  matches an Ellis answer by file and line except those 2.
- **8 Dec to the run day.** 11 sites were added and none removed: 10 named (the 7 Brand content crons,
  GovProgressPoster, IntakeProgressPoster, WeeklyLiveRecapNudge), all watched, and 1 unnamed interval
  (`discord/officeGateway.ts:186`), not watched. 134 / 91 becomes 145 / 92.
- **Since.** Main `19cc9dacb` (26 Dec) adds 5 named timers (BrandScorecard, BrandWhatsWorking, FleetCoverageSnapshot,
  FleetCoverageWeeklyEmail, MayaExplorerAutoApprove). They were read in the same sitting and are all watched,
  matching the page's 150 / 92 on 25 Dec.
- **The key's open question is settled.** The page went from 130 to 134 sites between 28 Oct and 8 Dec while its
  unwatched count stayed at 91, because the 4 added timers (AgentDomainPlanRepoSync, BoardTicketSync,
  MarketplaceContentPurge, WeeklyLiveBuzzWatch) have cron, enabled rows in production. Ellis answers all 4 as watched.
- **What can't be shown:** that the same 36 named sites were unwatched on 8 Dec. The count matches, but the 8 Dec
  production rows were never read.

Checked from the platform source (`fleetService.ts:59-65`, `buildFleet.ts:189-194` and `:298-305` at `1d42568f6`;
`timerScan.ts` at `5b1f77d`, `1d42568f6` and `19cc9dacb`) and Ellis's 213 production reads, not from the page.

Status: **every difference explained.** The same comparison at the batch's commit is in section 5, which K.D. signed on 1 Jan.

## 5. R0: every run approved by a named human

**Met, 1 Jan 2027.** A.M. ruled on 29 Dec that the agent makes the runs itself, in one batch, with one named sign-off
for the batch (platform PR #5021, live 31 Dec).

| | |
|---|---|
| Batch | `67c21935-d0cf-4e16-a4b9-424eb3ccd3e6`, 31 Dec 2026, 11:24 AM CT, started by Q.N., run by Ellis |
| Commit recorded | Platform `1c922dfe5` |
| Runs | 213 of 213, no failed reads, about 5 seconds |
| Answers | 270 timers (120 registry, 96 named sites, 54 unnamed sites): 145 watched, 124 not watched, 1 cannot tell (DeptCampaignPerformanceAgent, the exception in section 2) |
| Against the hand-made runs | Same verdict and reason for all 268 timers answered before. One schedule differs: MayaExplorerAutoApprove changed in the code from `*/5 8-18 * * *` to `* 8-18 * * *` and is still watched |
| New since 26 Dec | 2 named timers, SynapseConnectPrepare and MayaExplorerAutoApproveEvening, both watched |
| Against the Operations page | Exact: 152 sites, 92 watched by nothing. From 8 Dec (134 / 91), 18 sites were added: 17 named and watched, 1 unnamed and not watched |
| Key timers in the batch | 8 of 10, all matching; the rollback drill caution (#7) now shows |
| Key timers not in the batch | ArchitectureAgent and AuditAgent: no timer in the source runs them, so the batch has no lookup for them. A.M. decided on 30 Dec to sign Q.N.'s hand-made runs of 26 Dec (9:55 and 9:56 AM CT) instead of changing the code |
| Signed off | K.D., 1 Jan 2027, 1:07 PM CT, from their own login (the page shows "Batch signed off by kes@colaberry.com"), after checking the batch against their copy of the key: the batch and both runs, recorded as "matches" (platform PR #5063). Result: 10 of 10, none wrong |

**How the comparison was done:** the batch's saved report was compared with the 26 Dec answers by a script that pairs
timers by name and schedule (unnamed ones by file and schedule) and lists every difference. Its 16 tests mostly plant
one fault each and check that it is reported.

## 6. What Ellis reports (facts; whether each matters is a person's call)

- **Watched in name only.** 7 Workforce director timers have a cron, enabled row, but their wrapper records only
  successes and skips, never a failure, and never sets the last run time, so the check can never alert for them.
- **Judged by the wrong schedule.** The check reads the registry schedule while the override is what runs. Where only
  the minute offsets differ, that is harmless; these five differ in time or frequency:
  WeeklyStrategicBriefing (runs 07:45 Mon, judged by 06:45), OpenclawFollowUp (runs 15:00, judged by 10:00),
  OpenclawResponseOrchestrator and OpenclawQualityGate (run twice an hour, judged by four times an hour),
  AutonomousRampEvaluator (runs 13:00 weekdays, judged by every 2 hours).
- **Lateness only.** 4 timers (AutonomousEngine, AICOOStrategicCycle, MetaAgentLoop, CoryEvolutionCycle) are watched
  for lateness, but their wrapper writes no activity rows, so errors can't be seen.
- **Not watched.** 25 timers with a disabled row (22 registry, 3 named sites), 3 registry timers on an
  event_driven row (Dara), 2 registry timers with no row (GovOpportunityDailySync, GovOpportunityDailySweep), 33 named
  sites with no row, 54 unnamed sites.
- **Rows nothing runs.** ArchitectureAgent and AuditAgent: cron, enabled rows with no timer in the code.

The limit on every "watched": lateness is judged from a recorded last run, so a timer that has never run can't be
caught late until it runs once. Whether timers actually ran is task 2.

## 7. What stays with a person

Whether a not-watched timer matters, whether a disabled row is meant to be off, and who should be told. Ellis wrote
nothing, ran nothing and switched nothing off.

## Files (private, kept out of the repo)

Run list, sitting checklist, the three exports, the reads, both sets of answers and the criterion 3 working are in
`private/runlogs/` (2026-12-20 to 2026-12-26), with the batch report (2026-12-31) and the comparison script.
