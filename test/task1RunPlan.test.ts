import { test } from 'node:test';
import assert from 'node:assert/strict';
import { task1RunPlan, parseTimerScan, SCAN_FILE, PlanError } from '../src/capabilities/task1RunPlan.ts';
import { isTimerWatched, fromToolOutput, type ToolOutput } from '../src/capabilities/timerWatched.ts';
import type { Reader } from '../src/capabilities/registryReconciliation.ts';
import { S, FILES } from './fixtures/registryCheckout.ts';

// Made-up checkout: the shared registry fixture plus a page list in the generated timerScan.ts shape.
const SCHED = `${S}/aiOpsScheduler.ts`;
const site = (file: string, line: number, kind: string, schedule: string | null, reportsAs: string | null) =>
  `  { file: "${file}", line: ${line}, kind: "${kind}", schedule: ${schedule === null ? 'null' : `"${schedule}"`}, reportsAs: ${reportsAs === null ? 'null' : `"${reportsAs}"`} },`;
const SCAN = ['export const TIMER_SCAN: TimerScan = {', '  sites: [',
  site(SCHED, 40, 'cron', null, null),
  site(SCHED, 50, 'cron', null, null),
  site(SCHED, 90, 'cron', '* * * * *', null),
  site('backend/src/server.ts', 100, 'cron', '*/10 * * * *', null),
  site('backend/src/services/loops.ts', 7, 'interval', null, null),
  site('backend/src/services/sync.ts', 12, 'cron', '7,22 * * * *', 'SyncJob'),
  site('backend/src/services/sync2.ts', 3, 'cron', '0 * * * *', 'SyncJob'),
  '  ],', '};'].join('\n');
const memReader = (files: Record<string, string>): Reader => ({
  read(rel) { if (!(rel in files)) throw new Error(`missing ${rel}`); return files[rel]; },
  list(dir) { return Object.keys(files).filter((f) => f.startsWith(`${dir}/`)).sort(); },
});
const plan = (scan = SCAN) => task1RunPlan(memReader({ ...FILES, [SCAN_FILE]: scan }), 'abc123');

test('happy path: every registry entry and every page site except the two starters is one timer, and the site count is the page\'s', () => {
  const p = plan();
  assert.equal(p.page_sites, 7);
  assert.deepEqual(p.starter_sites, [`${SCHED}:40`, `${SCHED}:50`]);
  assert.deepEqual({ registry: p.counts.registry, named_site: p.counts.named_site, unnamed_site: p.counts.unnamed_site }, { registry: 10, named_site: 2, unnamed_site: 3 });
  assert.equal(p.counts.named_site + p.counts.unnamed_site + p.starter_sites.length, p.page_sites, 'every page site is a timer or a starter');
});

test('each timer is looked up under the row its runs land on, not its registry name', () => {
  const p = plan();
  const t = (name: string) => p.timers.filter((x) => x.timer === name);
  assert.equal(t('Drift')[0].look_up, 'DriftAgent');
  assert.equal(t('Tracked')[0].look_up, 'Tracked');
  assert.equal(t('Director')[0].look_up, 'Director', 'a director\'s gate records on the entry\'s own name');
  assert.equal(t('Director')[0].row.gates[0].gate, 'director_gate');
});

test('timers that share a row share one lookup; unnamed sites and unknown wrappers need none', () => {
  const p = plan();
  assert.equal(p.timers.filter((x) => x.timer === 'Dup').length, 2);
  assert.equal(p.look_ups.filter((l) => l === 'Dup').length, 1);
  assert.equal(p.look_ups.filter((l) => l === 'SyncJob').length, 1);
  assert.ok(p.timers.filter((x) => x.source === 'unnamed_site').every((x) => x.look_up === null));
  assert.equal(p.timers.find((x) => x.timer === 'Mystery')?.look_up, null);
  assert.equal(p.counts.look_ups, p.look_ups.length);
});

test('answers: an unnamed site is not watched with no tool call; an unknown wrapper is cannot tell with no tool call', () => {
  const p = plan();
  const rows = p.timers.map((x) => x.row);
  const unnamed = p.timers.find((x) => x.ref === 'backend/src/server.ts:100')!;
  assert.equal(isTimerWatched(unnamed.timer, rows, null, unnamed.ref).verdict, 'not_watched');
  const mystery = p.timers.find((x) => x.timer === 'Mystery')!;
  const a = isTimerWatched(mystery.timer, rows, null, mystery.ref);
  assert.equal(a.verdict, 'cannot_tell');
  assert.equal(a.reason, 'wrapper_unknown');
});

test('answers: a duplicate name is answered per timer through its ref, using the shared read', () => {
  const p = plan();
  const rows = p.timers.map((x) => x.row);
  const out: ToolOutput = { status: 'ok', checked_at: '2026-12-14T15:00:00Z', timer_name: 'Dup', agent_name: 'Dup', registry_schedule: '0 1 * * *', enabled: true, trigger_type: 'cron', override_schedule: 'none', override_enabled: null, override_filed_as: null, schedules_differ: false, read_rows: { ai_agents_id: 'row-dup', cron_schedule_configs_id: null }, note: null, judgment: 'x' };
  const read = fromToolOutput('Dup', out, 'example', 'unused');
  const [one, two] = p.timers.filter((x) => x.timer === 'Dup');
  for (const d of [one, two]) {
    const a = isTimerWatched(d.timer, rows, read, d.ref);
    assert.equal(a.verdict, 'watched');
    assert.equal(a.ref, d.ref);
    assert.ok(a.limits.some((l) => /2 timers share row Dup/.test(l)));
  }
});

test('failure path: a page list whose shape changed, or that lost a starter, is an error, never a short plan', () => {
  assert.throws(() => parseTimerScan(SCAN.replace('kind: "interval"', 'kind: "timeout"')), PlanError);
  assert.throws(() => parseTimerScan('export const TIMER_SCAN = { sites: [] };'), PlanError);
  assert.throws(() => plan(SCAN.replace(`line: 50, kind: "cron", schedule: null`, `line: 50, kind: "cron", schedule: "0 * * * *"`)), /2 registry starter sites/);
});

test('idempotency: the same checkout gives the same plan', () => {
  assert.deepEqual(plan(), plan());
});
