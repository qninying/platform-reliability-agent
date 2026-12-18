# Run log: Scheduler and agent liveness watch, step 0.2 (scope sheet)

Story: `platform.CAP.scheduler_liveness_watch.L0-SCOPE-SHEET`. Capability titled "Scheduler and agent liveness watch".
Accountable human: K.D.

| | |
|---|---|
| Date | 18 Dec 2026 |
| Done by | Q.N. (Forward Deployed Engineer) |
| Why this step applies | The front door answer is partly (step 0.1), but the capability card records it as "Built today: absent", so it is treated as a build request. This follows A.M.'s ruling of 24 Nov on the curriculum capability's step 0.2. |
| Built from | The R0 definition of 24 Nov ([scheduler_liveness_watch-R0-definition.md](scheduler_liveness_watch-R0-definition.md)) and the task 1 pass bar agreed with K.D. on 14 Dec |

## 1. Who acts on the output

**Kesetebirhan Delele**, the capability's accountable human, spelled as the people record spells it. The output
reaches him through Ellis's answer. Anything that would page or email someone is a later rung (R0 definition,
section 5).

## 2. The number that decides it worked

**All 10 timers in the answer key get the right answer, with zero wrong.**

Somebody else can check it. K.D. and A.M. hold the key (sent 14 Dec, sha256 starting `8ff7adaa`). Each of the 10
answers is "watched", "not watched" with the reason, or "cannot tell" with the reason, and each one is compared with
the key. One wrong answer is a fail.

The same run also has to give one answer for every timer in the platform source, and compare its totals with the
Operations page's 8 Dec figures (134 sites, 91 watched by nothing). Those are the conditions of a complete run, not
a second threshold.

## 3. What the system already records that produces it

Everything the answer needs is already recorded. Nothing new has to be measured.

| Needed | Where it is recorded |
|---|---|
| Every timer that exists | The platform source at the run day's commit: the timer list the Operations page counts from (`buildFleet.ts`) |
| Whether a timer has a registry row, its schedule and enabled flag | `ai_agents`, read one timer at a time with tool 1 (`read_timer_registry_entry`, approved by K.D. on 8 Dec) |
| The schedule that actually fires, where it differs | `cron_schedule_configs` (the production override), read by the same tool call |
| The figure to compare totals with | System > Platform Operations, Fleet tab: "134 timers in the source, 91 of them watched by nothing" on 8 Dec |

One gap, stated plainly: **nothing records "watched" as a stored fact.** The Operations page works it out each
time it loads. That is why the answer key exists: it is the fixed reference the run is scored against.

## What this scope does not include

- Whether a timer has actually run. That is task 2 (run records), not this one.
- Telling anyone beyond K.D., or alerting.
- Any write. Tool 1 reads one registry row and one override row per call, and nothing else.
