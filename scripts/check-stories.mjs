/**
 * Load every story in a browser and fail on a runtime error.
 *
 * WHY THIS EXISTS. The chart components are tested with `echarts/core` mocked, because jsdom has
 * no layout and no SVG measurement, so a unit test asserts the OPTION rather than the drawing. A
 * mocked `setOption` accepts anything. On 2026-12-13 a zones gauge with no `zones` handed ECharts
 * an empty colour list; the unit test asserted that empty list and passed, and the real engine
 * read `[i][1]` off it and threw, taking the whole Storybook page down. Nothing in the suite could
 * have caught it. A browser can, in about three minutes.
 *
 * Needs a Storybook running:
 *
 *   npm run storybook                 # in one terminal
 *   npm run check:stories             # in another
 *   npm run check:stories -- chart    # only the stories whose title matches
 *
 * Reports only; it does not run in CI, for the same reason `check:tokens` does not — a gate that
 * needs a dev server and four minutes is a gate people learn to route around. Run it when you have
 * changed something that draws.
 */
import { chromium } from 'playwright';

const HOST = process.env.STORYBOOK_URL ?? 'http://localhost:6006';
const filter = process.argv[2];
/** How long a page is given to draw and to throw. A docs page renders every story on it. */
const SETTLE = { story: 1400, docs: 2600 };

/** Noise a page reports that is not the page's fault. */
const IGNORE = [/ResizeObserver loop/i, /Failed to fetch dynamically imported module/i];

const index = await fetch(`${HOST}/index.json`).then((r) => r.json());
const entries = Object.values(index.entries ?? index.stories ?? {});
const wanted = entries.filter((e) => filter === undefined || new RegExp(filter, 'i').test(e.title));

if (wanted.length === 0) {
  console.error(`no stories matched ${String(filter)}`);
  process.exit(1);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
let seen = [];
page.on('pageerror', (e) => {
  const line = e.message.split('\n')[0].slice(0, 160);
  if (!IGNORE.some((r) => r.test(line))) seen.push(line);
});

const broken = [];
for (const entry of wanted) {
  const docs = (entry.type ?? 'story') === 'docs';
  seen = [];
  await page
    .goto(`${HOST}/iframe.html?id=${entry.id}&viewMode=${docs ? 'docs' : 'story'}`, {
      waitUntil: 'load',
    })
    .catch(() => undefined);
  await page.waitForTimeout(docs ? SETTLE.docs : SETTLE.story);
  if (seen.length > 0) broken.push({ id: entry.id, errors: [...new Set(seen)].slice(0, 2) });
}
await browser.close();

const label = filter === undefined ? 'stories' : `stories matching "${filter}"`;
if (broken.length === 0) {
  console.log(`\u001b[32mstories ok\u001b[0m  ${String(wanted.length)} ${label}, none threw`);
  process.exit(0);
}
console.error(
  `\u001b[31m${String(broken.length)} of ${String(wanted.length)} ${label} threw\u001b[0m`
);
for (const b of broken) console.error(`  ${b.id}\n    ${b.errors.join('\n    ')}`);
process.exit(1);
