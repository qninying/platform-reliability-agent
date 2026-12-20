// Usage:
//   node src/cli/task1Collect.ts --source <platform checkout> --since <ISO time the sitting began>
//        --exports a.json,b.json,c.json --reads-out <reads.json> [--also A,B]
// Joins the saved tool 1 run lists from one hand-run sitting into the --reads file task1Run.ts takes, and
// prints the run log (each lookup with the run id used) and every problem found. Writes only --reads-out.
// --also names lookups that are not timers in the source (as in task1Run.ts); they are required like the rest.
// Exit: 0 complete; 3 reads written but the sitting is not complete (missing lookups or a possible gap); 1 bad input.
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { commitOf, InputError, reader, requireCheckout } from './checkout.ts';
import { task1RunPlan } from '../capabilities/task1RunPlan.ts';
import { collectRuns } from '../capabilities/task1RunExport.ts';

const { values } = parseArgs({ options: { source: { type: 'string' }, since: { type: 'string' }, exports: { type: 'string' }, 'reads-out': { type: 'string' }, also: { type: 'string' } } });

try {
  if (!values.since || !values.exports || !values['reads-out']) throw new InputError('ContractViolation', '--since, --exports and --reads-out are all required');
  const root = requireCheckout(values.source);
  const plan = task1RunPlan(reader(root), commitOf(root));
  const files = values.exports.split(',').map((x) => x.trim()).filter(Boolean);
  const exports = files.map((f) => {
    try { return { label: f, body: JSON.parse(readFileSync(f, 'utf8')) as unknown }; } catch (err) {
      throw new InputError('ContractViolation', `${f} is not readable JSON: ${(err as Error).message}`);
    }
  });
  const also = (values.also ?? '').split(',').map((x) => x.trim()).filter(Boolean);
  const c = collectRuns(exports, [...new Set([...plan.look_ups, ...also])], values.since);
  writeFileSync(values['reads-out'], `${JSON.stringify(c.reads, null, 2)}\n`);
  const { reads: _reads, ...report } = c;
  console.log(JSON.stringify({ source_commit: plan.source_commit, look_ups: plan.look_ups.length, also, reads_written: Object.keys(c.reads).length, ...report }, null, 2));
  process.exitCode = c.complete ? 0 : 3;
} catch (err) {
  const e = err as Error & { errorClass?: string };
  console.error(JSON.stringify({ error_class: e.errorClass ?? e.name, message: e.message }));
  process.exit(1);
}
