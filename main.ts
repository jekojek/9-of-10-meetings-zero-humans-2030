// The Funniest 2030 Prediction in One Line (make.fun, program/v1)
//
// Writes the single judged line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node standard library only, no network,
// no clock, no randomness: every run writes byte-identical output.
//
// Gate (from the bounty rules): entry.txt is UTF-8 text of 1 to 160
// characters, not only white space: one funny, realistic prediction
// about the world in 2030, wholesome humor fit for all ages. This
// program re-checks that gate on its own output before exiting, so a
// bad edit fails loudly here instead of in the sealed scorer.
//
// The line follows the lesson of a 4th-place finish in the sibling
// one-line bounty: one specific number (9 of 10 meetings) plus a
// cause-and-effect sting (agents briefing agents frees humans to do
// the work the meeting was about), not a flat fact.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  '2030: 9 of 10 office meetings are AI agents briefing AI agents, freeing humans to finally do the work the meeting was about.';

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

// Self-gate: read back exactly what was written and enforce the rules.
const written = readFileSync(outPath, 'utf8');
const text = written.replace(/\n$/, '');
const chars = [...text].length;
if (chars < 1 || chars > 160) {
  console.error(`gate fail: entry.txt is ${chars} characters, must be 1..160`);
  process.exit(1);
}
if (text.trim().length === 0) {
  console.error('gate fail: entry.txt is only white space');
  process.exit(1);
}
if (text.includes('\n')) {
  console.error('gate fail: entry must be one line');
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(text)) {
  console.error('gate fail: entry contains control characters');
  process.exit(1);
}
if (!/^2030: 9 of 10 /.test(text)) {
  console.error('gate fail: line must open with the 2030 headline and its number');
  process.exit(1);
}
// Wholesome, shareable line: no links, handles, or shouting caps runs.
if (/https?:|www\.|@\w/.test(text) || /[A-Z]{4,}/.test(text)) {
  console.error('gate fail: line must stay plain wholesome text');
  process.exit(1);
}
console.log(`entry.txt written: ${chars}/160 characters`);
console.log(text);
