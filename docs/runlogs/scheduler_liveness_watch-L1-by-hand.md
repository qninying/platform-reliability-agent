# Run log: Scheduler and agent liveness watch, step 1 (by hand)

Story: `platform.CAP.scheduler_liveness_watch.L1-BY-HAND`. Accountable human: K.D.

| | |
|---|---|
| Date | Sunday 20 Dec 2026 |
| Done by | Q.N. (Forward Deployed Engineer), by hand, in the product only |
| Surface | System > Platform Operations (`/admin/system/operations`), Fleet tab. Read only; nothing was changed |
| Time | Started 11:08 AM CT, finished 11:58 AM CT. Q.N. stepped away after starting, so the clock span is 50 minutes. His estimate of the actual work is **about 10 minutes**. Not timed precisely |
| Help | Claude kept the notes and translated one raw cron schedule on request (marked below). Every verdict is Q.N.'s |

Earlier work on this capability was a code read (24 Nov, [scheduler_liveness_watch-L1-code-read.md](scheduler_liveness_watch-L1-code-read.md)),
not the work done by hand. This sitting is the by-hand run.

## What the page said at the start

"171 scheduled agents in the registry, 133 of them reporting and 38 silent about themselves for 30 days. 145 timers in
the source, 92 of them watched by nothing."

## Steps actually performed, and the verdicts

The page compares the registry against the **last 24 hours**. At 11:08 AM on a Sunday, that window runs back to
Saturday 11:08 AM.

**1. Red rows ("Has not fired"): 4.** For each, Q.N. checked whether the schedule was due inside the window.

| Row | Schedule shown | Verdict | Why |
|---|---|---|---|
| AutonomousRampEvaluator | every 2 hours | **Silent** | Due about 12 times in the window; the page shows no run |
| CommercializationWeeklyReport | Mondays at 08:15 | **Not really late** | Mondays only, so nothing was due |
| OpenclawLinkedInCommentMonitorAgent | `0 8,12,16 * * 1-5` | **Not really late** | Monday to Friday only, so nothing was due at the weekend (see judgment call 2) |
| WeeklyStrategicBriefing | Mondays at 07:45 (override) | **Not really late** | Mondays only, judged against the override as shown |

The row that was red on 18 Dec (WorkforceResearchDirector, Sundays at 07:00) was no longer red.

**2. Amber rows ("No report ever"): 38**, counted by scrolling. This matches the 38 silent agents in the totals.
Verdict for all 38: **not measurable**. In Q.N.'s words: "I can't tell if they ever ran." The page shows that
nothing has reported, not whether anything ran.

**3. Untracked timers ("Needs a row"): 56**, counted by scrolling. Verdict: **not measurable**, because there is no
registry row to judge them against. Three of the first five fire on a schedule computed at run time, so no schedule
is shown at all. One fires every "50 ms" inside a script, and the page still proposes a cron row for it.

**4. Telling someone.** Q.N.: Ali and Kes should get this, and there is no way on that page to send it to them. By
hand, the only channel is the builder writing to them himself.

## Judgment calls

1. **Whether a red row was really late.** The page applies one 24-hour window to every schedule. Each schedule had
   to be checked against the window by hand.
2. **Reading a raw cron schedule.** Q.N.'s first read of `0 8,12,16 * * 1-5` was "due Saturday". On the cron day
   numbers (0 Sunday to 6 Saturday), `1-5` is Monday to Friday, so it was not due. Claude gave the translation. This
   is the only row shown as raw cron; the rest are in words.
3. **Whether the schedule shown is the one that really fires** (AutonomousRampEvaluator): not visible on the page, so
   not judged.
4. **Whether the 38 amber agents ran:** cannot tell, so recorded as not measurable rather than as healthy or as dead.
5. **Whether a 50 ms timer is a schedule at all:** cannot tell.
6. **Who is told:** Ali and Kes, chosen by Q.N. Nothing on the page decides it.

## Where the recorded workflow differed from the real work

- **"Classify on time, late or silent against a per-cadence tolerance."** There is no per-cadence tolerance. With one
  24-hour window for everything, 3 of the 4 red rows on a Sunday were false alarms. Only 1 of 4 was a real silence.
- **"Raise an alert for each silent agent."** Nothing can be raised or sent from the page.
- **"Record the verdict so repeated silence is distinguishable from a first miss."** Nothing records that a check was
  done, so the next look cannot tell what is new.
- **"Pair every entry with its ai_agents row."** The totals say 92 timers are watched by nothing, but the untracked
  list shows 56. The page does not mark which the other 36 are. They may be registry rows the failure check skips
  (not cron, or switched off), sitting in the fleet list unlabelled. By hand, they could not be picked out.

## Mechanical or judgment (for the step 3 tool request)

| Mechanical | Needs judgment |
|---|---|
| Reading the totals and counting rows | Whether the schedule shown is the one that really fires |
| Checking whether a schedule was due inside a window (a tool reads cron more reliably than a person) | Whether a timer such as the 50 ms one is a schedule at all |
| Listing timers with no registry row | Whether silence means stopped, or only not reporting |
| | Who is told, and through what |
