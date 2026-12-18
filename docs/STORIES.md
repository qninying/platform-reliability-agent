# Platform Automation & Reliability — Stories

71 stories across 1 releases, walking-skeleton first:
the earliest release proves the thinnest end-to-end path including the trust
spine, and later releases stack features on top of something already working.

## Before the releases — start here

- **[STORY-000](stories/STORY-000.md)** — Build your Command Center

The first thing you build, on day one, before any part of the system itself. It is
the page you keep open for the rest of the programme and demo from. It belongs to no
release and fulfils none of your requirements, because it is the window onto your
system rather than a part of it.

## autonomy:R0 · Legacy migration plan — weeks 0–0

**Goal:** Deliver every autonomy:R0 story for Platform Automation & Reliability.
**Done when you can show:** The autonomy:R0 documents exist in the repository and their acceptance criteria are met.

- **[platform.CAP.agent_behavior_safety_watch](stories/platform.CAP.agent_behavior_safety_watch.md)** — Agent behaviour and AI-safety watch
- **[platform.CAP.agent_discovery_sync](stories/platform.CAP.agent_discovery_sync.md)** — Agent registry discovery sync
- **[platform.CAP.agent_enable_disable_control](stories/platform.CAP.agent_enable_disable_control.md)** — Agent enable, disable, pause and resume control
- **[platform.CAP.agent_health_scoring](stories/platform.CAP.agent_health_scoring.md)** — Agent health scoring
- **[platform.CAP.agent_identity_attribution](stories/platform.CAP.agent_identity_attribution.md)** — Agent identity and reporting-chain attribution
- **[platform.CAP.agent_promotion_and_approval_decision](stories/platform.CAP.agent_promotion_and_approval_decision.md)** — Agent promotion and approval decision
- **[platform.CAP.agent_registry_read_surface](stories/platform.CAP.agent_registry_read_surface.md)** — Agent registry read surface
- **[platform.CAP.agent_ticket_auto_resolution](stories/platform.CAP.agent_ticket_auto_resolution.md)** — Agent ticket auto-resolution
- **[platform.CAP.backup_and_restore_verification](stories/platform.CAP.backup_and_restore_verification.md)** — Backup and restore verification
- **[platform.CAP.capability_autonomy_authority_resolution](stories/platform.CAP.capability_autonomy_authority_resolution.md)** — Per-capability autonomy authority resolution
- **[platform.CAP.cron_health_alerting](stories/platform.CAP.cron_health_alerting.md)** — Cron health alerting
- **[platform.CAP.cron_overlap_guard](stories/platform.CAP.cron_overlap_guard.md)** — Cron overlap guard
- **[platform.CAP.cron_run_instrumentation](stories/platform.CAP.cron_run_instrumentation.md)** — Cron run instrumentation
- **[platform.CAP.data_retention_sweep](stories/platform.CAP.data_retention_sweep.md)** — Platform data retention sweeps
- **[platform.CAP.dead_letter_capture](stories/platform.CAP.dead_letter_capture.md)** — Dead-letter capture for repeatedly failing jobs
- **[platform.CAP.dead_letter_triage](stories/platform.CAP.dead_letter_triage.md)** — Dead-letter triage and recovery runbook
- **[platform.CAP.default_on_timer_guard](stories/platform.CAP.default_on_timer_guard.md)** — Default-on timer guard
- **[platform.CAP.deploy_verification_evidence](stories/platform.CAP.deploy_verification_evidence.md)** — Deploy verification evidence
- **[platform.CAP.emergency_stop_and_kill_switch](stories/platform.CAP.emergency_stop_and_kill_switch.md)** — Emergency stop, resume and kill switch
- **[platform.CAP.error_class_coverage](stories/platform.CAP.error_class_coverage.md)** — Error classification coverage
- **[platform.CAP.execution_policy_enforcement](stories/platform.CAP.execution_policy_enforcement.md)** — Execution policy and default-deny enforcement
- **[platform.CAP.idempotency_and_replay_audit](stories/platform.CAP.idempotency_and_replay_audit.md)** — Idempotency and replay-safety audit
- **[platform.CAP.incident_trace_and_error_triage](stories/platform.CAP.incident_trace_and_error_triage.md)** — Incident trace and error triage
- **[platform.CAP.infrastructure_evolution_proposals](stories/platform.CAP.infrastructure_evolution_proposals.md)** — Infrastructure and platform evolution proposals
- **[platform.CAP.manager_reachable_agent_surface](stories/platform.CAP.manager_reachable_agent_surface.md)** — Manager-reachable agent surface
- **[platform.CAP.manager_restriction_directives](stories/platform.CAP.manager_restriction_directives.md)** — Manager restriction directives
- **[platform.CAP.manager_scoped_authorization](stories/platform.CAP.manager_scoped_authorization.md)** — Manager-scoped authorization for agent management
- **[platform.CAP.orchestration_auto_repair](stories/platform.CAP.orchestration_auto_repair.md)** — Orchestration auto-repair
- **[platform.CAP.orchestration_health_watch](stories/platform.CAP.orchestration_health_watch.md)** — Curriculum content health scan
- **[platform.CAP.orchestration_health_watch.L0-ASK-FOR-A-SCREEN](stories/platform.CAP.orchestration_health_watch.L0-ASK-FOR-A-SCREEN.md)** — Curriculum content health scan · 0.3 · waiting on the platform
- **[platform.CAP.orchestration_health_watch.L0-CHOOSE](stories/platform.CAP.orchestration_health_watch.L0-CHOOSE.md)** — Curriculum content health scan · 0.1 · pick one from the list
- **[platform.CAP.orchestration_health_watch.L0-SCOPE-SHEET](stories/platform.CAP.orchestration_health_watch.L0-SCOPE-SHEET.md)** — Curriculum content health scan · 0.2 · write the scope sheet
- **[platform.CAP.orchestration_health_watch.L1-BY-HAND](stories/platform.CAP.orchestration_health_watch.L1-BY-HAND.md)** — Curriculum content health scan · 1 · do it by hand
- **[platform.CAP.orchestration_health_watch.L2-IN-THE-APP](stories/platform.CAP.orchestration_health_watch.L2-IN-THE-APP.md)** — Curriculum content health scan · 2 · do it in the app
- **[platform.CAP.orchestration_health_watch.L3-TOOL-REQUEST](stories/platform.CAP.orchestration_health_watch.L3-TOOL-REQUEST.md)** — Curriculum content health scan · 3 · request the tool
- **[platform.CAP.orchestration_health_watch.L4-AGENT-WATCHED](stories/platform.CAP.orchestration_health_watch.L4-AGENT-WATCHED.md)** — Curriculum content health scan · 4 · agent does it, watched
- **[platform.CAP.platform_bug_fix_dispatch](stories/platform.CAP.platform_bug_fix_dispatch.md)** — On-demand platform bug fix dispatch
- **[platform.CAP.preview_stack_reaping](stories/platform.CAP.preview_stack_reaping.md)** — Preview stack reaping
- **[platform.CAP.production_deploy_review_and_approval](stories/platform.CAP.production_deploy_review_and_approval.md)** — Production deploy review and approval
- **[platform.CAP.prompt_and_performance_optimization](stories/platform.CAP.prompt_and_performance_optimization.md)** — Prompt and performance optimisation loop
- **[platform.CAP.registry_runtime_reconciliation](stories/platform.CAP.registry_runtime_reconciliation.md)** — Timer registry and agent registry reconciliation
- **[platform.CAP.reliability_briefing_for_manager](stories/platform.CAP.reliability_briefing_for_manager.md)** — Reliability briefing for the accountable manager
- **[platform.CAP.reliability_threshold_ownership](stories/platform.CAP.reliability_threshold_ownership.md)** — Reliability threshold ownership
- **[platform.CAP.runtime_cron_drift_detection](stories/platform.CAP.runtime_cron_drift_detection.md)** — Runtime cron drift detection
- **[platform.CAP.runtime_threat_and_access_watch](stories/platform.CAP.runtime_threat_and_access_watch.md)** — Runtime threat and access-control watch
- **[platform.CAP.schedule_governance_live_reload](stories/platform.CAP.schedule_governance_live_reload.md)** — Schedule governance and live reload
- **[platform.CAP.scheduler_liveness_watch](stories/platform.CAP.scheduler_liveness_watch.md)** — Scheduler and agent liveness watch
- **[platform.CAP.scheduler_liveness_watch.L0-ASK-FOR-A-SCREEN](stories/platform.CAP.scheduler_liveness_watch.L0-ASK-FOR-A-SCREEN.md)** — Scheduler and agent liveness watch · 0.3 · waiting on the platform
- **[platform.CAP.scheduler_liveness_watch.L0-CHOOSE](stories/platform.CAP.scheduler_liveness_watch.L0-CHOOSE.md)** — Scheduler and agent liveness watch · 0.1 · pick one from the list
- **[platform.CAP.scheduler_liveness_watch.L0-SCOPE-SHEET](stories/platform.CAP.scheduler_liveness_watch.L0-SCOPE-SHEET.md)** — Scheduler and agent liveness watch · 0.2 · write the scope sheet
- **[platform.CAP.scheduler_liveness_watch.L1-BY-HAND](stories/platform.CAP.scheduler_liveness_watch.L1-BY-HAND.md)** — Scheduler and agent liveness watch · 1 · do it by hand
- **[platform.CAP.scheduler_liveness_watch.L2-IN-THE-APP](stories/platform.CAP.scheduler_liveness_watch.L2-IN-THE-APP.md)** — Scheduler and agent liveness watch · 2 · do it in the app
- **[platform.CAP.scheduler_liveness_watch.L3-TOOL-REQUEST](stories/platform.CAP.scheduler_liveness_watch.L3-TOOL-REQUEST.md)** — Scheduler and agent liveness watch · 3 · request the tool
- **[platform.CAP.scheduler_liveness_watch.L4-AGENT-WATCHED](stories/platform.CAP.scheduler_liveness_watch.L4-AGENT-WATCHED.md)** — Scheduler and agent liveness watch · 4 · agent does it, watched
- **[platform.CAP.scheduler_registration_liveness_probe](stories/platform.CAP.scheduler_registration_liveness_probe.md)** — Scheduler registration liveness probe
- **[platform.CAP.schema_drift_detection](stories/platform.CAP.schema_drift_detection.md)** — Schema drift detection between environments
- **[platform.CAP.security_oversight_rollup](stories/platform.CAP.security_oversight_rollup.md)** — Security oversight rollup
- **[platform.CAP.security_posture_scan](stories/platform.CAP.security_posture_scan.md)** — Static security posture scanning
- **[platform.CAP.stale_action_recovery](stories/platform.CAP.stale_action_recovery.md)** — Stale action recovery
- **[platform.CAP.system_health_probe_and_alerting](stories/platform.CAP.system_health_probe_and_alerting.md)** — System health probes and alerting
- **[platform.CAP.system_resilience_supervision](stories/platform.CAP.system_resilience_supervision.md)** — System resilience supervision
- **[platform.CAP.untracked_timer_registration_proposal](stories/platform.CAP.untracked_timer_registration_proposal.md)** — Untracked timer registration proposal
- **[platform.CAP.workforce_technology_direction](stories/platform.CAP.workforce_technology_direction.md)** — Workforce technology direction
- **[platform.GATE.R0.1](stories/platform.GATE.R0.1.md)** — R0 gate · 1 of 1 · a capability the agent does, watched
- **[platform.LEGACY-MIGRATION-PLAN](stories/platform.LEGACY-MIGRATION-PLAN.md)** — Legacy migration plan
- **[platform.RESEARCH-1-SYSTEM-CLASSES](stories/platform.RESEARCH-1-SYSTEM-CLASSES.md)** — Compare the five system classes, and place this domain among them
- **[platform.RESEARCH-2-AGENT-ANATOMY](stories/platform.RESEARCH-2-AGENT-ANATOMY.md)** — Map the nine anatomy elements onto this domain's agent
- **[platform.RESEARCH-3-ROLE-AND-DA-TRANSITION](stories/platform.RESEARCH-3-ROLE-AND-DA-TRANSITION.md)** — Document Kesetebirhan Delele's role, and which DA responsibilities transition
- **[platform.RESEARCH-4-MANAGER-INTERVIEW](stories/platform.RESEARCH-4-MANAGER-INTERVIEW.md)** — Prepare a 30-minute interview with Kesetebirhan Delele and propose a weekly check-in
- **[platform.RESEARCH-5-THREE-PROPOSED-TASKS](stories/platform.RESEARCH-5-THREE-PROPOSED-TASKS.md)** — Capture three proposed agent tasks with boundaries and completion evidence
- **[platform.STORY-000](stories/platform.STORY-000.md)** — STORY-000 · Build your Command Center
