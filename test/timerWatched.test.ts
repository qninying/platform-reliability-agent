import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isTimerWatched, notAScheduleCautions, confirmLiveSelection, fromToolOutput, ToolOutputError, type RegistryRead, type RegistryEntry, type ToolOutput } from '../src/capabilities/timerWatched.ts';
import type { TimerRow } from '../src/capabilities/agentEnableDisableControl.ts';

// Made-up timers and rows. Wiring follows the platform rules pinned in timerWatched.ts; no name, schedule or
// row here is a production fact, and none is from the private task 1 answer key.
const timer = (name: string, schedule: string, ref: string, gates: TimerRow['gates']): TimerRow => ({ timer: name, schedule, label: name, ref, gates });
const entry = (name: string, over: Partial<RegistryEntry> = {}): RegistryEntry => ({ id: `row-${name}`, agent_name: name, trigger_type: 'cron', enabled: true, schedule: '0 7 * * 1', ...over });
const read = (name: string, e: RegistryEntry | null, override: RegistryRead['override'] = null): RegistryRead => ({ row_name: name, read_at: '2026-12-09T15:00:00Z', source: 'example', entry: e, override });

const TIMERS: TimerRow[] = [
  timer('Alpha', '0 7 * * 1', 'sched.ts:10', [{ gate: 'run_agent', flag: 'Alpha' }]),
  timer('Bravo', '15 6 * * *', 'sched.ts:20', [{ gate: 'instrument_cron_job', flag: 'Bravo' }]),
  timer('Bravo', '30 6 * * *', 'sched.ts:21', [{ gate: 'instrument_cron_job', flag: 'Bravo' }]),
  timer('Charlie', '*/10 * * * *', 'server.ts:99', [{ gate: 'none', flag: null }]),
  timer('Delta', '0 * * * *', 'sched.ts:30', [{ gate: 'track_agent_run', flag: 'Delta' }]),
  timer('Echo', '0 1 * * *', 'sched.ts:40', [{ gate: 'director_gate', flag: 'EchoDirector' }]),
  timer('Foxtrot', '0 2 * * *', 'sched.ts:50', [{ gate: 'unknown', flag: 'Foxtrot' }]),
  timer('Golf', '5 * * * *', 'sched.ts:60', [{ gate: 'run_agent', flag: 'GolfAgent' }]),
];

test('acceptance: a cron, enabled row whose wrapper records every run is watched, and the answer cites the row it read', () => {
  const a = isTimerWatched('Alpha', TIMERS, read('Alpha', entry('Alpha')));
  assert.equal(a.verdict, 'watched');
  assert.equal(a.row_the_check_reads, 'Alpha');
  assert.deepEqual(a.cites.map((c) => c.id), ['row-Alpha']);
  assert.equal(a.facts_from, 'example');
});

