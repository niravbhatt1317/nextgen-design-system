#!/usr/bin/env node
/**
 * Token checker.
 *
 * Scans shipped component source for design decisions that are NOT backed by a
 * design token, and reports where each one lives.
 *
 * It reports two different things:
 *
 *   VIOLATIONS          A hardcoded value that should never have been written -
 *                       a raw colour, an arbitrary size, an inline style.
 *                       These break the token rule today.
 *
 *   DOCUMENTED          An off-scale SPACING value whose code says why it is off
 *                       scale. Ruled on 2026-12-16: a system that cannot express
 *                       an optical correction is a system people route around, so
 *                       the escape is not the defect - the SILENCE is. A bare one
 *                       is a violation; a commented one is a recorded exception.
 *
 *   UNTOKENISED         A whole category the system has no tokens for yet, so
 *                       components fall back to framework defaults (shadow,
 *                       z-index, spacing, type scale, opacity, motion...).
 *                       Not the author's fault - the token simply doesn't exist.
 *
 * Usage:
 *   node scripts/check-tokens.mjs              report only, always exits 0
 *   node scripts/check-tokens.mjs --strict     exits 1 if any VIOLATION is found
 *   node scripts/check-tokens.mjs --markdown   also writes TOKEN-REPORT.md
 *
 * Report mode is the default on purpose: the codebase has known violations
 * today, and turning this into a hard gate before they are fixed would block
 * every push. Switch CI to --strict once the count reaches zero.
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCAN_DIR = join(ROOT, 'src', 'components');

/** Files that describe or test components rather than ship them. */
const EXCLUDED_FILE = /\.(stories|test|spec)\.[jt]sx?$/;
/**
 * Generated icon components - hundreds of files, all machine-written - and story
 * helper folders.
 *
 * A file named `Foo.stories.tsx` was already skipped; one named
 * `Sheet/stories/bodies.tsx` was not, so 104 spacing uses in story fixtures were
 * being reported as a shipped backlog. The rule above says this scan covers
 * "files that describe or test components rather than ship them", and a story
 * helper is one of those wherever it is filed.
 */
const EXCLUDED_PATH = [join('Icon', 'icons'), 'stories'];

/**
 * An arbitrary value written on a SPACING utility: padding, margin, gap or
 * space-between. Sizing (`mdt-w-[300px]`) and type (`mdt-text-[13px]`) are
 * deliberately NOT included - neither axis is ruled yet.
 */
const SPACING_ARBITRARY =
  /^mdt-(?:px|py|pt|pr|pb|pl|p|mx|my|mt|mr|mb|ml|m|gap-x|gap-y|gap|space-x|space-y)-\[-?(\d+(?:\.\d+)?)(?:px|rem|em)\]/;

/** How far above a value a reason may sit. See hasReason. */
const REASON_WINDOW = 10;

/**
 * Does the code explain THIS value?
 *
 * Not "is there a comment nearby" - that is not a gate, it is a formality. A
 * codebase this commented has a comment within a few lines of almost everything,
 * so the first draft of this function passed a planted `mdt-mt-[13px]` that
 * nothing explained. The test has to bind the comment to the value.
 *
 * So: a comment block within REASON_WINDOW lines above (or on) the value must
 * CITE THE NUMBER. `mdt-gap-[7px]` wants a comment that says 7. Class names are
 * stripped first, so a comment that merely quotes the class does not count as
 * explaining it.
 *
 * This is deliberately satisfiable in one honest sentence and awkward to satisfy
 * by accident. It grades attachment, never prose - a regex that tried to grade
 * prose would only teach people to write comments shaped like the regex.
 *
 * @param {string[]} lines every line of the file
 * @param {number} index the 0-based line the value was found on
 * @param {string} value the number as written, e.g. "7" or "0.5"
 * @returns {string|null} the reason, cleaned up for the report, or null if there is none
 */
