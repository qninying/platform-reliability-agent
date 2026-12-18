# platform.CAP.scheduler_liveness_watch.L4-AGENT-WATCHED — Scheduler and agent liveness watch · 4 · agent does it, watched

**Let the agent do it at its starting rung, with a human approving every run.**

Only start this once step 3 has a recorded decision and the tool exists. The agent now does the capability at **R0**, its own starting rung, with a named human approving every single run before it takes effect.

**The behaviour to reach**
Ellis task 1: is this timer watched?
For each timer, answers 'is this timer watched by the 15-minute failure check?' with one of three answers: watched, not watched with the reason, or cannot tell. Each answer names the schedule it was judged against. Where a production override exists the override wins, and if the override and the registry differ, both are named. Answers come from the code and the registry rows, not from run history, so a 'watched' answer carries its limit: a timer that has never run cannot be caught late until it runs once. Whether a timer actually ran is a separate, later task.

**How it is judged**
1. Every timer in the platform source at the commit of the run day gets one answer: each registry timer, each named call site and each unnamed call site. The run records the commit. Each named timer is read with one read_timer_registry_entry run, and timers that share a row share that run. Unnamed timers are answered without a tool call.
2. All 10 timers in the answer key match, with zero wrong. Kes and Ali hold the key.
3. The totals are compared with the Operations page's 8 December 2026 figures (134 sites, 91 watched by nothing), and every difference is explained.

**Measure it against your run log, not against a feeling.** Same inputs, same outcome, and the exceptions from step 1 handled the way you handled them. A run that differs is evidence, and it belongs in the record whether or not it is convenient.

**This capability's ceiling is autonomy:R5.** Read-and-report over scheduler records, plus a notification. Shadow evaluation against an approved reference verdict is the highest rung that needs no new production side effect; acting on a silent agent, such as restarting it, is platform.orchestration_auto_repair's job and not this one's.

Higher rungs are not part of this story and are not tasks. A rung is earned by a named human on evidence, after this one is working and has a record behind it.

**When this passes, the capability is done and the next one starts.** One at a time is the point: pick the next capability with your manager and open its step 1.

**Release:** autonomy:R0 · Legacy migration plan (weeks 0–0)
**Owner:** 
**Blocked by:** nothing — you can start this now

## The requirement this satisfies

_No requirement linked._

## How to build it

# Scheduler and agent liveness watch · R0
**Domain:** Platform Automation & Reliability · **Capability:** `platform.scheduler_liveness_watch`
**Accountable human:** Kesetebirhan Delele · **Validation state:** draft
**Built today:** absent · **Source:** proposed_new
## The business outcome
Somebody is told when a scheduled agent stops running, instead of the silence being mistaken for health.
Intended users: Kesetebirhan Delele, platform on-call admin.
## The human-operable process, as it works now
This must be operable by a person before an agent touches it. If a human cannot do it by hand
against the surfaces below, the agent version has nothing to stand on.
**Workflow**
- Read every entry in SCHEDULE_REGISTRY and pair it with its ai_agents row
- For each enabled agent, compute the expected next run from its cron expression and its last_run_at
- Classify the agent as on time, late, or silent against a per-cadence tolerance
- Raise an alert for each silent agent, once per silence rather than once per check
- Record the verdict so repeated silence is distinguishable from a first miss
**Inputs**
- SCHEDULE_REGISTRY entries (agent name, cron expression)
- ai_agents rows (schedule, enabled, last_run_at)
- ai_agent_activity_logs rows (per-run outcome and timestamp)
**Outputs**
- a liveness verdict per scheduled agent: ran on time, late, or silent
- an alert that reaches a person when an enabled agent is silent past its tolerance
- an activity-log row recording the check itself, so the watcher is auditable
**Exceptions that must be handled**
- A disabled or paused agent is expected to be silent and must not alert
- A timer with no ai_agents row cannot be measured at all; that absence is itself the finding and must be reported, not skipped
- A newly registered agent has no last_run_at and must not alert until it has had one full interval to run
- Alerting has to be idempotent: a persistently silent agent produces one alert, not one every five minutes
## The tool interface
**Tools this capability requires** (none is one of the eight default-denied capabilities;
anything that would need one is listed under blockers instead)
- read_agent_registry
- read_cron_run_logs
- read_activity_log
- escalate_to_human
- read_timer_registry_entry
**Application surfaces**
- /admin/intelligence
- GET /api/admin/ai-ops/registry
- GET /api/admin/ai-ops/activity
**Source modules**
_none recorded_
**Dependencies**
- platform.cron_run_instrumentation
## The agent behaviour that uses it
Starting autonomy **autonomy:R0**; ceiling **autonomy:R5**.
Why that ceiling: Read-and-report over scheduler records, plus a notification. Shadow evaluation against an approved reference verdict is the highest rung that needs no new production side effect; acting on a silent agent, such as restarting it, is platform.orchestration_auto_repair's job and not this one's.

