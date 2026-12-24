#!/usr/bin/env node
/**
 * Consumer census: measure a token axis in THIS library and in the product that
 * consumes it, side by side.
 *
 * WHY THIS EXISTS. Every spacing decision up to 2026-12-16 was made from this
 * repository alone, and the library is the wrong place to see demand. Storybook
 * shows what a component author reached for; the product shows what people
 * building screens actually needed. Measuring only here produced two wrong calls
 * in one day:
 *
 *   - 28px was invisible. The library writes it as `p-7`, which is a real
 *     Tailwind step, so no escape scan ever flagged it. The console uses it 28
 *     times in raw CSS. Our scale jumps 24 -> 32 and skips it entirely.
 *   - 18px and 22px looked like a tail at 3 and 4 library uses. Across the
 *     platform they are ~31 each.
 *
 * The console also writes 11x more spacing in hand-authored CSS than in our
 * utilities, so a scan that only reads `mdt-` classes sees almost none of it.
 *
 * READ-ONLY, ALWAYS. The console repository belongs to the developers and sits on
 * their branches. This reads a git ref with `git -C <path> grep <ref>`; it never
 * checks out, stages, fetches or writes. CLAUDE.md: "Read it freely. Run it.
 * Never commit, push, branch, or stage there."
 *
 * Usage:
 *   node scripts/consumer-census.mjs                      spacing, origin/staging
 *   node scripts/consumer-census.mjs --ref origin/main
 *   node scripts/consumer-census.mjs --consumer <path>
 *
 * Env: MDT_CONSOLE_PATH overrides the console location.
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};

const CONSUMER = arg(
  'consumer',
  process.env.MDT_CONSOLE_PATH || join(homedir(), 'Claude-Projects', 'Next-Gen', 'platform-documentation')
);
const REF = arg('ref', 'origin/staging');
const CONSUMER_SRC = 'Functional/next-gen-ui/src';

/** Our scale, read from the one module that defines it. */
function ourScale() {
  const src = readFileSync(join(ROOT, 'src', 'styles', 'spacing.ts'), 'utf8');
  const px = [...src.matchAll(/'(space-[0-9]+)':\s*'([0-9.]+)rem'/g)].map(([, k, v]) => ({
    step: k,
    px: Math.round(parseFloat(v) * 16 * 100) / 100,
  }));
  return px;
}

/** Tailwind's numeric spacing steps, so `p-7` can be read as 28px. */
const TAILWIND = {
  '0': 0, 'px': 1, '0.5': 2, '1': 4, '1.5': 6, '2': 8, '2.5': 10, '3': 12, '3.5': 14,
  '4': 16, '5': 20, '6': 24, '7': 28, '8': 32, '9': 36, '10': 40, '11': 44, '12': 48,
  '14': 56, '16': 64, '20': 80, '24': 96, '28': 112, '32': 128,
};

const UTIL = 'px|py|pt|pr|pb|pl|p|mx|my|mt|mr|mb|ml|m|gap-x|gap-y|gap|space-x|space-y';
const CLASS_RE = new RegExp(`mdt-(?:${UTIL})-(px|[0-9]+(?:\\.[0-9]+)?)(?![\\w.[-])`, 'g');
const CSS_RE = /(?:padding|margin|gap|row-gap|column-gap)(?:-(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?)?\s*:\s*([^;]+);/g;

/** Every px length inside one CSS declaration's value. */
function lengths(value) {
  const out = [];
  for (const m of value.matchAll(/(-?\d+(?:\.\d+)?)(px|rem)/g)) {
    out.push(m[2] === 'rem' ? parseFloat(m[1]) * 16 : parseFloat(m[1]));
  }
  return out;
}

// --- this library -------------------------------------------------------------

function libraryUses() {
  const files = [];
  (function walk(d) {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.tsx?$/.test(e.name) && !/\.(test|stories)\./.test(e.name)) files.push(p);
    }
  })(join(ROOT, 'src', 'components'));

  const counts = new Map();
  const bump = (px, n = 1) => counts.set(px, (counts.get(px) || 0) + n);

  for (const f of files) {
    const text = readFileSync(f, 'utf8');
    for (const m of text.matchAll(CLASS_RE)) {
      const px = TAILWIND[m[1]];
      if (px !== undefined) bump(px);
    }
    // arbitrary escapes, e.g. mdt-gap-[18px]
    for (const m of text.matchAll(new RegExp(`mdt-(?:${UTIL})-\\[(-?\\d+(?:\\.\\d+)?)(?:px|rem)\\]`, 'g'))) {
      bump(parseFloat(m[1]));
    }
  }
  return counts;
}

// --- the consumer -------------------------------------------------------------