test('acceptance: where an override differs from the registry, the answer names both and says which the check judges by', () => {
  const ov = { id: 'cfg-Alpha', agent_name: 'Alpha', enabled: true, schedule: '45 7 * * 1' };
  const a = isTimerWatched('Alpha', TIMERS, read('Alpha', entry('Alpha', { schedule: '45 6 * * 1' }), ov));
  assert.equal(a.verdict, 'watched');
  assert.equal(a.schedule.runs_on, '45 7 * * 1');
  assert.equal(a.schedule.runs_on_from, 'override');
  assert.match(a.schedule.says, /runs 45 7 \* \* 1 per override; registry says 45 6 \* \* 1/);
  assert.match(a.schedule.says, /the check judges lateness by the registry's 45 6 \* \* 1, not 45 7 \* \* 1/);
  assert.deepEqual(a.cites.map((c) => c.table), ['ai_agents', 'cron_schedule_configs']);
});

test('with no override, the answer says the timer runs on its code default and whether the registry agrees', () => {
  const a = isTimerWatched('Alpha', TIMERS, read('Alpha', entry('Alpha')));
  assert.equal(a.schedule.runs_on_from, 'code_default');
  assert.match(a.schedule.says, /runs 0 7 \* \* 1 per its code default; no override; registry says the same/);
  const b = isTimerWatched('Alpha', TIMERS, read('Alpha', entry('Alpha', { schedule: '0 8 * * 1' })));
  assert.match(b.schedule.says, /registry says 0 8 \* \* 1; the check judges lateness by the registry's 0 8 \* \* 1, not 0 7 \* \* 1/);
});

test('acceptance: a row that is not a cron trigger is not watched, with that reason, even though the row exists', () => {
  const a = isTimerWatched('Bravo', TIMERS, read('Bravo', entry('Bravo', { trigger_type: 'event_driven' })), 'sched.ts:20');
  assert.equal(a.verdict, 'not_watched');
  assert.equal(a.reason, 'not_a_cron_row');
});

test('timers that share one row are answered one at a time, and each answer says the row is shared', () => {
  const both = isTimerWatched('Bravo', TIMERS, read('Bravo', entry('Bravo')));
  assert.equal(both.verdict, 'cannot_tell');
  assert.equal(both.reason, 'timer_ambiguous');
  const one = isTimerWatched('Bravo', TIMERS, read('Bravo', entry('Bravo')), 'sched.ts:21');
  assert.equal(one.verdict, 'watched');
  assert.equal(one.ref, 'sched.ts:21');
  assert.ok(one.limits.some((l) => /2 timers share row Bravo/.test(l)));
});

test('acceptance: a timer whose runs land on no row is not watched, even when it fires often', () => {
  const a = isTimerWatched('Charlie', TIMERS, null);
  assert.equal(a.verdict, 'not_watched');
  assert.equal(a.reason, 'no_row_records_its_runs');
});

test('a row that does not exist, or is disabled, is not watched, and the two reasons stay apart', () => {
  assert.equal(isTimerWatched('Alpha', TIMERS, read('Alpha', null)).reason, 'no_registry_row');
  assert.equal(isTimerWatched('Alpha', TIMERS, read('Alpha', entry('Alpha', { enabled: false }))).reason, 'row_disabled');
});

test('a wrapper that writes counters only is watched for lateness only, and not at all when the row has no schedule', () => {
  const a = isTimerWatched('Delta', TIMERS, read('Delta', entry('Delta', { schedule: '0 * * * *' })));
  assert.equal(a.verdict, 'watched');
  assert.equal(a.reason, 'watched_lateness_only');
  const b = isTimerWatched('Delta', TIMERS, read('Delta', entry('Delta', { schedule: null })));
  assert.equal(b.verdict, 'not_watched');
  assert.equal(b.reason, 'check_can_judge_nothing');
});

test('a director gate records successes and skips only, so the check can never alert and a cron, enabled row does not make it watched', () => {
  const a = isTimerWatched('Echo', TIMERS, read('EchoDirector', entry('EchoDirector')));
  assert.equal(a.verdict, 'not_watched');
  assert.equal(a.reason, 'check_can_never_alert');
});

test('failure path: an unknown wrapper, a missing registry read, or a read of the wrong row is cannot tell, never a guess', () => {
  assert.equal(isTimerWatched('Foxtrot', TIMERS, read('Foxtrot', entry('Foxtrot'))).reason, 'wrapper_unknown');
  assert.equal(isTimerWatched('Alpha', TIMERS, null).reason, 'registry_not_read');
  // Golf's runs land on GolfAgent; a read of a row named Golf answers nothing about it.
  const w = isTimerWatched('Golf', TIMERS, read('Golf', entry('Golf')));
  assert.equal(w.verdict, 'cannot_tell');
  assert.equal(w.reason, 'registry_read_wrong_row');
});

test('boundary: a row with no timer in the source is cannot tell, and says nothing runs it', () => {
  const a = isTimerWatched('Hotel', TIMERS, read('Hotel', entry('Hotel')));
  assert.equal(a.verdict, 'cannot_tell');
  assert.equal(a.reason, 'no_timer_in_source');
  assert.match(a.says, /nothing runs/);
  assert.equal(isTimerWatched('Hotel', [], null).reason, 'no_timer_in_source');
});

test('an override that switches the timer off is named as a limit; the row the check reads decides the verdict', () => {
  const ov = { id: 'cfg-Alpha', agent_name: 'Alpha', enabled: false, schedule: null };
  const a = isTimerWatched('Alpha', TIMERS, read('Alpha', entry('Alpha'), ov));
  assert.equal(a.verdict, 'watched');
  assert.ok(a.limits.some((l) => /switches this timer off/.test(l)));
  assert.equal(a.schedule.runs_on, null);
  assert.equal(a.schedule.runs_on_from, 'switched_off');
});

test('idempotency: the same inputs give the same answer twice, and the inputs are not changed', () => {
  const r = read('Alpha', entry('Alpha'));
  const before = JSON.stringify({ TIMERS, r });
  assert.deepEqual(isTimerWatched('Alpha', TIMERS, r), isTimerWatched('Alpha', TIMERS, r));
  assert.equal(JSON.stringify({ TIMERS, r }), before);
});

test('live check: a source whose selection is no longer trigger_type cron and enabled true is an error', () => {
  const consts = 'const RECENT_RUN_SAMPLE_SIZE = 10;\nconst MIN_SAMPLE_SIZE = 5;\nconst ERROR_RATE_WARNING_PERCENT = 50;\nconst ERROR_RATE_CRITICAL_PERCENT = 80;\nconst MISSED_RUN_WARNING_MULTIPLIER = 2;\nconst MISSED_RUN_CRITICAL_MULTIPLIER = 4;\n';
  assert.doesNotThrow(() => confirmLiveSelection(consts + "AiAgent.findAll({\n    where: { trigger_type: 'cron', enabled: true },\n  });"));
  assert.throws(() => confirmLiveSelection(consts + "AiAgent.findAll({ where: { enabled: true } });"), /no longer selects/);
});

// Tool 1 answers in the shape its handler declares; names and ids are made up.
const okOut = (over: Record<string, unknown> = {}): ToolOutput => ({
  status: 'ok', checked_at: '2026-12-13T15:00:00.000Z', timer_name: 'Alpha', agent_name: 'Alpha', registry_schedule: '45 6 * * 1',
  enabled: true, trigger_type: 'cron', override_schedule: '45 7 * * 1', override_enabled: true, override_filed_as: null,
  schedules_differ: true, read_rows: { ai_agents_id: 'a-1', cron_schedule_configs_id: 'c-1' }, note: null, judgment: 'a person decides',
  ...over,
} as ToolOutput);

test('acceptance on the tool: an ok answer becomes the rows it read, and the verdict cites both row ids', () => {
  const r = fromToolOutput('Alpha', okOut(), 'production', 'unused');
  assert.equal(r.read_at, '2026-12-13T15:00:00.000Z');
  assert.deepEqual(r.entry, { id: 'a-1', agent_name: 'Alpha', trigger_type: 'cron', enabled: true, schedule: '45 6 * * 1' });
  assert.deepEqual(r.override, { id: 'c-1', agent_name: 'Alpha', enabled: true, schedule: '45 7 * * 1' });
  const a = isTimerWatched('Alpha', TIMERS, r);
  assert.equal(a.verdict, 'watched');
  assert.equal(a.facts_from, 'production');
  assert.deepEqual(a.cites.map((c) => c.id), ['a-1', 'c-1']);
  assert.match(a.schedule.says, /runs 45 7 \* \* 1 per override; registry says 45 6 \* \* 1/);
});

test('the tool: "none" means no override, and an override filed under the scheduler\'s name keeps that name', () => {
  const none = fromToolOutput('Alpha', okOut({ override_schedule: 'none', override_enabled: null, read_rows: { ai_agents_id: 'a-1', cron_schedule_configs_id: null } }), 'production', 'x');
  assert.equal(none.override, null);
  const filed = fromToolOutput('Alpha', okOut({ override_filed_as: 'Alp' }), 'production', 'x');
  assert.equal(filed.override!.agent_name, 'Alp');
});

test('the tool: not found is no registry row; ambiguous and a failed read are cannot tell, never a guess', () => {
  const nf = fromToolOutput('Alpha', { status: 'not_found', checked_at: '2026-12-13T15:00:00.000Z', timer_name: 'Alpha', did_you_mean: [], note: 'n' }, 'production', 'x');
  assert.equal(isTimerWatched('Alpha', TIMERS, nf).reason, 'no_registry_row');
  const amb = fromToolOutput('Alpha', { status: 'ambiguous', checked_at: '2026-12-13T15:00:00.000Z', timer_name: 'Alpha', ai_agents_ids: ['a-1', 'a-2'], note: '2 registry rows share the name Alpha' }, 'production', 'x');
  assert.equal(isTimerWatched('Alpha', TIMERS, amb).reason, 'registry_ambiguous');
  const err = fromToolOutput('Alpha', { error: 'Tool execution failed', message: 'The timer registry could not be read right now.' }, 'production', '2026-12-13T16:00:00.000Z');
  const e = isTimerWatched('Alpha', TIMERS, err);
  assert.equal(e.reason, 'registry_not_read');
  assert.match(e.says, /could not be read right now/);
});

test('the tool: a row with no trigger type is cannot tell, and an answer in another shape is a contract error', () => {
  const r = fromToolOutput('Alpha', okOut({ trigger_type: null }), 'production', 'x');
  assert.equal(isTimerWatched('Alpha', TIMERS, r).reason, 'row_trigger_unknown');
  assert.throws(() => fromToolOutput('Alpha', { status: 'ok' } as unknown as ToolOutput, 'production', 'x'), ToolOutputError);
});

test('never-run rule: a watched answer with a schedule says lateness needs a recorded last run; no schedule, no such limit', () => {
  for (const name of ['Alpha', 'Delta']) {
    const a = isTimerWatched(name, TIMERS, read(name, entry(name)));
    assert.equal(a.verdict, 'watched', name);
    assert.ok(a.limits.some((l) => /never run cannot be caught late until it runs once/.test(l)), name);
  }
  const none = isTimerWatched('Alpha', TIMERS, read('Alpha', entry('Alpha', { schedule: null })));
  assert.ok(!none.limits.some((l) => /never run/.test(l)));
});

// Task 1 key item 7 (K.D. 28 Dec): a fast loop in a hand-run script gets a caution that it may not be a schedule.
// Made-up sites shaped like the generated timer list; the verdict must not change.
test('a sub-second loop in a script keeps its verdict and carries both not-a-schedule cautions', () => {
  const ref = 'backend/src/scripts/drill/exampleDrill.ts:12';
  const a = isTimerWatched(ref, [timer(ref, '50 ms', ref, [])], null);
  assert.equal(a.verdict, 'not_watched');
  assert.equal(a.reason, 'no_row_records_its_runs');
  assert.equal(a.limits.length, 2);
  assert.match(a.limits[0], /script a person runs by hand/);
  assert.match(a.limits[1], /every 50 ms.*not a schedule/);
});

test('a one-minute interval in a service is a real monitor and gets no not-a-schedule caution', () => {
  const ref = 'backend/src/services/exampleMonitor.ts:30';
  const a = isTimerWatched(ref, [timer(ref, '60000 ms', ref, [])], null);
  assert.equal(a.verdict, 'not_watched');
  assert.deepEqual(a.limits, []);
});

test('boundaries: 999 ms is cautioned, 1000 ms is not, and a cron or non-literal schedule never is', () => {
  const at = (schedule: string) => notAScheduleCautions({ schedule, ref: 'backend/src/services/x.ts:1' });
  assert.equal(at('999 ms').length, 1);
  assert.deepEqual(at('1000 ms'), []);
  assert.deepEqual(at('*/5 * * * *'), []);
  assert.deepEqual(at('not a literal'), []);
  assert.deepEqual(at(''), []);
});

test('a script site with a cron schedule still gets the hand-run caution, and the caution is the same on a second call', () => {
  const t = { schedule: '0 3 * * *', ref: 'backend/src/scripts/nightly.ts:5' };
  const first = notAScheduleCautions(t);
  assert.equal(first.length, 1);
  assert.deepEqual(notAScheduleCautions(t), first);
});
