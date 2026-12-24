#!/usr/bin/env node
/**
 * Rewrite Tailwind's spacing utilities to the token utilities.
 *
 *   mdt-p-3      ->  mdt-p-space-300
 *   -mdt-ml-1.5  ->  -mdt-ml-space-150
 *   mdt-gap-px   ->  mdt-gap-space-025
 *
 * NO PIXEL MOVES. Every token names the value its Tailwind step already had, and
 * since the base became 4px on 2026-12-17 our number is exactly a hundred times
 * Tailwind's, so the digit survives and the rewrite is readable by eye.
 *
 * SPACING ONLY. `mdt-w-3`, `mdt-inset-0`, `mdt-top-2` and `mdt-translate-x-1`
 * draw on the same Tailwind scale and are NOT spacing - a width is a sizing
 * decision. They are left alone, and the utility list below is the whole of what
 * this touches.
 *
 * SHIPPED CODE ONLY by default. Stories and tests are excluded unless --all is
 * passed: they are a much larger surface, they ship to nobody, and CLAUDE.md
 * already treats story hygiene as its own pass. A test that asserts on an old
 * class name will fail after this runs, and that is the point - the assertion
 * should be updated deliberately, not swept.
 *
 * Usage:
 *   node scripts/migrate-spacing.mjs --dry                 report, change nothing
 *   node scripts/migrate-spacing.mjs --all                 include stories and tests
 *   node scripts/migrate-spacing.mjs <path> [<path>...]    rewrite those files
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/** Tailwind step -> our step number. Our number is 100x Tailwind's, plus the hairline. */
const STEP = {
  0: '0',
  px: '025',
  0.5: '050',
  1: '100',
  1.5: '150',
  2: '200',
  2.5: '250',
  3: '300',
  3.5: '350',
  4: '400',
  4.5: '450',
  5: '500',
  5.5: '550',
  6: '600',
  7: '700',
  8: '800',
  9: '900',
  10: '1000',
  12: '1200',
  16: '1600',
  20: '2000',
};

/** Longest first, so `mx` is not matched as `m`. */
const UTIL = 'px|py|pt|pr|pb|pl|p|mx|my|mt|mr|mb|ml|m|gap-x|gap-y|gap|space-x|space-y';
// The lead class includes `!`, Tailwind's important prefix: `!mdt-px-0` is a
// real utility and the first version of this regex walked straight past it.
const RE = new RegExp(`(^|[\\s'"\`:!])(-?)mdt-(${UTIL})-(px|\\d+(?:\\.\\d+)?)(?![\\w.\\[-])`, 'g');

const dry = process.argv.includes('--dry');
const all = process.argv.includes('--all');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));

function files(paths) {
  const out = [];
  const walk = (p) => {
    if (statSync(p).isDirectory()) {
      for (const e of readdirSync(p)) walk(join(p, e));
      return;
    }
    if (!/\.tsx?$/.test(p) || /\.d\.ts$/.test(p)) return;
    if (!all && (/\.(test|spec|stories)\./.test(p) || /[\\/]stories[\\/]/.test(p))) return;
    out.push(p);
  };
  for (const p of paths) walk(p);
  return out;
}

const changed = [];
const unmapped = new Map();
let total = 0;

for (const file of files(args.length ? args : ['src/components'])) {
  const before = readFileSync(file, 'utf8');
  let n = 0;
  const after = before.replace(RE, (whole, lead, neg, util, step) => {
    if (!(step in STEP)) {
      const key = `${neg}mdt-${util}-${step}`;
      unmapped.set(key, (unmapped.get(key) || 0) + 1);
      return whole;
    }
    n++;
    return `${lead}${neg}mdt-${util}-space-${STEP[step]}`;
  });
  if (n) {
    total += n;
    changed.push([file, n]);
    if (!dry) writeFileSync(file, after, 'utf8');
  }
}

console.log(`${dry ? 'WOULD REWRITE' : 'rewrote'} ${total} uses across ${changed.length} files`);
if (dry) {
  for (const [f, n] of changed.sort((a, b) => b[1] - a[1]).slice(0, 12)) {
    console.log(`  ${String(n).padStart(4)}  ${f.replace('src/components/', '')}`);
  }
  if (changed.length > 12) console.log(`  ...and ${changed.length - 12} more files`);
}
if (unmapped.size) {
  console.log(
    `\nNOT on the scale, left as they are (${[...unmapped.values()].reduce((a, b) => a + b, 0)} uses):`
  );
  for (const [k, v] of [...unmapped].sort((a, b) => b[1] - a[1]))
    console.log(`  ${String(v).padStart(3)}  ${k}`);
}