function git(args) {
  return execFileSync('git', ['-C', CONSUMER, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

function consumerUses() {
  const counts = new Map();
  const samples = new Map();
  const bump = (px, where) => {
    counts.set(px, (counts.get(px) || 0) + 1);
    if (!samples.has(px)) samples.set(px, []);
    if (samples.get(px).length < 4 && where) samples.get(px).push(where.trim().slice(0, 70));
  };

  // 1. our utility classes, as the product uses them
  let classes = '';
  try {
    classes = git(['grep', '-hoE', `mdt-(${UTIL})-(px|[0-9]+(\\.[0-9]+)?)`, REF, '--', CONSUMER_SRC]);
  } catch { /* no matches exits 1 */ }
  for (const line of classes.split('\n')) {
    const m = line.trim().match(/-(px|[0-9]+(?:\.[0-9]+)?)$/);
    if (!m) continue;
    const px = TAILWIND[m[1]];
    if (px !== undefined) bump(px, `class ${line.trim()}`);
  }

  // 2. the product's own CSS, which is where most of its spacing lives
  let css = '';
  try {
    css = git(['grep', '-hoE', '(padding|margin|gap|row-gap|column-gap)[a-z-]*: *[^;]+;', REF, '--', CONSUMER_SRC]);
  } catch { /* ignore */ }
  for (const line of css.split('\n')) {
    if (!line.trim()) continue;
    CSS_RE.lastIndex = 0;
    const decl = line.trim();
    const value = decl.slice(decl.indexOf(':') + 1);
    for (const px of lengths(value)) bump(px, decl);
  }

  return { counts, samples };
}

// --- report -------------------------------------------------------------------

if (!existsSync(join(CONSUMER, '.git'))) {
  console.error(`Consumer repository not found at ${CONSUMER}`);
  console.error('Pass --consumer <path> or set MDT_CONSOLE_PATH. This check is local-only;');
  console.error('CI has no console checkout, which is why nothing depends on it.');
  process.exit(0);
}

const scale = ourScale();
const onScale = new Set(scale.map((s) => s.px));
const lib = libraryUses();
const { counts: con, samples } = consumerUses();

const all = [...new Set([...lib.keys(), ...con.keys()])].filter((v) => v >= 0).sort((a, b) => a - b);
const libTotal = [...lib.values()].reduce((a, b) => a + b, 0);
const conTotal = [...con.values()].reduce((a, b) => a + b, 0);

console.log('');
console.log(`Spacing census — this library vs the product that consumes it`);
console.log('-'.repeat(78));
console.log(`library  : src/components, ${libTotal} uses`);
console.log(`consumer : ${CONSUMER_SRC} at ${REF}, ${conTotal} uses (classes + its own CSS)`);
console.log('');
console.log('     px     library            consumer          on our scale?');
for (const px of all) {
  const l = lib.get(px) || 0;
  const c = con.get(px) || 0;
  if (!l && !c) continue;
  const mark = onScale.has(px) ? '  yes' : '  NO ';
  const bar = '#'.repeat(Math.round((c / Math.max(conTotal, 1)) * 50));
  console.log(
    `  ${String(px).padStart(5)}  ${String(l).padStart(5)} ${((l / Math.max(libTotal, 1)) * 100).toFixed(1).padStart(5)}%   ` +
    `${String(c).padStart(5)} ${((c / Math.max(conTotal, 1)) * 100).toFixed(1).padStart(5)}%  ${mark}  ${bar}`
  );
}

const offLib = all.filter((v) => !onScale.has(v)).reduce((n, v) => n + (lib.get(v) || 0), 0);
const offCon = all.filter((v) => !onScale.has(v)).reduce((n, v) => n + (con.get(v) || 0), 0);
console.log('');
console.log(`coverage: library ${(((libTotal - offLib) / libTotal) * 100).toFixed(1)}%  ·  consumer ${(((conTotal - offCon) / conTotal) * 100).toFixed(1)}%`);

const gaps = all
  .filter((v) => !onScale.has(v) && v > 0)
  .map((v) => ({ px: v, lib: lib.get(v) || 0, con: con.get(v) || 0, total: (lib.get(v) || 0) + (con.get(v) || 0) }))
  .sort((a, b) => b.total - a.total);

console.log('');
console.log('OFF-SCALE, ranked by platform demand');
console.log('-'.repeat(78));
console.log('A value is only a candidate for the scale if it can be NAMED on the 8px base:');
console.log('the ratio must be a whole percent. 18px is 225%; 3px is 37.5% and cannot be.');
console.log('');
for (const g of gaps.slice(0, 14)) {
  const ratio = (g.px / 8) * 100;
  const nameable = Number.isInteger(ratio);
  const name = nameable ? `space-${ratio}` : `${ratio}% — NOT NAMEABLE`;
  console.log(`  ${String(g.px).padStart(4)}px  ${String(g.total).padStart(4)} uses (library ${g.lib}, consumer ${g.con})  ${name}`);
  for (const s of (samples.get(g.px) || []).slice(0, 2)) console.log(`          ${s}`);
}
console.log('');
