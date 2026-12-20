import { test } from 'node:test';
import assert from 'node:assert/strict';
import { collectRuns, ExportError, LIST_CAP, TOOL } from '../src/capabilities/task1RunExport.ts';

// Made-up runs in the shape the platform's run list returns. Names are invented, not answer-key timers.
const SINCE = '2026-01-05T15:00:00.000Z';
const at = (min: number) => new Date(Date.parse(SINCE) + min * 60_000).toISOString();
const ok = (timer: string) => ({ status: 'ok', checked_at: 'x', timer_name: timer, agent_name: timer, registry_schedule: '0 * * * *', enabled: true,
  trigger_type: 'cron', override_schedule: 'none', override_enabled: null, override_filed_as: null, schedules_differ: false,
  read_rows: { ai_agents_id: `id-${timer}`, cron_schedule_configs_id: null }, note: null, judgment: 'j' });
const run = (id: string, min: number, result: unknown, tool = TOOL) =>
  ({ id, tool_name: tool, ok: true, created_at: at(min), result, run_by: { kind: 'human', identity: 'builder' } });
const list = (...runs: ReturnType<typeof run>[]) => ({ runs: [...runs].reverse() }); // newest first, as the list returns
const LOOKUPS = ['AlphaJob', 'BetaJob', 'GammaJob'];

test('happy path: each lookup gets its one run, the run log pairs run id with lookup, and the sitting is complete', () => {
  const c = collectRuns([{ label: 'a', body: list(run('r1', 1, ok('AlphaJob')), run('r2', 2, ok('BetaJob')), run('r3', 3, ok('GammaJob'))) }], LOOKUPS, SINCE);
  assert.equal(c.complete, true);
  assert.deepEqual(Object.keys(c.reads).sort(), LOOKUPS);
  assert.equal((c.reads.BetaJob as { timer_name: string }).timer_name, 'BetaJob');
  assert.deepEqual(c.run_log.map((l) => [l.look_up, l.run_id, l.status]), [['AlphaJob', 'r1', 'ok'], ['BetaJob', 'r2', 'ok'], ['GammaJob', 'r3', 'ok']]);
  assert.deepEqual([c.missing, c.duplicates, c.unattributed, c.off_plan, c.possible_gap], [[], [], [], [], []]);
});

test('runs before the sitting (earlier checks) and other tools are left out', () => {
  const c = collectRuns([{ label: 'a', body: list(run('old', -60, ok('AlphaJob')), run('other', 1, ok('BetaJob'), 'some_other_tool'), run('r1', 2, ok('AlphaJob'))) }], LOOKUPS, SINCE);
  assert.equal(c.runs_in_sitting, 1);
  assert.equal(c.run_log[0].run_id, 'r1');
  assert.deepEqual(c.missing, ['BetaJob', 'GammaJob']);
  assert.equal(c.complete, false);
});

test('failure paths: a refused input, a typo and a repeat are each reported by run id, never silently used', () => {
  const c = collectRuns([{ label: 'a', body: list(
    run('r1', 1, ok('AlphaJob')), run('r2', 2, { error: 'ValidationError', message: 'bad name' }),
    run('r3', 3, { status: 'not_found', checked_at: 'x', timer_name: 'BetaJb', did_you_mean: ['BetaJob'], note: 'n' }),
    run('r4', 4, ok('AlphaJob')),
  ) }], LOOKUPS, SINCE);
  assert.deepEqual(c.unattributed, ['r2']);
  assert.deepEqual(c.off_plan, [{ run_id: 'r3', timer_name: 'BetaJb' }]);
  assert.deepEqual(c.duplicates, [{ look_up: 'AlphaJob', run_ids: ['r1', 'r4'], used: 'r4' }]);
  assert.deepEqual(c.missing, ['BetaJob', 'GammaJob']);
});

test('a not_found result for a planned name is a real answer and is kept', () => {
  const nf = { status: 'not_found', checked_at: 'x', timer_name: 'GammaJob', did_you_mean: [], note: 'n' };
  const c = collectRuns([{ label: 'a', body: list(run('r1', 1, nf)) }], ['GammaJob'], SINCE);
  assert.equal(c.complete, true);
  assert.equal(c.run_log[0].status, 'not_found');
});

const many = (prefix: string, from: number, n: number) => Array.from({ length: n }, (_, i) => run(`${prefix}${from + i}`, from + i, ok(`Job${from + i}`)));

test('boundary: a full export that does not reach the sitting start or overlap an older export is a possible gap', () => {
  const names = Array.from({ length: 250 }, (_, i) => `Job${i + 1}`);
  const newest = list(...many('r', 151, LIST_CAP)); // runs 151..250; runs 1..150 not in any file
  const oldest = list(run('old', -60, ok('Job1')), ...many('r', 1, LIST_CAP - 1)); // reaches back; runs 1..99. Runs 100..150 fell between the two exports
  const c = collectRuns([{ label: 'old.json', body: oldest }, { label: 'new.json', body: newest }], names, SINCE);
  assert.deepEqual(c.possible_gap, ['new.json']);
  assert.equal(c.missing.length, 51);
  assert.equal(c.complete, false);
});

test('boundary: a full first export that reaches back before the sitting and an overlapping second join without gaps or double counting', () => {
  const names = Array.from({ length: 180 }, (_, i) => `Job${i + 1}`);
  const first = list(run('old', -60, ok('Job1')), ...many('r', 1, LIST_CAP - 1)); // an earlier check + runs 1..99: reaches back past the start
  const second = list(...many('r', 81, LIST_CAP)); // 81..180, overlaps 81..99
  const c = collectRuns([{ label: 'b', body: second }, { label: 'a', body: first }], names, SINCE);
  assert.deepEqual(c.possible_gap, []);
  assert.equal(c.runs_in_sitting, 180);
  assert.deepEqual(c.duplicates, []);
  assert.equal(c.complete, true);
});

test('malformed input throws: not a run list, a run with no id, a bad since, no exports', () => {
  assert.throws(() => collectRuns([{ label: 'x', body: [] }], LOOKUPS, SINCE), ExportError);
  assert.throws(() => collectRuns([{ label: 'x', body: { runs: [{ tool_name: TOOL, created_at: SINCE }] } }], LOOKUPS, SINCE), ExportError);
  assert.throws(() => collectRuns([{ label: 'x', body: list() }], LOOKUPS, 'yesterday'), ExportError);
  assert.throws(() => collectRuns([], LOOKUPS, SINCE), ExportError);
});

test('idempotent: the same exports, given twice or in another order, give the same result', () => {
  const a = { label: 'a', body: list(run('r1', 1, ok('AlphaJob')), run('r2', 2, ok('BetaJob'))) };
  const b = { label: 'b', body: list(run('r2', 2, ok('BetaJob')), run('r3', 3, ok('GammaJob'))) };
  const once = collectRuns([a, b], LOOKUPS, SINCE);
  assert.deepEqual(collectRuns([b, a, a], LOOKUPS, SINCE), once);
  assert.deepEqual(once.duplicates, []);
});
