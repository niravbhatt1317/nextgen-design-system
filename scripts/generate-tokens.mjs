#!/usr/bin/env node
/**
 * Token index generator.
 *
 * Reads the tokens the package actually declares and writes two things:
 *
 *   tokens.json   every token, both themes, machine-readable. This is the file an
 *                 agent should read; it is the reason the generator exists.
 *   TOKENS.md     the census and the complete index, spliced into the generated
 *                 regions. The prose around them stays hand-written.
 *
 * WHY THIS EXISTS. On 2026-12-16 the repository carried three different answers to
 * "how many tokens are there": 360 shipped (check:api, measured from dist),
 * "297 tokens today" in CLAUDE.md, and a third number in TOKENS.md whose own text
 * admitted it was "maintained by hand and a hand-kept count drifts". Its census
 * section had three paragraphs of corrections about its own past errors - 74
 * tokens once missing from a reference whose entire job is to list them.
 *
 * Atlassian ships llms-tokens.txt for AI consumers telling them "You must ONLY use
 * tokens listed in this document"; it has been measured at 27% coverage with two
 * tokens that do not exist. A hand-kept token document aimed at a machine is worse
 * than none, because a machine cannot smell that it is stale.
 *
 * Usage:
 *   node scripts/generate-tokens.mjs            write tokens.json and TOKENS.md
 *   node scripts/generate-tokens.mjs --check    exit 1 if either is out of date
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const GLOBALS = join(ROOT, 'src', 'styles', 'globals.css');
const COMPONENTS = join(ROOT, 'src', 'components');

/** Ordered ramps. These are tier 1 and are the ones ruled to become private. */
const PRIMITIVE_FAMILIES = new Set([
  'white',
  'black',
  'neutral',
  'red',
  'orange',
  'yellow',
  'green',
  'blue',
  'purple',
  'indigo',
  'teal',
  'magenta',
  'cyan',
  'lime',
  'ink',
  'azure',
  'emerald',
]);

/** Non-colour scales: a finished value with its unit, never a triplet. */
const SCALE_FAMILIES = new Set(['space', 'radius', 'shadow', 'z', 'opacity']);

/**
 * Scale tokens whose family is two words, or shares its first word with a colour. `--mdt-border`
 * is a colour and `--mdt-border-width-hairline` is a length; `--mdt-focus-color` is a colour and
 * `--mdt-focus-gap` is a length. The first word alone cannot tell them apart.
 */
const SCALE_PREFIXES = [
  ['border-width-', 'border-width'],
  ['focus-width', 'focus'],
  ['focus-gap', 'focus'],
  ['focus-halo', 'focus'],
];

const DECLARATION =
  /^[ \t]*(--mdt-[a-z0-9-]+)[ \t]*:[ \t]*([^;]+);(?:[ \t]*\/\*[ \t]*(.*?)[ \t]*\*\/)?/gim;

/** The stem of a token name: the family, with any trailing ramp step removed. */
function familyOf(name) {
  const bare = name.replace(/^--mdt-/, '');
  const stem = bare.replace(/-\d+$/, '');
  if (PRIMITIVE_FAMILIES.has(stem)) return { tier: 'primitive', family: stem };
  const prefixed = SCALE_PREFIXES.find(([prefix]) => bare.startsWith(prefix));
  if (prefixed) return { tier: 'scale', family: prefixed[1] };
  const head = bare.split('-')[0];
  if (SCALE_FAMILIES.has(head)) return { tier: 'scale', family: head };
  return { tier: 'semantic', family: head };
}

function declarations(css) {
  DECLARATION.lastIndex = 0;
  const out = [];
  for (const m of css.matchAll(DECLARATION)) {
    out.push({ name: m[1], value: m[2].trim(), note: (m[3] || '').trim() });
  }
  return out;
}

/** Tier-3 tokens that live in component stylesheets rather than globals.css. */
function componentTokens() {
  const found = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (!entry.endsWith('.css')) continue;
      const rel = relative(ROOT, full).split(sep).join('/');
      for (const d of declarations(readFileSync(full, 'utf8'))) found.push({ ...d, file: rel });
    }
  };
  walk(COMPONENTS);
  return found;
}

