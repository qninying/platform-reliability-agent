// Ellis task 1 (agreed with K.D., 2026-12-08): "is this timer watched?"
// One timer in, one answer out: watched, not watched with the reason, or cannot tell. "Watched" means the
// platform's 15-minute cron health check covers the runs of this timer. Every answer names the schedule the
// timer runs on (the production override where one exists, else the registry entry, and both when they
// differ), the schedule the check judges lateness by, and the rows it was decided from. Read-only: it never
// writes, alerts or proposes a row.
//
// Platform behaviour this rests on (platform repo, commit f98d842, 2026-12-08):
// - The check reads only ai_agents rows with trigger_type 'cron' and enabled true
//   (services/cronHealthAlertService.ts:144). A timer whose runs land on no such row is invisible to it.
// - Lateness is judged by the row's own schedule field (cronHealthAlertService.ts:161), not by the schedule
//   the timer actually runs on.
// - A cron_schedule_configs row overrides every registration under its agent_name, and an override with
//   enabled false switches the timer off (aiOpsScheduler.ts:785-787 and the !enabled branch below it).
// - What a run leaves on the row depends on its wrapper (see cronHealthAlerting.ts): runAgent,
//   instrumentCronJob and a job's own check write last_run_at and one activity row per run; trackAgentRun
//   writes last_run_at and counters only; a workforce director's gate (workforce/workforceAgentRuntime.ts,
//   runDirectorWrite) writes an activity row for a success or a skip but none for a failure, and never sets
//   last_run_at, so the check reads its row yet can never alert on it (verified at platform dd1183c7,
//   2026-12-14); a timer with no wrapper writes nothing the check reads.
//
// - Three schedules, kept apart: the code default a timer is registered with (SCHEDULE_REGISTRY), the registry
//   row's schedule (ai_agents.schedule, what the check judges by, and what tool 1 and K.D. call "registry"),
//   and the override (cron_schedule_configs.active_schedule, what the timer actually runs on when present).
//
// The registry facts come from tool 1, read_timer_registry_entry (approved by K.D. 2026-12-08, built in
// platform session CC-20261210-b9e0: agentDomain/scaffold/read_timer_registry_entry/*.handler.ts). Its answer
// is converted by fromToolOutput below. The timer itself comes from the source inventory.

import type { Citation } from './orchestrationHealthWatch.ts';
import type { Gate, TimerRow } from './agentEnableDisableControl.ts';
import { readLiveThresholds } from './cronHealthAlerting.ts';

export const PINNED_AT = 'cronHealthAlertService.ts:144,161 and aiOpsScheduler.ts:785-787 at f98d842';

export interface RegistryEntry { id: string; agent_name: string; trigger_type: string | null; enabled: boolean; schedule: string | null }
export interface ScheduleOverride { id: string; agent_name: string; enabled: boolean; schedule: string | null }

// What tool 1 returned for one row name. `read_at` and `source` say where the facts came from, so an answer
// built on example records can never be read as a production answer.
export interface RegistryRead {
  row_name: string;
  read_at: string;
  source: 'production' | 'example';
  entry: RegistryEntry | null;
  override: ScheduleOverride | null;
  // Set when the tool could not give one answer: two registry rows share the name, or the read failed.
  problem?: { kind: 'ambiguous' | 'read_failed'; note: string };
}

// Tool 1's output, as its handler declares it (ReadTimerRegistryEntryOutput). A change to that shape must
// fail here, never be read loosely.
export type ToolOutput =
  | {
    status: 'ok'; checked_at: string; timer_name: string; agent_name: string | null; registry_schedule: string | null;
    enabled: boolean | null; trigger_type: string | null; override_schedule: string; override_enabled: boolean | null;
    override_filed_as: string | null; schedules_differ: boolean;
    read_rows: { ai_agents_id: string | null; cron_schedule_configs_id: string | null }; note: string | null; judgment: string;
  }
  | { status: 'not_found'; checked_at: string; timer_name: string; did_you_mean: string[]; note: string }
  | { status: 'ambiguous'; checked_at: string; timer_name: string; ai_agents_ids: string[]; note: string }
  | { error: string; message: string };

export class ToolOutputError extends Error {
  readonly errorClass = 'ContractViolation';
}

