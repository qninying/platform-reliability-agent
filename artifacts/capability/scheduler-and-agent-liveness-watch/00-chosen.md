# Step 0.1: pick one from the list (Scheduler and agent liveness watch)

Story: `platform.CAP.orchestration_health_watch.L0-CHOOSE`. Path capability: Curriculum content health scan.
Accountable human: K.D.

| | |
|---|---|
| Date | 2 Dec |
| Done by | Q.N. (Forward Deployed Engineer) |
| Chosen | **Scheduler and agent liveness watch** |
| Source | **research** (the platform candidate list labels it so) |
| Front door answer | **partly** (see section 3) |

## 1. The list

The platform candidate list for `platform` filled in the sync of 1 Dec (`c86fdc5`). It holds four candidates:

| Candidate | Source on the list |
|---|---|
| Orchestration auto-repair | research |
| Runtime threat and access-control watch | research |
| Scheduler and agent liveness watch | research |
| Static security posture scanning | research |

The step expects four sources: the builder's research, the person who holds the job, A.M., and scored suggestions.
All four entries on the list say research, so this choice is made from four candidates but only one source. That
caveat goes on record rather than being hidden. None of the four is Curriculum content health scan, because that
capability was assigned before step 0 existed. Its steps 1, 2, 0.2, 0.3 and 3 are already on record.

## 2. Why this one before the other three

Scheduler and agent liveness watch is the only one with a gap already measured on the product and confirmed by its
owner. On 24 Nov A.M. confirmed the gap and pointed to the screen that shows it. He ruled the same day that it stays
a separate capability from cron health alerting, and that scope, who is told and tolerance are the builder's to
decide ([R0 definition](../../../docs/runlogs/scheduler_liveness_watch-R0-definition.md)). The cost of the gap is
plain: a scheduled agent that goes silent looks the same as a healthy one. The other three do not need a
pick yet. Orchestration auto-repair changes content on a timer, so it belongs at a higher autonomy level than a
watch, and Ellis already proves its repair runs only once, in a sandbox. Runtime threat and access-control watch
and static security posture scanning both already have Ellis read paths over what the platform stores. Neither
has a gap the owner has confirmed.

## 3. The front door

**Answer: partly.**

| | |
|---|---|
| Feature it matched | System > Platform Operations (`/admin/system/operations`), Fleet tab, plus the platform's missed-run detector (`cronHealthAlertService`, warning at 2x, critical at 4x) |
| What the app already does | Lists each scheduled agent's last run, marks rows that have not fired (red) and rows nothing has ever reported on (amber), and proposes registry rows for untracked timers. The detector alerts on enabled cron rows that miss their window |
| What it does not do | Tell a person about the timers it cannot see, alert on agents that have never run, record each check, or judge against the schedule that actually fires |
| Checked | 24 Nov (first read): 151 scheduled agents, 120 reporting, 31 silent for 30 days; 122 timers, 84 watched by nothing |
| Rechecked | 2 Dec, 8:44 AM, read only, nothing changed: "156 scheduled agents in the registry, 125 of them reporting and 31 silent about themselves for 30 days. 130 timers in the source, 91 of them watched by nothing." Three rows red "Has not fired": CommercializationWeeklyReport, WeeklyStrategicBriefing (registry Mondays at 07:45, override) and WorkforceResearchDirector. The untracked-timers list still proposes a row (enabled off) for each timer with none |

Between the two reads the unwatched timers grew from 84 to 91, so the gap is getting bigger, not closing.

So the next step is not a build request for the whole thing: the screen and the detector exist. What remains is the
coverage gap, listed in section 2 of the R0 definition.

## 4. Filed under this capability's own step 0.1 (18 Dec)

This choice was made on 2 Dec under `platform.CAP.orchestration_health_watch.L0-CHOOSE`, because that was the only
step 0.1 story then. The platform opened this capability's own steps on 17 Dec, and A.M. ruled the same day that the
2 Dec work goes under `platform.CAP.scheduler_liveness_watch.L0-CHOOSE`. The choice and the reasons in sections 1
and 2 are unchanged. The candidate list was rechecked in the 18 Dec sync (`fba1121`): still the same four
candidates, all labelled source research.

**Front door, rechecked 18 Dec. Answer: still partly.** Matched feature: System > Platform Operations
(`/admin/system/operations`), Fleet tab. Read only; nothing was changed. The page reads: "171 scheduled agents in
the registry, 133 of them reporting and 38 silent about themselves for 30 days. 145 timers in the source, 92 of them
watched by nothing." The same three rows are red "Has not fired": CommercializationWeeklyReport (registry Mondays at
08:15), WeeklyStrategicBriefing (Mondays at 07:45, override) and WorkforceResearchDirector (Sundays at 07:00). The
untracked-timers list still proposes a row, enabled off, for each timer that has none.

| Read | Scheduled agents | Silent 30 days | Timers in source | Watched by nothing |
|---|---|---|---|---|
| 24 Nov | 151 | 31 | 122 | 84 |
| 2 Dec | 156 | 31 | 130 | 91 |
| 18 Dec | 171 | 38 | 145 | 92 |

The gap is still open and growing: 23 more timers in the source since 24 Nov, and 8 more watched by nothing.
