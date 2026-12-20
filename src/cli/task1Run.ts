// Usage:
//   node src/cli/task1Run.ts --source <platform checkout>                      the run plan: every timer, and the lookups
//   node src/cli/task1Run.ts --source <platform checkout> --reads <file.json>  Ellis's task 1 answer for every timer
// --reads is one JSON object: { "<lookup name>": <tool 1 output, as the PlatformDomainAgent page shows it> }.
// --also A,B answers names that are not timers in the source (a registry row with nothing firing it), so every
// name in an answer key gets an answer; each may have a read in --reads.
// --example marks the reads as example data, so the answers can never be read as production answers.
// Read-only: it reads the checkout and the reads file and writes only to stdout.
// Exit: 0 done; 3 answers given but some lookups had no read; 1 bad input.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { commitOf, InputError, reader, requireCheckout } from './checkout.ts';
import { task1RunPlan } from '../capabilities/task1RunPlan.ts';
import { confirmLiveSelection, fromToolOutput, isTimerWatched, type ToolOutput, type Verdict } from '../capabilities/timerWatched.ts';

const { values } = parseArgs({ options: { source: { type: 'string' }, reads: { type: 'string' }, also: { type: 'string' }, example: { type: 'boolean', default: false } } });

function loadReads(path: string): Record<string, ToolOutput> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, 'utf8'));
  } catch (err) {
    throw new InputError('ContractViolation', `--reads ${path} is not readable JSON: ${(err as Error).message}`);
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new InputError('ContractViolation', '--reads must be one JSON object keyed by lookup name');
  return parsed as Record<string, ToolOutput>;
}

try {
  const root = requireCheckout(values.source);
  const r = reader(root);
  const plan = task1RunPlan(r, commitOf(root));
  if (!values.reads) {
    console.log(JSON.stringify({
      source_commit: plan.source_commit, page_sites: plan.page_sites, starter_sites: plan.starter_sites, counts: plan.counts,
      look_ups: plan.look_ups,
      timers: plan.timers.map(({ timer, ref, source, how, look_up }) => ({ timer, ref, source, how, look_up })),
    }, null, 2));
  } else {
    confirmLiveSelection(r.read('backend/src/services/cronHealthAlertService.ts'));
    const reads = loadReads(values.reads);
    const also = (values.also ?? '').split(',').map((x) => x.trim()).filter(Boolean);
    const unknownKeys = Object.keys(reads).filter((k) => !plan.look_ups.includes(k) && !also.includes(k));
    if (unknownKeys.length) throw new InputError('ContractViolation', `reads for names the plan does not look up: ${unknownKeys.join(', ')}`);
    const now = new Date().toISOString();
    const source = values.example ? 'example' : 'production';
    const rows = plan.timers.map((p) => p.row);
    const answers = plan.timers.map((p) => {
      const read = p.look_up && reads[p.look_up] ? fromToolOutput(p.look_up, reads[p.look_up], source, now) : null;
      return { source: p.source as string, ...isTimerWatched(p.timer, rows, read, p.ref) };
    });
    for (const name of also) {
      const read = reads[name] ? fromToolOutput(name, reads[name], source, now) : null;
      answers.push({ source: 'also', ...isTimerWatched(name, rows, read) });
    }
    const missing = plan.look_ups.filter((l) => !(l in reads));
    const tally = (v: Verdict) => answers.filter((a) => a.verdict === v).length;
    console.log(JSON.stringify({
      source_commit: plan.source_commit, facts_from: source, page_sites: plan.page_sites, counts: plan.counts,
      totals: { watched: tally('watched'), not_watched: tally('not_watched'), cannot_tell: tally('cannot_tell') },
      missing_reads: missing,
      answers,
    }, null, 2));
    process.exitCode = missing.length ? 3 : 0;
  }
} catch (err) {
  const e = err as Error & { errorClass?: string };
  console.error(JSON.stringify({ error_class: e.errorClass ?? e.name, message: e.message }));
  process.exit(1);
}