// Converts one tool 1 answer into the registry read this capability judges from. `asked` is the row name
// that was looked up; `readAt` is used only when the tool gave no time of its own (an error answer).
export function fromToolOutput(asked: string, out: ToolOutput, source: RegistryRead['source'], readAt: string): RegistryRead {
  if ('error' in out) return { row_name: asked, read_at: readAt, source, entry: null, override: null, problem: { kind: 'read_failed', note: `${out.error}: ${out.message}` } };
  if (out.status === 'ambiguous') return { row_name: asked, read_at: out.checked_at, source, entry: null, override: null, problem: { kind: 'ambiguous', note: out.note } };
  if (out.status === 'not_found') return { row_name: asked, read_at: out.checked_at, source, entry: null, override: null };
  if (out.status !== 'ok' || typeof out.override_schedule !== 'string' || !out.read_rows) throw new ToolOutputError(`tool 1 answer for ${asked} is not in the shape this capability reads`);
  const r = out.read_rows;
  const entry: RegistryEntry | null = r.ai_agents_id && out.agent_name
    ? { id: r.ai_agents_id, agent_name: out.agent_name, trigger_type: out.trigger_type, enabled: out.enabled === true, schedule: out.registry_schedule }
    : null;
  const override: ScheduleOverride | null = r.cron_schedule_configs_id
    ? { id: r.cron_schedule_configs_id, agent_name: out.override_filed_as ?? out.agent_name ?? out.timer_name, enabled: out.override_enabled === true, schedule: out.override_schedule === 'none' ? null : out.override_schedule }
    : null;
  return { row_name: asked, read_at: out.checked_at, source, entry, override };
}

export type Verdict = 'watched' | 'not_watched' | 'cannot_tell';
export type Reason =
  | 'watched'
  | 'watched_lateness_only'
  | 'no_row_records_its_runs'
  | 'no_registry_row'
  | 'row_disabled'
  | 'not_a_cron_row'
  | 'wrapper_records_nothing'
  | 'check_can_never_alert'
  | 'wrapper_unknown'
  | 'registry_not_read'
  | 'registry_ambiguous'
  | 'row_trigger_unknown'
  | 'registry_read_wrong_row'
  | 'no_timer_in_source'
  | 'timer_ambiguous'
  | 'check_can_judge_nothing';

export interface ScheduleView {
  runs_on: string | null;
  runs_on_from: 'override' | 'code_default' | 'switched_off' | null;
  code_default: string | null;
  registry: string | null;
  override: string | null;
  check_judges_by: string | null;
  says: string;
}

export interface WatchedAnswer {
  timer: string;
  ref: string | null;
  verdict: Verdict;
  reason: Reason;
  says: string;
  row_the_check_reads: string | null;
  schedule: ScheduleView;
  limits: string[];
  cites: Array<Citation | { table: 'cron_schedule_configs'; id: string; fields: string[] }>;
  facts_from: 'production' | 'example' | null;
  read_at: string | null;
  pinned_at: string;
}

type Recording = 'per_run' | 'counters_only' | 'success_and_skip_only' | 'nothing' | 'unknown';
const RECORDS: Record<Gate, Recording> = {
  run_agent: 'per_run', instrument_cron_job: 'per_run', own_check: 'per_run',
  track_agent_run: 'counters_only', director_gate: 'success_and_skip_only', none: 'nothing', unknown: 'unknown',
};

// Confirms against live platform source that the check still selects what this answer assumes. A changed
// selection is an error, never a silent fall back (decision 003).
export function confirmLiveSelection(cronHealthAlertServiceSource: string): void {
  readLiveThresholds(cronHealthAlertServiceSource);
}

// The row a timer's runs land on: the first gate that names a row. Later gates sit inside the run.
function rowOf(t: TimerRow): { name: string; gate: Gate } | null {
  const g = t.gates.find((x) => x.flag !== null);
  return g ? { name: g.flag as string, gate: g.gate } : null;
}