function collect() {
  const css = readFileSync(GLOBALS, 'utf8');
  const darkAt = css.indexOf("[data-theme='dark']");
  if (darkAt === -1) throw new Error('globals.css: no [data-theme="dark"] block found');

  const light = declarations(css.slice(0, darkAt));
  const dark = new Map(declarations(css.slice(darkAt)).map((d) => [d.name, d.value]));

  const duplicates = [];
  const byName = new Map();
  for (const d of light) {
    if (byName.has(d.name))
      duplicates.push({ name: d.name, kept: d.value, dropped: byName.get(d.name).value });
    byName.set(d.name, d);
  }

  const tokens = [...byName.values()].map((d) => {
    const { tier, family } = familyOf(d.name);
    const darkValue = dark.get(d.name);
    return {
      name: d.name,
      tier,
      family,
      light: d.value,
      ...(darkValue && darkValue !== d.value ? { dark: darkValue } : {}),
      themed: Boolean(darkValue && darkValue !== d.value),
      ...(d.note ? { note: d.note } : {}),
      source: 'src/styles/globals.css',
    };
  });

  // A component stylesheet that declares a name globals.css already declares is
  // RE-POINTING it for its own subtree, not minting a token. Counting those as new
  // is how this generator first reported 362 against the 360 check:api measures
  // from dist: LeftNav re-points --mdt-border and --mdt-destructive, and both were
  // being counted twice. They are reported, not counted.
  const declared = new Set(tokens.map((t) => t.name));
  const overrides = [];

  for (const c of componentTokens()) {
    if (declared.has(c.name)) {
      overrides.push({ name: c.name, file: c.file, value: c.value });
      continue;
    }
    const { family } = familyOf(c.name);
    declared.add(c.name);
    tokens.push({
      name: c.name,
      tier: 'component',
      family,
      light: c.value,
      themed: false,
      ...(c.note ? { note: c.note } : {}),
      source: c.file,
    });
  }

  return { tokens, duplicates, overrides };
}

// --- rendering ---------------------------------------------------------------

const groupBy = (items, key) => {
  const m = new Map();
  for (const i of items) {
    const k = typeof key === 'function' ? key(i) : i[key];
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(i);
  }
  return m;
};

function census(tokens) {
  const out = [];
  const byTier = groupBy(tokens, 'tier');
  const order = ['primitive', 'semantic', 'scale', 'component'];
  const label = {
    primitive: 'Tier 1 · primitive ramps',
    semantic: 'Tier 2 · semantic',
    scale: 'Tier 2 · non-colour scales',
    component: 'Tier 3 · declared in a component stylesheet',
  };

  out.push(`**${tokens.length} tokens**, counted by parsing the sources rather than by hand.`);
  out.push('');
  out.push('| Tier | Families | Tokens |');
  out.push('| --- | --- | --- |');
  for (const tier of order) {
    const items = byTier.get(tier) || [];
    if (!items.length) continue;
    out.push(`| ${label[tier]} | ${groupBy(items, 'family').size} | **${items.length}** |`);
  }
  out.push(`| | | **${tokens.length}** |`);
  out.push('');

  for (const tier of order) {
    const items = byTier.get(tier) || [];
    if (!items.length) continue;
    const fams = [...groupBy(items, 'family').entries()].sort(
      (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])
    );
    out.push(`**${label[tier]}** — ` + fams.map(([f, t]) => `\`${f}\` ${t.length}`).join(' · '));
    out.push('');
  }
  return out.join('\n');
}

let OVERRIDES = [];

