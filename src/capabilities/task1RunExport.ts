// Task 1 hand runs: turns saved tool 1 runs back into Ellis's reads, so no result is typed by hand.
//
// Each hand run of read_timer_registry_entry is stored on the platform with its full result, and every
// result names the timer it was asked about (timer_name). The run list
// (GET /api/admin/agents/:id/domain-tools/read_timer_registry_entry/runs?limit=100) returns the newest 100,
// with no way to page back, so a sitting of more than 100 runs is saved in several exports taken during
// the sitting. This module joins those exports, keeps only the runs of this sitting (at or after `since`),
// and pairs each lookup in the run plan with exactly one run.
//
// Failure modes it reports, never hides:
// - a lookup with no run (missing): it must be run again;
// - a lookup run more than once (duplicates): the newest run is used and every run id is listed;
// - a run whose result names no timer (unattributed: the tool refused the input), by run id;
// - a run for a name the plan does not look up (off_plan: usually a typo), by run id and name;
// - a full export (100 runs) that does not reach back to `since` or overlap an older export (possible_gap):
//   runs between the exports may be missing from every file, so the sitting is not complete.
// It reads only the exports given to it and writes nothing.
import type { ToolOutput } from './timerWatched.ts';

export const TOOL = 'read_timer_registry_entry';
export const LIST_CAP = 100;

export class ExportError extends Error {
  readonly errorClass = 'ContractViolation';
}

export interface SavedRun { id: string; tool_name: string; ok: boolean; created_at: string; result: unknown; run_by: { kind: string; identity: string } }
export interface RunLogLine { look_up: string; run_id: string; created_at: string; ok: boolean; status: string }
export interface Collected {
  since: string;
  runs_in_sitting: number;
  reads: Record<string, ToolOutput>;
  run_log: RunLogLine[];
  missing: string[];
  duplicates: { look_up: string; run_ids: string[]; used: string }[];
  unattributed: string[];
  off_plan: { run_id: string; timer_name: string }[];
  possible_gap: string[];
  complete: boolean;
}

function runsOf(exp: unknown, label: string): SavedRun[] {
  const runs = (exp as { runs?: unknown })?.runs;
  if (!Array.isArray(runs)) throw new ExportError(`${label}: not a run list (expected { "runs": [...] } as the run list returns it)`);
  return runs.map((r, i) => {
    const x = r as Partial<SavedRun>;
    if (typeof x?.id !== 'string' || typeof x.tool_name !== 'string' || typeof x.created_at !== 'string' || Number.isNaN(Date.parse(x.created_at))) {
      throw new ExportError(`${label}: run ${i} is missing its id, tool_name or created_at`);
    }
    return x as SavedRun;
  });
}

const timerOf = (result: unknown): string | null => {
  const t = (result as { timer_name?: unknown } | null)?.timer_name;
  return typeof t === 'string' && t ? t : null;
};
const statusOf = (result: unknown): string => {
  const s = (result as { status?: unknown; error?: unknown } | null);
  return typeof s?.status === 'string' ? s.status : typeof s?.error === 'string' ? `error:${s.error}` : 'unknown';
};

/** Pure. `exports` are the run lists as saved, in any order; `lookUps` are the plan's lookups. */
export function collectRuns(exports: { label: string; body: unknown }[], lookUps: string[], since: string): Collected {
  const sinceMs = Date.parse(since);
  if (Number.isNaN(sinceMs)) throw new ExportError(`since is not a time: ${since}`);
  if (!exports.length) throw new ExportError('no exports given');

  const perExport = exports.map((e) => ({ label: e.label, runs: runsOf(e.body, e.label) }));
  const byId = new Map<string, SavedRun>();
  for (const e of perExport) for (const r of e.runs) if (r.tool_name === TOOL) byId.set(r.id, r);

  // A full export only proves completeness if its oldest run reaches back to the sitting's start, or to a
  // run that an older export also holds (the two overlap, so nothing fell between them).
  const possible_gap: string[] = [];
  for (const e of perExport) {
    if (e.runs.length < LIST_CAP) continue;
    const oldest = e.runs.reduce((a, b) => (Date.parse(a.created_at) <= Date.parse(b.created_at) ? a : b));
    const reachesStart = Date.parse(oldest.created_at) <= sinceMs;
    const overlaps = perExport.some((o) => o !== e && o.runs.some((r) => r.id === oldest.id)
      && o.runs.some((r) => Date.parse(r.created_at) < Date.parse(oldest.created_at)));
    if (!reachesStart && !overlaps) possible_gap.push(e.label);
  }

  const sitting = [...byId.values()].filter((r) => Date.parse(r.created_at) >= sinceMs)
    .sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at) || a.id.localeCompare(b.id));
  const wanted = new Set(lookUps);
  const byLookUp = new Map<string, SavedRun[]>();
  const unattributed: string[] = [];
  const off_plan: { run_id: string; timer_name: string }[] = [];
  for (const r of sitting) {
    const t = timerOf(r.result);
    if (!t) { unattributed.push(r.id); continue; }
    if (!wanted.has(t)) { off_plan.push({ run_id: r.id, timer_name: t }); continue; }
    byLookUp.set(t, [...(byLookUp.get(t) ?? []), r]);
  }

  const reads: Record<string, ToolOutput> = {};
  const run_log: RunLogLine[] = [];
  const duplicates: Collected['duplicates'] = [];
  for (const l of [...lookUps].sort()) {
    const runs = byLookUp.get(l);
    if (!runs) continue;
    const used = runs[runs.length - 1];
    if (runs.length > 1) duplicates.push({ look_up: l, run_ids: runs.map((r) => r.id), used: used.id });
    reads[l] = used.result as ToolOutput;
    run_log.push({ look_up: l, run_id: used.id, created_at: used.created_at, ok: used.ok, status: statusOf(used.result) });
  }
  const missing = lookUps.filter((l) => !byLookUp.has(l)).sort();
  return {
    since, runs_in_sitting: sitting.length, reads, run_log, missing, duplicates, unattributed, off_plan, possible_gap,
    complete: missing.length === 0 && possible_gap.length === 0,
  };
}