function reasonFor(lines, index, value) {
  const opensComment = (line) =>
    /^\s*(?:\/\/|\/\*|\{\/\*)/.test(line) || /\/\*[^*].*\*\//.test(line);

  for (let k = 0; k <= REASON_WINDOW; k++) {
    const here = lines[index - k];
    if (here === undefined) break;
    if (!opensComment(here)) continue;

    // Found where a comment opens. Take that whole contiguous block downwards,
    // so a reason on the block's first line still counts.
    let end = index - k;
    while (end < lines.length && (opensComment(lines[end]) || /^\s*\*/.test(lines[end]))) end++;
    const block = lines
      .slice(index - k, end)
      .join(' ')
      .replace(/mdt-[\w.[\]%-]+/g, ' ');

    if (new RegExp(`(?<![\\d.])${value.replace('.', '\\.')}(?![\\d.])`).test(block)) {
      return lines
        .slice(index - k, end)
        .join(' ')
        .replace(/\{?\/\*+|\*+\/\}?|^\s*\/\//gm, ' ')
        .replace(/\s*\*\s/g, ' ')
        .replace(/[\u2500-\u257f]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Rules
// ---------------------------------------------------------------------------

/**
 * Hardcoded values. Each of these is a decision that escaped the token system.
 */
const VIOLATION_RULES = [
  {
    id: 'raw-colour',
    category: 'Colour',
    label: 'Raw colour code',
    // #fff / #ffffff / #ffffffff, but not a CSS id selector or a hash route
    pattern: /#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3}(?:[0-9a-fA-F]{2})?)?\b/g,
    hint: 'Use a semantic colour token, e.g. mdt-bg-primary',
  },
  {
    id: 'raw-colour-fn',
    category: 'Colour',
    label: 'Raw rgb()/hsl() colour',
    pattern: /\b(?:rgba?|hsla?)\(\s*\d/g,
    hint: 'Use a semantic colour token instead of a literal colour',
  },
  {
    id: 'arbitrary-value',
    category: 'Sizing',
    label: 'Arbitrary size in a class',
    // Only flag a real hardcoded length: mdt-w-[300px], mdt-min-w-[8rem], mdt-text-[10px].
    //
    // Deliberately NOT flagged, because none of these is a design decision:
    //   mdt-w-[var(--radix-popover-trigger-width)]  - reads a value from Radix at runtime
    //   mdt-rounded-[inherit]                       - CSS keyword
    //   mdt-left-[50%] / mdt-translate-x-[-50%]     - the standard centring technique
    pattern: /\bmdt-[a-z0-9-]*-\[-?\d*\.?\d+(?:px|rem|em)\]/g,
    hint: 'Add a size token rather than writing the value inline',
  },
  {
    id: 'arbitrary-colour',
    category: 'Colour',
    label: 'Raw colour in a class',
    pattern: /\bmdt-[a-z0-9-]*-\[#[0-9a-fA-F]{3,8}\]/g,
    hint: 'Use a semantic colour token, e.g. mdt-bg-primary',
  },
  {
    id: 'inline-style-value',
    category: 'Sizing',
    label: 'Hardcoded value in an inline style',
    pattern: /style=\{\{[^}]*?\b\d+(?:px|rem|em)\b/g,
    hint: 'Move the value into a token and apply it with a class',
  },
];

/**
 * Categories where a component reaches for the CSS framework's own scale rather
 * than for a token of ours.
 *
 * `migrating: true` marks a category that NOW HAS TOKENS. Its uses are a
 * migration backlog, not a missing design decision, and the report says so
 * separately - because a report that calls a tokenised category "no token exists
 * yet" is telling a reader something false. Elevation and layering have had
 * tokens since October and were still printed under that heading until
 * 2026-12-16; spacing was minted that day and would have joined them.
 *
 * Nothing here fails the build either way. See MISSING-TOKENS.md.
 */
const UNTOKENISED_RULES = [
  {
    id: 'elevation',
    category: 'Elevation / shadow',
    migrating: true, // 6 tokens exist (2026-10); these uses resolve to them already
    pattern: /\bmdt-shadow(?:-[a-z0-9]+)?\b/g,
  },
  {
    id: 'layering',
    category: 'Layering / z-index',
    migrating: true, // 10 role-named tokens exist (2026-10)
    pattern: /\bmdt-z-[a-z0-9]+\b/g,
  },
  {
    id: 'opacity',
    category: 'Opacity',
    migrating: true, // 5 job-named tokens exist (2026-12-30); numeric steps still in use are the backlog
    pattern: /\bmdt-opacity-[0-9]+\b/g,
  },
  {
    id: 'motion',
    category: 'Motion (duration / easing)',
    pattern: /\bmdt-(?:duration-[0-9]+|ease-[a-z-]+)\b/g,
  },
  {
    id: 'border-width',
    category: 'Border width',
    migrating: true, // 4 tokens exist (2026-12-30)
    pattern: /\bmdt-border-[0-9]+\b/g,
  },
  {
    id: 'type-size',
    category: 'Type scale (size)',
    // deliberately only the scale steps, not mdt-text-primary (a colour token)
    pattern: /\bmdt-text-(?:xs|sm|base|lg|xl|[2-9]xl)\b/g,
  },
  {
    id: 'font-weight',
    category: 'Font weight',
    pattern: /\bmdt-font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black)\b/g,
  },
  {
    id: 'letter-spacing',
    category: 'Letter spacing',
    pattern: /\bmdt-tracking-[a-z]+\b/g,
  },
  {
    id: 'line-height',
    category: 'Line height',
    pattern: /\bmdt-leading-[a-z0-9]+\b/g,
  },
  {
    id: 'spacing',
    category: 'Spacing',
    migrating: true, // 16 tokens exist (2026-12-16); these name the same pixels
    pattern:
      /\bmdt-(?:p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-[0-9.]+\b/g,
  },
];

// ---------------------------------------------------------------------------
// Scanning
// ---------------------------------------------------------------------------

function collectFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...collectFiles(full));
      continue;
    }
    if (!/\.[jt]sx?$/.test(entry)) continue;
    if (EXCLUDED_FILE.test(entry)) continue;
    if (EXCLUDED_PATH.some((p) => full.includes(sep + p + sep))) continue;
    out.push(full);
  }
  return out;
}

function scanFile(file) {
  const rel = relative(ROOT, file).split(sep).join('/');
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  const violations = [];
  const untokenised = [];
  const documented = [];

  lines.forEach((line, i) => {
    // Skip comment-only lines - examples in docblocks are not shipped styling
    const trimmed = line.trim();
    if (trimmed.startsWith('*') || trimmed.startsWith('//')) return;

    for (const rule of VIOLATION_RULES) {
      for (const m of line.matchAll(rule.pattern)) {
        const entry = {
          file: rel,
          line: i + 1,
          rule: rule.id,
          category: rule.category,
          label: rule.label,
          match: m[0],
          hint: rule.hint,
        };

        const spacing = m[0].match(SPACING_ARBITRARY);
        if (spacing) {
          const reason = reasonFor(lines, i, spacing[1]);
          if (reason) {
            documented.push({ ...entry, reason });
          } else {
            violations.push({
              ...entry,
              category: 'Spacing',
              label: 'Off-scale spacing with no reason given',
              hint: 'Move it to a step, or say in one line why it is off scale',
            });
          }
          continue;
        }

        violations.push(entry);
      }
    }

    for (const rule of UNTOKENISED_RULES) {
      for (const m of line.matchAll(rule.pattern)) {
        untokenised.push({
          migrating: rule.migrating === true,
          file: rel,
          line: i + 1,
          rule: rule.id,
          category: rule.category,
          match: m[0],
        });
      }
    }
  });

  return { violations, untokenised, documented };
}

// ---------------------------------------------------------------------------
// Reporting
// ---------------------------------------------------------------------------

function groupBy(items, key) {
  const map = new Map();
  for (const item of items) {
    const k = item[key];
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(item);
  }
  return map;
}

function componentOf(file) {
  const m = file.match(/src\/components\/([^/]+)\//);
  return m ? m[1] : file;
}

function printReport(violations, untokenised, documented, fileCount) {
  const line = '-'.repeat(72);

  console.log('');
  console.log('Design token check');
  console.log(line);
  console.log(`Scanned ${fileCount} shipped component files`);
  console.log('');

  // --- Violations ---
  console.log(`VIOLATIONS - hardcoded values that break the token rule: ${violations.length}`);
  console.log(line);
  if (violations.length === 0) {
    console.log('  None. Every value comes from a token.');
  } else {
    for (const [category, items] of groupBy(violations, 'category')) {
      console.log(`\n  ${category} (${items.length})`);
      for (const v of items) {
        console.log(`    ${v.file}:${v.line}  ${v.match}`);
      }
      console.log(`    -> ${items[0].hint}`);
    }
  }

  // --- Recorded exceptions ---
  console.log('');
  console.log(`DOCUMENTED OFF-SCALE SPACING - allowed, the code says why: ${documented.length}`);
  console.log(line);
  if (documented.length === 0) {
    console.log('  None.');
  } else {
    console.log('  Each of these is an optical choice with its reason beside it.');
    const tagged = documented.map((d) => ({ ...d, component: componentOf(d.file) }));
    for (const [component, items] of groupBy(tagged, 'component')) {
      console.log(`    ${component.padEnd(14)} ${items.map((i) => i.match).join('  ')}`);
    }
  }

  // --- By category, split by whether a token exists yet ---
  const byCategory = groupBy(untokenised, 'category');
  const rows = [...byCategory.entries()]
    .map(([category, items]) => ({
      category,
      uses: items.length,
      migrating: items.every((i) => i.migrating),
      components: new Set(items.map((i) => componentOf(i.file))).size,
      values: [...new Set(items.map((i) => i.match))].sort(),
    }))
    .sort((a, b) => b.uses - a.uses);

  const describe = (r) => {
    console.log(`\n  ${r.category}`);
    console.log(`    ${r.uses} uses across ${r.components} components`);
    console.log(`    distinct values: ${r.values.join(', ')}`);
  };

  const missing = rows.filter((r) => !r.migrating);
  const migrating = rows.filter((r) => r.migrating);

  console.log('');
  console.log(
    `UNTOKENISED CATEGORIES - no token exists yet: ${missing.reduce((n, r) => n + r.uses, 0)} uses`
  );
  console.log(line);
  missing.forEach(describe);

  console.log('');
  console.log(
    `TOKENISED, NOT YET MIGRATED - a token exists and these do not use it: ${migrating.reduce((n, r) => n + r.uses, 0)} uses`
  );
  console.log(line);
  console.log('  Each of these names the same value its token does, so none of them is broken.');
  console.log('  They are a rename backlog, not a design decision.');
  migrating.forEach(describe);

  console.log('');
  console.log(line);
  console.log(
    `Summary: ${violations.length} violations, ${documented.length} documented spacing exceptions, ${missing.length} untokenised categories, ${migrating.length} awaiting migration`
  );
  console.log('See MISSING-TOKENS.md for the proposed tokens for each category.');
  console.log('');

  return rows;
}

function writeMarkdown(violations, untokenised, documented, rows, fileCount) {
  const out = [];
  out.push('# Token Report');
  out.push('');
  out.push('Generated by `npm run check:tokens -- --markdown`. Do not edit by hand.');
  out.push('');
  out.push(`Scanned **${fileCount}** shipped component files.`);
  out.push('');
  out.push(`- **${violations.length}** violations — hardcoded values that break the token rule`);
  out.push(`- **${rows.length}** untokenised categories — no token exists yet`);
  out.push('');
  out.push('---');
  out.push('');

  out.push('## Violations — where the token rule is broken today');
  out.push('');
  if (violations.length === 0) {
    out.push('None. Every value comes from a token.');
  } else {
    for (const [category, items] of groupBy(violations, 'category')) {
      out.push(`### ${category} — ${items.length}`);
      out.push('');
      out.push('| File | Line | Value | Fix |');
      out.push('| --- | --- | --- | --- |');
      for (const v of items) {
        out.push(`| \`${v.file}\` | ${v.line} | \`${v.match}\` | ${v.hint} |`);
      }
      out.push('');
    }
  }

  out.push('---');
  out.push('');
  out.push('## Documented off-scale spacing — recorded exceptions');
  out.push('');
  out.push(
    'An off-scale spacing value is allowed when the code says why. These are not violations; they are optical choices with their reason recorded beside them.'
  );
  out.push('');
  if (documented.length === 0) {
    out.push('None.');
  } else {
    out.push(
      "Grouped by value, so a repeat is visible. **The same value in three or more components is not one person's eye — it is an unnamed concept**, and belongs on the scale or in a tier-3 token rather than here."
    );
    out.push('');
    const byValue = groupBy(
      documented.map((d) => ({ ...d, value: d.match.replace(/^mdt-[a-z-]+-\[|\]$/g, '') })),
      'value'
    );
    const order = [...byValue.entries()].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]));
    for (const [value, items] of order) {
      const components = new Set(items.map((i) => componentOf(i.file)));
      const flag = components.size >= 3 ? ' — **repeated across 3+ components**' : '';
      out.push(`### ${value} — ${items.length} use(s) in ${components.size} component(s)${flag}`);
      out.push('');
      out.push('| Where | Class | Reason given |');
      out.push('| --- | --- | --- |');
      for (const d of items) {
        const reason = (d.reason || '').replace(/\|/g, '\\|').slice(0, 300);
        out.push(`| \`${d.file}:${d.line}\` | \`${d.match}\` | ${reason} |`);
      }
      out.push('');
    }
  }
  out.push('');
  out.push('---');
  out.push('');
  out.push('## By category — where a token is missing, and where one exists but is not used');
  out.push('');
  out.push(
    'A row marked **migrating** has tokens already; its uses name the same values the tokens do, so they are a rename backlog rather than a missing decision.'
  );
  out.push('');
  out.push('| Category | Token exists? | Uses | Components | Distinct values in use |');
  out.push('| --- | --- | --- | --- | --- |');
  for (const r of rows) {
    const state = r.migrating ? 'yes — migrating' : 'no';
    out.push(
      `| ${r.category} | ${state} | ${r.uses} | ${r.components} | ${r.values.map((v) => `\`${v}\``).join(' ')} |`
    );
  }
  out.push('');

  for (const [category, items] of groupBy(untokenised, 'category')) {
    out.push(`### ${category}`);
    out.push('');
    out.push('| File | Line | Value |');
    out.push('| --- | --- | --- |');
    for (const i of items) {
      out.push(`| \`${i.file}\` | ${i.line} | \`${i.match}\` |`);
    }
    out.push('');
  }

  writeFileSync(join(ROOT, 'TOKEN-REPORT.md'), out.join('\n'), 'utf8');
  console.log('Wrote TOKEN-REPORT.md');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const markdown = args.includes('--markdown');
const spacingReasons = args.includes('--spacing-reasons');

const files = collectFiles(SCAN_DIR);
const allViolations = [];
const allUntokenised = [];
const allDocumented = [];

for (const file of files) {
  const { violations, untokenised, documented } = scanFile(file);
  allViolations.push(...violations);
  allUntokenised.push(...untokenised);
  allDocumented.push(...documented);
}

const rows = printReport(allViolations, allUntokenised, allDocumented, files.length);

if (markdown) {
  writeMarkdown(allViolations, allUntokenised, allDocumented, rows, files.length);
}

/*
 * The spacing-reason ratchet.
 *
 * Unlike --strict, this one can be switched on TODAY, because the count it guards
 * is already zero: every off-scale spacing value in the library carries its reason
 * as of 2026-12-16. The day a category reaches zero is the only day locking it is
 * free; after the next bare one lands, the lock becomes somebody's cleanup.
 */
const bareSpacing = allViolations.filter(
  (v) => v.label === 'Off-scale spacing with no reason given'
);

if (spacingReasons && bareSpacing.length > 0) {
  console.error('');
  console.error(`FAILED: ${bareSpacing.length} off-scale spacing value(s) with no reason given.`);
  for (const v of bareSpacing) {
    console.error(`  ${v.file}:${v.line}  ${v.match}`);
  }
  console.error('');
  console.error('Either move it to a step, or write one line above it saying why it is off scale.');
  process.exit(1);
}

if (strict && allViolations.length > 0) {
  console.error(`FAILED: ${allViolations.length} token violations. Fix them or add the tokens.`);
  process.exit(1);
}
