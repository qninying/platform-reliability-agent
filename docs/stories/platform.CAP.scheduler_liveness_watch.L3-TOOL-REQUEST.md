# platform.CAP.scheduler_liveness_watch.L3-TOOL-REQUEST — Scheduler and agent liveness watch · 3 · request the tool

**Ask for the tool, and let a human decide whether the agent may have it.**

File a tool request for this capability, and let it be decided. This is a real governance gate with a real human on the other side of it, not paperwork.

**How to file it.** From your Tab Board: the Enterprise tab, **Ask for a tool or a change**. Claude drafts it from one sentence and you check it before it is filed. (The Change Requests page in the admin files the same request.) It is filed against `platform`, the domain you own, through `POST /api/admin/agent-domain-change-requests-mine`. Ali or Kes decide it (`POST /api/admin/agent-domain-change-requests/:id/decide`, or the same verb from their board); only they grant tools, and you cannot decide your own. If it is sent back, **View request** on the board shows which field is missing: answer it there. (Kesetebirhan Delele owns the domain and sees it too.)

**The tools this capability was recorded as needing**
- read_agent_registry
- read_cron_run_logs
- read_activity_log
- escalate_to_human
- read_timer_registry_entry

**What the request has to say**, and all of it comes from work you have already done:
- The exact thing the tool would do, in one sentence.
- Why it is needed, citing your step 1 run log -- what was slow, repetitive or error-prone.
- What you proved in step 2: that the product can already produce this outcome by hand, or exactly which gap stops it.
- The scope: what the tool may touch and what it must never touch.
- Who approves a run, and what happens when the tool is wrong.

Say explicitly which parts of the work the tool takes and which stay with a person.

**A declined request is a completed story.** The decision is the outcome, not the approval. Record what was decided and why, and if it was declined, what would have to change.

The four steps of this capability run in order. A later step opened before its predecessor is complete is the thing this ladder exists to prevent -- say so and go back rather than working ahead.

**Release:** autonomy:R0 · Legacy migration plan (weeks 0–0)
**Owner:** 
**Blocked by:** nothing — you can start this now

## The requirement this satisfies

_No requirement linked._

## How to build it

# Scheduler and agent liveness watch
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
**First release behaviour (autonomy:R2)**
Answers 'which scheduled agents have not run when they should have' from the registry and activity log, and does nothing else.

Acceptance: Every answer cites the ai_agents row and the activity-log rows behind it; an agent with no ai_agents row is reported as unmeasurable rather than omitted or assumed healthy.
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

- [ ] A change request for a tool exists against this domain, filed by the builder, naming the tool, its scope, what it must never touch, and who approves a run.
- [ ] The request cites the step 1 run log and the step 2 result as its evidence.
- [ ] A named human other than the builder has recorded a decision on it. A decline counts; an undecided request does not.

When every box above is ticked, stop and show the demo.