Not a human-reserved decision, but promotion is still evidence-based and one step at a time.
**This story is one rung: autonomy:R0**
Ellis task 1: is this timer watched?
For each timer, answers 'is this timer watched by the 15-minute failure check?' with one of three answers: watched, not watched with the reason, or cannot tell. Each answer names the schedule it was judged against. Where a production override exists the override wins, and if the override and the registry differ, both are named. Answers come from the code and the registry rows, not from run history, so a 'watched' answer carries its limit: a timer that has never run cannot be caught late until it runs once. Whether a timer actually ran is a separate, later task.

Acceptance: 1. Every timer in the platform source at the commit of the run day gets one answer: each registry timer, each named call site and each unnamed call site. The run records the commit. Each named timer is read with one read_timer_registry_entry run, and timers that share a row share that run. Unnamed timers are answered without a tool call.
2. All 10 timers in the answer key match, with zero wrong. Kes and Ali hold the key.
3. The totals are compared with the Operations page's 8 December 2026 figures (134 sites, 91 watched by nothing), and every difference is explained.

**Satisfying this does not promote anything.** It makes autonomy:R0 *eligible*. A named human promotes the capability one step, on this evidence. Story completion, elapsed time, a conversation that went well and a passing mocked test are all recorded as non-promoting signals, so none of them moves the rung.
## Before you start
- manager_has_no_admin_login: Kesetebirhan Delele cannot reach /api/admin/ai-ops/* to confirm scope, because every route there is gated by requireAdmin (backend/src/routes/admin/aiOpsRoutes.ts:44-82)
- tolerance_undefined: what counts as late is not recorded anywhere for any agent, so the check cannot be specified until an owner sets it per cadence
## Evidence this is done
Cite the real thing: a named passing test, a measured figure with its query, or a file:line.
**None of these count:** this story being marked complete, elapsed time, a conversation that
went well, or a mocked test passing. Kesetebirhan Delele evaluates the evidence, and
nothing here is validated yet.
## Evidence this capability rests on
- backend/src/services/agents/orchestrationHealthAgent.ts:1-124 — the agent historically credited with this check reads no scheduler state: not SCHEDULE_REGISTRY, not ai_agents, not ai_agent_activity_logs
- backend/src/services/agents/orchestrationHealthAgent.ts:101-110 — the activity log is written to (one finding action per finding) and never read, so a missed run leaves no signal this code would notice
- Quincy Ninying, L1 run log 2026-11-14: 'at the moment nothing checks that the scheduler and the agents are running, although the record says something does'
- ABSENCE EVIDENCE: no module in backend/src was found that compares a scheduled agent's last_run_at against its cron expression and raises on the difference

## Failure paths you must handle


## Acceptance — your stop condition

Tick each box as it genuinely passes. This file is yours — the platform reads
the same criteria out of `.colaberry/progress.json`, which Claude Code keeps in
step (see the managed block in CLAUDE.md). Ticking something you have not
actually met only misleads you.

- [ ] Every timer in the platform source at the commit of the run day gets one answer: each registry timer, each named call site and each unnamed call site. The run records the commit. Each named timer is read with one read_timer_registry_entry run, and timers that share a row share that run. Unnamed timers are answered without a tool call.
- [ ] All 10 timers in the answer key match, with zero wrong. Kes and Ali hold the key.
- [ ] The totals are compared with the Operations page's 8 December 2026 figures (134 sites, 91 watched by nothing), and every difference is explained.

When every box above is ticked, stop and show the demo.