function scheduleView(codeDefault: string | null, read: RegistryRead | null): ScheduleView {
  const ov = read?.override ?? null;
  const override = ov?.schedule ?? null;
  const registry = read?.entry?.schedule ?? null;
  const off = !!ov && !ov.enabled;
  const runs_on = off ? null : override ?? codeDefault;
  const runs_on_from = off ? 'switched_off' : override ? 'override' : codeDefault ? 'code_default' : null;
  const reg = registry === null ? 'the registry row has no schedule' : registry === runs_on ? 'registry says the same' : `registry says ${registry}`;
  const parts: string[] = [];
  if (off) parts.push('switched off by its override, so it does not run');
  else if (override) parts.push(`runs ${override} per override; ${read?.entry ? reg : 'no registry row'}`);
  else if (codeDefault) parts.push(`runs ${codeDefault} per its code default; no override; ${read?.entry ? reg : 'no registry row'}`);
  else parts.push('no schedule in the code or an override');
  if (read?.entry) {
    if (!registry) parts.push('the check has no schedule to judge lateness by');
    else if (runs_on && registry !== runs_on) parts.push(`the check judges lateness by the registry's ${registry}, not ${runs_on}`);
  }
  return { runs_on, runs_on_from, code_default: codeDefault, registry, override, check_judges_by: read?.entry ? registry : null, says: parts.join('; ') };
}

function cite(read: RegistryRead | null): WatchedAnswer['cites'] {
  const out: WatchedAnswer['cites'] = [];
  if (read?.entry) out.push({ table: 'ai_agents', id: read.entry.id, fields: ['agent_name', 'trigger_type', 'enabled', 'schedule'] });
  if (read?.override) out.push({ table: 'cron_schedule_configs', id: read.override.id, fields: ['agent_name', 'enabled', 'schedule'] });
  return out;
}

// Cautions for a site that may not be a schedule at all (task 1 key item 7, K.D. 28 Dec: the rollback drill's
// 50 ms loop). The verdict never changes; the caution sits in `limits` so the count is not silently altered.
// Two signs, read from the source inventory only: the site is in backend/src/scripts/ (scripts a person runs by
// hand, so the loop repeats only while that script runs), or it repeats faster than once a second (a test or
// load loop; no scheduled job runs that often). A one-minute interval in a service is a real monitor and is
// not flagged.
const SCRIPTS_DIR = 'backend/src/scripts/';
const SUB_SECOND_MS = 1000;
export function notAScheduleCautions(t: Pick<TimerRow, 'schedule' | 'ref'>): string[] {
  const out: string[] = [];
  if (t.ref.startsWith(SCRIPTS_DIR)) out.push(`this site is in a script a person runs by hand (${SCRIPTS_DIR}), so it repeats only while that script runs; it is likely not a scheduled job`);
  const ms = /^(\d+) ms$/.exec(t.schedule);
  if (ms && Number(ms[1]) < SUB_SECOND_MS) out.push(`it repeats every ${ms[1]} ms, faster than any scheduled job runs; it is likely a test or load loop, not a schedule`);
  return out;
}

