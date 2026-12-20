// Ellis task 1, the run plan: every timer in a platform checkout, and the one tool 1 lookup each needs.
//
// The unit is the timer, not the call site. The Operations page counts call sites (its "timers in the source" is
// the length of the generated list data/platformOperations/timerScan.ts, platformOperations/buildFleet.ts:304),
// and two of those sites, the cron.schedule calls in aiOpsScheduler.ts's startStandardTask and startDynamicTask,
// start every timer in the scheduler's two registries. So the plan is:
//   - each registry entry (SCHEDULE_REGISTRY and DYNAMIC_SCHEDULE_REGISTRY), recorded under the row its wrapper
//     writes to (recordsUnder, registrySource.ts);
//   - each other site on the page's own list: a named site records under its instrumentCronJob name, an unnamed
//     site records nowhere and needs no lookup.
// Reading the page's list keeps the site count identical to the page's, so the run's totals can be compared with
// it directly. Read-only over a Reader; it never touches the platform.

import { recordsUnder, registryEntries, uninstrumentedAgents, type Recording } from '../inventory/registrySource.ts';
import type { Reader } from './registryReconciliation.ts';
import type { Gate, TimerRow } from './agentEnableDisableControl.ts';

export const SCAN_FILE = 'backend/src/data/platformOperations/timerScan.ts';
const SCHEDULER = 'backend/src/services/aiOpsScheduler.ts';
const ORCHESTRATOR = 'backend/src/services/aiOrchestrator.ts';

export class PlanError extends Error {
  readonly errorClass = 'ContractViolation';
}

export interface ScanSite { file: string; line: number; kind: 'cron' | 'interval'; schedule: string | null; reportsAs: string | null }

// Parses the page's generated list. Every entry must parse, or the plan would silently drop timers.
export function parseTimerScan(text: string): ScanSite[] {
  const re = /\{ file: "([^"]+)", line: (\d+), kind: "(cron|interval)", schedule: (null|"[^"]*"), reportsAs: (null|"[^"]*") \}/g;
  const sites = [...text.matchAll(re)].map((m) => ({
    file: m[1], line: Number(m[2]), kind: m[3] as ScanSite['kind'],
    schedule: m[4] === 'null' ? null : m[4].slice(1, -1), reportsAs: m[5] === 'null' ? null : m[5].slice(1, -1),
  }));
  const entries = (text.match(/\{ file: "/g) ?? []).length;
  if (entries === 0 || entries !== sites.length) throw new PlanError(`${SCAN_FILE}: ${entries} entries, ${sites.length} parsed; the list's shape has changed`);
  return sites;
}

export type PlanSource = 'registry' | 'named_site' | 'unnamed_site';
export interface PlannedTimer { timer: string; ref: string; source: PlanSource; how: Recording | 'instrumentCronJob' | 'none'; look_up: string | null; row: TimerRow }
export interface RunPlan {
  source_commit: string | null;
  page_sites: number;
  starter_sites: string[];
  timers: PlannedTimer[];
  look_ups: string[];
  counts: Record<PlanSource, number> & { timers: number; look_ups: number };
}

const GATE: Record<Recording, Gate> = {
  instrumentCronJob: 'instrument_cron_job', trackAgentRun: 'track_agent_run', runAgent: 'run_agent',
  own_row: 'own_check', director_gate: 'director_gate', unknown: 'unknown',
};

function registryTimer(e: ReturnType<typeof registryEntries>[number], orchestrator: string, uninstrumented: Set<string>): PlannedTimer {
  const rec = recordsUnder(e, orchestrator, uninstrumented);
  const ref = `${SCHEDULER}:${e.line}`;
  // A director's gate records on the entry's own name (workforce/directorActions.ts passes it to runDirectorWrite).
  const rowName = rec.how === 'director_gate' ? e.agentName : rec.row;
  // A wrapper that is not known, or a row that cannot be read from code, gets no lookup: the answer is cannot tell.
  const gate: Gate = rowName === null ? 'unknown' : GATE[rec.how];
  const look_up = gate === 'unknown' ? null : rowName;
  return { timer: e.agentName, ref, source: 'registry', how: rec.how, look_up, row: { timer: e.agentName, schedule: e.schedule, label: e.agentName, ref, gates: [{ gate, flag: rowName ?? e.agentName }] } };
}

function siteTimer(s: ScanSite): PlannedTimer {
  const ref = `${s.file}:${s.line}`;
  const schedule = s.schedule ?? 'not a literal';
  if (s.reportsAs === null) return { timer: ref, ref, source: 'unnamed_site', how: 'none', look_up: null, row: { timer: ref, schedule, label: ref, ref, gates: [] } };
  return { timer: s.reportsAs, ref, source: 'named_site', how: 'instrumentCronJob', look_up: s.reportsAs, row: { timer: s.reportsAs, schedule, label: s.reportsAs, ref, gates: [{ gate: 'instrument_cron_job', flag: s.reportsAs }] } };
}

export function task1RunPlan(r: Reader, commit: string | null): RunPlan {
  const scheduler = r.read(SCHEDULER);
  const orchestrator = r.read(ORCHESTRATOR);
  const sites = parseTimerScan(r.read(SCAN_FILE));
  // The registry's two starters: cron.schedule calls in the scheduler whose schedule is a variable.
  const starters = sites.filter((s) => s.file === SCHEDULER && s.schedule === null);
  if (starters.length !== 2) throw new PlanError(`expected the scheduler's 2 registry starter sites in ${SCAN_FILE}, found ${starters.length}`);
  const uninstrumented = uninstrumentedAgents(scheduler);
  const timers = [
    ...registryEntries(scheduler).map((e) => registryTimer(e, orchestrator, uninstrumented)),
    ...sites.filter((s) => !starters.includes(s)).map(siteTimer),
  ];
  const look_ups = [...new Set(timers.flatMap((t) => (t.look_up ? [t.look_up] : [])))].sort();
  const n = (src: PlanSource) => timers.filter((t) => t.source === src).length;
  return {
    source_commit: commit,
    page_sites: sites.length,
    starter_sites: starters.map((s) => `${s.file}:${s.line}`),
    timers,
    look_ups,
    counts: { timers: timers.length, registry: n('registry'), named_site: n('named_site'), unnamed_site: n('unnamed_site'), look_ups: look_ups.length },
  };
}