function index(tokens) {
  const out = [];
  out.push('Every token the package declares. Generated, so it cannot drift from the source.');
  out.push('');
  const byTier = groupBy(tokens, 'tier');
  const order = [
    ['scale', 'Non-colour scales'],
    ['semantic', 'Semantic'],
    ['component', 'Component (tier 3)'],
    ['primitive', 'Primitive ramps — ruled to become private'],
  ];
  for (const [tier, heading] of order) {
    const items = byTier.get(tier) || [];
    if (!items.length) continue;
    out.push(`### ${heading} — ${items.length}`);
    out.push('');
    out.push('| Token | Light | Dark | Note |');
    out.push('| --- | --- | --- | --- |');
    for (const t of items.sort((a, b) => a.name.localeCompare(b.name))) {
      const dark = t.themed ? `\`${t.dark}\`` : '_same_';
      out.push(
        `| \`${t.name}\` | \`${t.light}\` | ${dark} | ${(t.note || '').replace(/\|/g, '\\|')} |`
      );
    }
    out.push('');
  }

  if (OVERRIDES.length) {
    out.push(`### Scoped overrides — ${OVERRIDES.length}`);
    out.push('');
    out.push(
      'A component stylesheet re-pointing a token for its own subtree. These are **not** new tokens and are not counted above; they are listed because a re-point is invisible from the token name alone.'
    );
    out.push('');
    out.push('| Token | Re-pointed in | To |');
    out.push('| --- | --- | --- |');
    for (const o of OVERRIDES) out.push(`| \`${o.name}\` | \`${o.file}\` | \`${o.value}\` |`);
    out.push('');
  }
  return out.join('\n');
}

function splice(markdown, region, body) {
  const start = `<!-- generated:${region}:start -->`;
  const end = `<!-- generated:${region}:end -->`;
  const a = markdown.indexOf(start);
  const b = markdown.indexOf(end);
  if (a === -1 || b === -1) throw new Error(`TOKENS.md: missing the ${region} markers`);
  return markdown.slice(0, a + start.length) + '\n\n' + body + '\n' + markdown.slice(b);
}

// --- main --------------------------------------------------------------------

const check = process.argv.includes('--check');
const { tokens, duplicates, overrides } = collect();

/**
 * Both outputs go through Prettier before they are written OR compared.
 *
 * Without this the generator and the formatter fight. The hook writes the file,
 * lint-staged reformats its tables, and the next --check fails on a file nobody
 * touched - which is how a correct gate teaches people to ignore it. A generated
 * file has to be born in the shape the formatter already wants.
 */
const format = async (source, parser) =>
  prettier.format(source, {
    ...(await prettier.resolveConfig(join(ROOT, 'TOKENS.md'))),
    parser,
  });

const json = await format(
  JSON.stringify({
    generated: 'by scripts/generate-tokens.mjs - do not edit',
    count: tokens.length,
    tokens,
    overrides,
  }),
  'json'
);

OVERRIDES = overrides;

let md = readFileSync(join(ROOT, 'TOKENS.md'), 'utf8');
md = splice(md, 'census', census(tokens));
md = splice(md, 'index', index(tokens));
md = await format(md, 'markdown');

const jsonPath = join(ROOT, 'tokens.json');
const mdPath = join(ROOT, 'TOKENS.md');
const read = (p) => {
  try {
    return readFileSync(p, 'utf8');
  } catch {
    return null;
  }
};

if (check) {
  const stale = [];
  if (read(jsonPath) !== json) stale.push('tokens.json');
  if (read(mdPath) !== md) stale.push('TOKENS.md');
  if (stale.length) {
    console.error(`FAILED: ${stale.join(' and ')} out of date. Run: npm run tokens`);
    process.exit(1);
  }
  console.log(`token index ok  ${tokens.length} tokens, tokens.json and TOKENS.md both current`);
} else {
  writeFileSync(jsonPath, json, 'utf8');
  writeFileSync(mdPath, md, 'utf8');
  console.log(
    `Wrote tokens.json and the generated regions of TOKENS.md  (${tokens.length} tokens)`
  );
}

for (const d of duplicates) {
  console.warn(
    `  note: ${d.name} is declared twice in globals.css (both ${d.kept}) - harmless, but one is redundant`
  );
}