// Answers task 1 for one timer. `timers` is every timer the source inventory found under this name (one row
// can carry several timers, so a name alone is not a timer); `ref` picks one when there are several.
export function isTimerWatched(name: string, timers: TimerRow[], read: RegistryRead | null, ref?: string): WatchedAnswer {
  const mine = timers.filter((t) => t.timer === name && (ref === undefined || t.ref === ref));
  const base = (t: TimerRow | null) => ({
    timer: name, ref: t?.ref ?? ref ?? null, facts_from: read?.source ?? null, read_at: read?.read_at ?? null, pinned_at: PINNED_AT,
  });
  const answer = (t: TimerRow | null, verdict: Verdict, reason: Reason, says: string, row: string | null, limits: string[] = []): WatchedAnswer => ({
    ...base(t), verdict, reason, says, row_the_check_reads: row, schedule: scheduleView(t?.schedule ?? null, read),
    limits: [...(t ? notAScheduleCautions(t) : []), ...limits], cites: cite(read),
  });

  if (mine.length === 0) {
    return answer(null, 'cannot_tell', 'no_timer_in_source',
      read?.entry ? `no timer in the source fires ${name}; its row exists, so the check reads a row that nothing runs` : `no timer named ${name} in the source`, read?.entry?.agent_name ?? null);
  }
  if (mine.length > 1) {
    return answer(null, 'cannot_tell', 'timer_ambiguous', `${mine.length} timers fire as ${name} (${mine.map((t) => t.ref).join(', ')}); name one`, null);
  }
  const t = mine[0];
  const row = rowOf(t);
  if (!row) return answer(t, 'not_watched', 'no_row_records_its_runs', 'not watched: no registry row records its runs, so the check never sees it', null);
  // How the run is recorded decides everything below; when that is not known, no registry read can settle it.
  if (RECORDS[row.gate] === 'unknown') return answer(t, 'cannot_tell', 'wrapper_unknown', 'cannot tell: how this timer\'s wrapper records a run is not known', row.name);
  if (!read || read.problem?.kind === 'read_failed') return answer(t, 'cannot_tell', 'registry_not_read', `cannot tell: the registry was not read for row ${row.name}${read?.problem ? ` (${read.problem.note})` : ''}`, row.name);
  if (read.problem?.kind === 'ambiguous') return answer(t, 'cannot_tell', 'registry_ambiguous', `cannot tell: ${read.problem.note}`, row.name);
  if (read.row_name !== row.name || (read.entry && read.entry.agent_name !== row.name)) {
    return answer(t, 'cannot_tell', 'registry_read_wrong_row', `cannot tell: this timer's runs land on row ${row.name}, but the registry read was for ${read.entry?.agent_name ?? read.row_name}`, row.name);
  }

  const limits: string[] = [];
  const sharing = timers.filter((x) => x !== t && rowOf(x)?.name === row.name);
  if (sharing.length) limits.push(`${sharing.length + 1} timers share row ${row.name} (${[t, ...sharing].map((x) => x.ref).join(', ')}), so their runs pool on one row`);
  if (read.override && !read.override.enabled) limits.push('the override switches this timer off, so it does not run at all');

  if (!read.entry) return answer(t, 'not_watched', 'no_registry_row', `not watched: there is no ai_agents row ${row.name}`, row.name, limits);
  if (read.entry.trigger_type === null) return answer(t, 'cannot_tell', 'row_trigger_unknown', `cannot tell: row ${row.name} records no trigger type`, row.name, limits);
  if (read.entry.trigger_type !== 'cron') return answer(t, 'not_watched', 'not_a_cron_row', `not watched: row ${row.name} is ${read.entry.trigger_type}, not cron, so the check skips it`, row.name, limits);
  if (!read.entry.enabled) return answer(t, 'not_watched', 'row_disabled', `not watched: row ${row.name} is disabled, so the check skips it`, row.name, limits);

  const rec = RECORDS[row.gate];
  if (rec === 'unknown') return answer(t, 'cannot_tell', 'wrapper_unknown', 'cannot tell: how this timer\'s wrapper records a run is not known', row.name, limits);
  if (rec === 'success_and_skip_only') {
    return answer(t, 'not_watched', 'check_can_never_alert', `not watched: the check reads row ${row.name}, but this timer's wrapper records successes and skips only, never a failure, and never sets the last run time, so the check can never raise an alert for it`, row.name, limits);
  }
  if (rec === 'nothing') return answer(t, 'not_watched', 'wrapper_records_nothing', `not watched: the check reads row ${row.name}, but this timer's wrapper writes nothing it reads`, row.name, limits);
  if (rec === 'counters_only' && !read.entry.schedule) {
    return answer(t, 'not_watched', 'check_can_judge_nothing', `not watched: the check reads row ${row.name}, but the row has no schedule and this timer's wrapper writes no activity rows, so there is nothing it can judge`, row.name, limits);
  }
  if (!read.entry.schedule) limits.push('the row has no schedule, so the check can judge errors but never lateness');
  // Never-run rule: lateness is judged only from a recorded last run (cronHealthAlertService.ts:90) and errors only
  // from 5+ activity rows (:48, :60). Tool 1 does not return last_run_at, so a watched answer is coverage, stated as such.
  if (read.entry.schedule) limits.push('lateness is judged only from a recorded last run, which these rows do not show: a timer that has never run cannot be caught late until it runs once (task 2 reads runs)');
  if (rec === 'counters_only') {
    limits.push('its wrapper writes no activity rows, so the check can judge lateness but not errors');
    return answer(t, 'watched', 'watched_lateness_only', `watched, for lateness only, through row ${row.name}`, row.name, limits);
  }
  return answer(t, 'watched', 'watched', `watched through row ${row.name}`, row.name, limits);
}
