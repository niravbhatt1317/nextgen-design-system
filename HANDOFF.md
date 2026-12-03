# Handoff — 2026-12-03

## Read first

**2.4.0 is published.** `@mtdt/nextgen-design-system@2.4.0` is live on npm — 1.5 MB packed,
6.8 MB unpacked, 3,033 files, provenance attested (sigstore `logIndex 3688744731`). **npm
reads 2.4.0; `main` is one commit past it** at `9408f5592` with **4 unreleased changesets**
(3 minor, 1 patch), so the next release is 2.5.0. No open pull requests.

```
9408f559  feat(card): borderless surface, a 16 inset, Storybook sections   (#201)
04de26d1  chore(release): 2.4.0                                            (#200)
7245f3c1  fix(table): a row opens from a side panel                        (#192)
1d34de41  feat: the row family — RowList, SelectableRow, LogRow, Timeline  (#196)
5e6139e2  feat: OrgCard, PickCard, ProblemRow, Banner's page strip         (#197)
c23fd8cb  feat: the console's form parts — RequiredMark, CopyTip, Slider   (#195)
84e3021c  chore: three rulings from the table-refinements pile             (#193)
19d7cf59  feat(popover): one popover, three variants                       (#199)
113b7c7b  feat: InfoTip glyph-only hover, lighter IconTile, filled tabs    (#194)
a4ddccc7  feat: console ports — 10 new components, opt-in options on 6     (#188)
82012e1a  fix(select): honour a controlled value cleared back to nothing   (#198)
9cf48c86  feat(chart): the Health charts and zones gauge, ten colours      (#190)
c15bbe21  feat(sheet): the side panel as the console draws it              (#189)
```

**How publishing works here, because it is not what you expect.** `release.yml` is
`workflow_dispatch` only, `publish` defaults to **false** (a dry run that leaves an installable
tarball as an artifact), and it uses **Trusted Publishing over OIDC with no token anywhere**.
npm verifies the identity GitHub mints against the trusted publisher on the package, which names
this repo **and this exact workflow file** — renaming `release.yml` breaks publishing until that
entry is updated. Confirmed Valid on 2026-11-04. The workflow's own comment puts it best:
_"Publishing is a deliberate act, not something a merge does behind your back."_

**Two propagation traps after a publish**, both hit on 2.4.0 and both look like failure:
metadata lands on the registry before the tarball blob, so `npm install` resolves the version
and then **404s on the download** for several minutes; and `npm view` serves a cached packument,
so it reports the old version well after the registry has moved on. Use
`curl -s https://registry.npmjs.org/@mtdt%2Fnextgen-design-system` and `npm --prefer-online`.

Then `CLAUDE.md` — and note it still says the project lives at
`G:\Claude Project\...`, which is the old Windows machine. It is
`~/Claude-Projects/Next-Gen/AI Ready Design System`.

---

## The one thing to understand about 2.0.0

**Dark mode is `[data-theme="dark"]` and the values come from the colour map.**
A theme built against 1.0.0's hand-written dark block will shift — the switch
survives an upgrade, the exact colours do not. That is the whole of the major.

**`class="dark"` still works**, deliberately, as a dated migration aid: the
generated block carries both selectors (`.dark,[data-theme=dark]` in the shipped
CSS) and the `dark:` variant is configured for both. **It goes in 3.0.0**, and
nothing in this library sets it.

**The second selector must stay an attribute selector.** `tailwind.config.ts`
writes it `[class~="dark"]`, not `.dark`, and that is not style: with
`prefix: 'mdt-'` Tailwind prefixes a class even inside a literal variant string,
so `&:is(.dark *)` compiles to `:is(.mdt-dark *)` and matches nothing. I walked
into that trap while adding the aid — the first attempt emitted `:is(.mdt-dark`
beside the good one, under a comment claiming it had been verified. Measure the
built CSS; it is the only way to know.

**Every ramp step carries its own dark value**, so do not write `dark:` classes:
`mdt-bg-blue-10 mdt-text-blue-80` is a pale wash under a dark ink in light and
the reverse in dark, unaided. A `dark:` twin names the _other_ end of the ramp.

---

## In progress

**Nothing open.** No pull requests, clean tree. Measured on `9408f5592`, 2026-12-03:

```
tests          4,545 passing across 159 files
components     97 reachable from the package root (check:exports)
public API     1,154 names and 304 tokens — none ever dropped
               (+196 names, +25 tokens since the 2026-10-11 baseline)
build          clean   ·  typecheck clean  ·  colour gate green
changesets     4 unreleased (3 minor, 1 patch) → next release is 2.5.0
```

**The four unreleased changesets** are #201's: Card's borderless surface and 16 inset, Card's
five changed defaults, `ButtonGroup variant="split"`, and the Stepper's thinner tick. Two of
them change defaults that reach every existing consumer, and both say so in their own words —
that is the rule, and it is the one most often skipped silently.

---

## The console's upgrade — the live thread

**The console is on 2.3.0**, pinned exactly in
`Functional/next-gen-ui/package.json` (line 20), upgraded 2026-11-05 in `8a91b2fb`. npm is on
2.4.0, so they are **one version behind** — not stuck, just not current.

**A path trap when you check this.** From inside `Functional/next-gen-ui`,
`git show origin/staging:package.json` reads the **repo-root** `package.json`, not the console's
— git resolves that path from the repo root. The root file pins `^1.0.0`, which looks alarming
and is a different package set entirely. Always use the full path:
`git show origin/staging:Functional/next-gen-ui/package.json`.

**The `VerticalStepper` blocker is closed.** This file used to record that the console imported
a name that never existed here (the rail is `Stepper layout="vertical"`), and that Create
organization would not load until the import changed. **Zero occurrences in their source today**
— they fixed it on the way to 2.2.0.

**What 2.4.0 carries that they do not have yet.** Twelve pull requests, 87 → 97 components,
4,181 → 4,541 tests, 196 new public names and 25 new tokens, nothing dropped. Most of it was
ported _from_ the console, so the upgrade mostly lets them delete local copies:

|                   |                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| `Select` fix      | a controlled value cleared to `null` no longer leaves Radix uncontrolled (#198) — **a bug the console reported** |
| ten console ports | `KeyValuesBuilder`, `ChipInput`, `TargetBuilder`, `TreeSelect` and six more (#188)                               |
| the row family    | `RowList`, `SelectableRow`, `LogRow`, `KeyValueList`, `Timeline` (#196)                                          |
| Health charts     | the zones gauge and ten `--mdt-chart-*` colours (#190)                                                           |
| the side panel    | title 14, a breadcrumb with no back arrow, pages in place, sections 32 apart (#189)                              |
| `Popover`         | one component, three variants — card, action menu, quick filter (#199)                                           |
| form parts        | `RequiredMark`, `CopyTip`, `OverflowTip`, `Slider` (#195)                                                        |
| `Card`            | `surface="borderless"`, `padding="medium"`, and five changed defaults (#201)                                     |

**Two bugs they reported that nobody has fixed**, both still open in 2.4.0:
`Select.renderValue` is declared in `Select.types.ts:163` and then destructured as `_renderValue`
and thrown away; `AiMark.tsx:170` writes `<stop offset="var(--mdt-ai-gradient-via-position)">`,
which is not a valid SVG attribute value.

**The rule about their repo has not changed.** Read it, run it, do not write it. Use
`git fetch` and `git show origin/staging:<path>` — never `pull`, `checkout`, or a commit.

---

## Pull request previews, and the trap in them

`gh-pages` is the site now, not an artifact. `main` publishes to its root and each
open pull request to `pr-preview/pr-<number>/`. Pages is `build_type=legacy`,
source `gh-pages` at `/`. The public URL did not change.

**Two things will bite whoever touches this next, and both cost an afternoon:**

**1. `.nojekyll` is not optional, and losing it fails silently.** A branch-served
Pages site runs through Jekyll unless the root carries that file, and Jekyll does
not copy Storybook's `assets/` - where every story chunk lives. When it went
missing, the site returned **200**, `index.html` hashed identical to the branch,
and `iframe.html`, `sb-manager/`, `sb-addons/`, `index.json` and the fonts all
served. Only `assets/` was gone, so the shell loaded, the sidebar rendered its
full tree, and **not one story opened**. Nothing reported an error anywhere.

**2. `upload-artifact` drops dotfiles.** The first fix - `touch
storybook-static/.nojekyll` - did nothing, because `actions/upload-artifact@v4`
skips hidden files unless `include-hidden-files: true`, and says so only as one
line in the run log. Both lines are in `ci.yml` now, with the reasoning beside
them. Merging the broken fix would have deleted the hand-restored `.nojekyll` and
emptied the site again, behind a green run and a 200.

The lesson both times: **a 200 from the site proves nothing.** Check a
content-hashed asset, or open a story in a browser.

**Worth watching, not acting on:** `gh-pages` gains a whole Storybook build per
merge, so the repository will grow. The console's design system does not hit this
because its root is pushed by hand. In a few months, truncate that branch's
history.

---

## Next steps

**New since 2.4.0 — none of these is authorised, each is one pull request.**

**A. `SelectOld2.tsx:337` still carries the bug #198 fixed.** Identical line,
`{...(singleValue && { value: singleValue })}` — `&&` cannot tell `null` or `""` from
`undefined`, so a controlled Select cleared back to nothing drops the prop and Radix goes
uncontrolled holding its last pick. The display stays correct; only the event is lost, which is
why it survived so long. `Select.tsx:384` now reads
`value={typeof singleValue === 'string' ? singleValue : ''}`.

**B. The `*Old2` copies have provably drifted.** `TableOld2` imports the _current_ `Avatar`, so
it is not the faithful snapshot its name promises, and `SelectOld2` carries a bug the live one
does not. Worth a deliberate sweep: either freeze them properly or retire them.

**C. `main` has 10+ prettier-dirty files.** Prettier is a pre-commit hook, not a CI gate, so a
commit made any other way lands unformatted and nothing says so. Found by running
`prettier --check` on the whole tree while resolving a conflict. Either gate it in CI or stop
claiming the tree is formatted.

**D. `Select.renderValue` is accepted and thrown away.** Declared at `Select.types.ts:163`,
destructured as `_renderValue` at `Select.tsx:2171` to silence the unused-variable rule. A
consumer passing it gets no error and no effect. Reported by the console.

**E. `AiMark.tsx:170` writes an invalid SVG attribute** —
`<stop offset="var(--mdt-ai-gradient-via-position)">`. `offset` does not accept a custom
property. Reported by the console.

**F. `PopoverAnchor` and `PopoverClose` do not switch on variant.** #199 made `Popover` render
either a Radix Popover or a DropdownMenu depending on `variant`, but those two parts stay
`PopoverPrimitive.*` unconditionally (`Popover.tsx:108` and `:150`), so using either inside a
menu variant throws a Radix context error. Documented in JSDoc only.

**G. Storybook has no Patterns or Behaviours section**, and the content for both already exists
— it is just unindexed. `Foundation/Page structure` holds nine arrangement stories and four
behaviour stories; `New Components/Drawer` holds six; `TableCellRecipes` is stranded inside
deprecated `TableOld`. Measured: of 96 components, **all 96 have JSDoc but only 21 contain any
"when to use / do not use / instead of" wording** — the docs explain why a thing is built the
way it is, not when to reach for it. The shape that avoids a second place to maintain:
behaviours stay on the component as a tagged JSDoc section (`@useWhen`, `@behaviour`), patterns
get a real top-level section because they are cross-component and have no owner. Teaching
`scripts/extract-capabilities.mjs` the tags would then feed Storybook, `npm run find`,
`capability-catalog.json` and the MCP server from one piece of writing. Today the extractor
takes **only the first sentence** of each JSDoc.

**H. The sidebar is organised by churn, not by kind.** `New Components` / `Components` /
`Deprecated` answers "has anyone touched this lately" (Pranjal's rule, 2026-11-04). That is a
maintenance axis. Nothing in the sidebar answers "how do I build a page", which is the question
a consumer arrives with.

**I. The `observeops-ds` MCP server is configured but returns 404.** Its tools are exactly the
shape of the missing layer — `get_recipe`, `get_contract`, `get_layout`, `get_theme`,
`get_component`, `search_components`, `resolve_token`, `list_gaps`, `validate_usage` — and it
has never been used. There is no `.mcp.json` in this repo; the only record of it is this file.
**Find out what it serves before building a catalogue server** (see item 9 below).

---

**1. `CodeWell surface="dark"` is wrong in dark mode**, and it is the only live
`dark:` pair left that is a colour. The terminal look wants a ground that
deliberately does **not** follow the theme, and `neutral-160` flips to `#E3E8F2`,
so the well renders as a near-white slab. Written up in `MISSING-TOKENS.md` under
_"A surface that does not follow the theme"_ — it needs a token, not a guess.
`New Components/CodeWell → Surfaces` in dark shows it.

**2. `Select` nests a button inside a button.** Its many-value field renders an
option button inside the trigger button — invalid HTML, and the inner control is
**unreachable by keyboard**. It predates all of this, was live in 0.6.0, and has
now shipped in 1.0.0, **2.0.0 and 2.1.0**. Still the most serious thing
outstanding, and it has survived two majors and a minor without anybody deciding
on it. A 2.1.1.

**3. `check:tokens` reports 231 violations** across 10 untokenised categories,
from 216 a day ago and 100 five weeks ago. **This number is hardcoded values, not
tokens** — the handoff called it "the token count" for weeks, which is why it read
as healthy growth rather than a ratchet nobody is holding. (The package defines
279 tokens; that is the separate number `check:api` guards.) `check:tokens`
reports without failing, so nothing has stopped the climb. **Grandfather the
current count and block new ones** — the shape `check:exports` and the colour gate
both use.

**4. A palette decision is parked in `MISSING-TOKENS.md`** under _"Colour — a
neutral step between 40 and 50"_. The ramp jumps `#CBD3E1 → #8FA0BD`, its widest
gap. `Switch` hit it first and carries a raw `#B9C3D4` — which is also why its
`dark:` twin is the second one still standing.

**5. The parity gate has never run here.** `scripts/parity.cjs` needs the console
on `:4187`; without it the gate stays off. Nobody has run it on this machine, so
the twins in `scripts/parity/twins/` are unverified against anything.

**6. Fourteen deprecated families have now shipped under two majors** — seven
`*Old`, seven `*Old2`. 1.0.0 was the moment to say when they go, then 2.0.0 was,
then 2.1.0, and nobody has. `check:api` makes retiring them a deliberate act now: dropping
their names needs `--record --reason`, which is the right shape, but somebody
still has to name the release.

**7. `TableOld2` is not a faithful snapshot.** It imports the _current_ `Avatar`,
`Input`, `Toolbar` and `Checkbox`, so it renders the old table wearing this
release's one-letter avatar and 32px field. And since the switch moved, the two
`.dark .tbl-old2` rules in `tableOld2.css` (lines 85 and 249) are **dead** — the
only ones left in the library. They bump a wash from 6% to 18% and swap a
divider, so the deprecated table still renders in dark, just a shade flatter than
the snapshot it is meant to be. Left alone deliberately: spelling them
`[data-theme='dark']` would restore the look while sliding past the colour gate,
which counts `.dark` and not the attribute — and whether a frozen copy should
carry a private dark rule at all is a question for whoever retires the family.

**8. Close issues #1, #2, #5** — Stat/KPI tile, Banner, Wizard stepper are built.
Still open: **#4** Empty state, **#6** Tag input, **#7** `Select.tsx` over the
1000-line limit, **#8** hand-drawn `<svg>` in stories, **#9** nothing checks
one-glyph-one-meaning, **#10** two broken Skeleton stories.

**9. The machine-readable layer is still unserved.** `capability-catalog.json`
ships in the package, but nothing serves it at a URL and there is no `llms.txt`.
**Note:** an `observeops-ds` MCP server is connected to this workspace
(`get_component`, `search_components`, `resolve_token`, `list_gaps`,
`validate_usage`) and has never been used — worth finding out whether it already
serves this before building one.

**10. Twenty-seven icons draw their dots as `r="1"` stroked circles**, so the
stroke width _is_ what fills the centre. At the old default of 2 the dot is
solid; at the stroke ladder's 1.5 it leaves a hole of radius 0.25 units and
becomes a tiny ring. At 16–24px that hole is sub-pixel and reads as a slightly
lighter dot — at `size="xl"` (32px) and any larger custom size it starts to
show. `more-horizontal` is the row-actions menu on every table, so this is not
an obscure corner. `grep -rl 'r="1"' src/components/Icon/icons/` lists all
twenty-seven: `dot`, `more-vertical`, `grip`, `circle-dot`, `accessibility`,
`shopping-cart` and the rest. **Deferred deliberately (Nirav, 2026-10-12)** —
not worth holding the ladder for, and the ladder did not cause it: 1.5 is
Pranjal's pick in #155, and the ladder only keeps it at `md` and above. The fix
is **not** a hand-edit, since `src/components/Icon/icons/` is generated. It is
one rule in `scripts/generate-icons.mjs`, beside the carve-out that already
keeps `fill` on a child for the ten icons that need it: a stroked `circle` with
`r="1"` also gets `fill="currentColor"`. Then re-cut. Strictly non-regressive —
at stroke 2 those dots are already solid, so nothing changes for anyone who
overrides the ladder.

---

## Decisions made

- **The ratchet records additions, not just removals.** Every release runs
  `check-api --record` so new names enter the baseline. An addition left out is
  free to vanish later with every gate green — which is exactly the route the five
  `AdvancedFilter` helpers took out of the package. 2.1.0 recorded six names
  (`InlineTags` and its two prop types, `formatDateTime`, `parseTime`,
  `timeSlots`) and one token (`--mdt-nudge`). Each of the three date helpers was
  checked against the barrel first: recording a name freezes it into the public
  API, so leakage must not be recorded by accident. All three are deliberate, with
  a note at `src/components/index.ts:230`.

- **A renamed export is not a missing capability**, and the two get opposite
  advice. The console upgrade guide says to keep a local copy of anything the
  package lacks — right for a gap, wrong for `VerticalStepper`, where the library
  has the rail under another name. Following it there would vendor a second step
  rail to drift from ours forever. Any guide that carries the keep-it-local rule
  has to carve out renames explicitly.

- **An upgrade does not also delete things.** The reply tells the console to switch
  the `VerticalStepper` import and **leave the local file alone**. We cannot see
  what else imports it, and an upgrade that also removes a component is two
  changes failing as one. Retiring it is a separate, visible decision.

- **A resolving import is not a passing review.** `Stepper layout="vertical"` and
  `InlineTags` replace components built here from the ruling, while the console's
  were built against a design. So the reply names the screens — Create
  organization for the rail; Create organization, Edit details and the
  organization header for the tags — and asks for a designer's eyes in both
  themes before the upgrade counts as done. Where they differ the photo decides,
  and if the console's is right **the library changes to match**, rather than the
  console patching locally and drifting.

- **A published name never leaves by accident.** `check:api` compares the built
  `dist/` against `scripts/api-baseline.json` and fails on any removal; a
  deliberate one needs `--record --reason`, which keeps the reason in the file
  and shows the dropped names as deleted lines in review. It reads a committed
  baseline rather than querying npm, because a gate that needs the network fails
  when the network does. **It was tested by reproducing the break it exists for**
  — take the five AdvancedFilter aliases back out and it names all five, exits 1.

- **When a name moves, export both.** The old beside the new costs nothing and
  breaks nobody. "One or the other" was the wrong shape for the question during
  the #121 fold, and the console paid for it three weeks later.

- **The fold is a merge commit, not a squash.** #121's five commits are in the
  history; the resolution is the merge commit's own diff.

- **Every conflict went to the newer side, file by file** — not to a branch. That
  is why seven of main's fixes survived a merge of a branch that post-dates them.

- **The `dark:` sweep went in with the switch, not after it.** The PR retired them
  family by family "so every removal changes nothing on screen"; once the switch
  is `data-theme`, that stops being true for the files it did not reach, and the
  merge would have shipped a visible regression in ten components.

- **`CodeWell` was left broken rather than guessed at.** A missing token is a
  design decision. `mdt-bg-black` would have worked and would have been a raw
  value wearing a token's name.

- **A renamed public export is breaking**, so the PR's aliased `AdvancedFilter`
  barrel lost to the one 1.0.0 published.

- **`--mdt-faint` points at the ramp rather than restating a value.** The ramp
  _does_ hold `#8FA0BD`; `neutral-50`'s own comment was wrong.

---

## Gotchas & notes

- **Check for stacked pull requests before `--delete-branch`.** Already below as
  a rule; this session it was finally done the right way — `gh pr list --state
open --base <branch>` on each of #141, #144 and #145 before merging, all zero.
  Run the check, do not remember whether anything was stacked.

- **`npm view` lags a successful publish by about two minutes.** 2.1.0 reported
  `2.0.0` for five consecutive checks after `+ @mtdt/nextgen-design-system@2.1.0`
  appeared in the log, then flipped. Read the publish step — it names the sigstore
  log index — and treat a stale `npm view` as lag, not failure.

- **A child process gets the project path unquoted.** `changeset version` printed
  `/bin/sh: /Users/niravbhatt/Claude-Projects/Next-Gen/AI: No such file or
directory` and carried on: the directory name has spaces. It did the work, but
  anything it delegates to a shell can silently not run. Check the result rather
  than the exit code.

- **A monitor whose `jq` is malformed reports nothing and looks patient.** One
  watch here had an unclosed quote in its filter, so it emitted no events for its
  whole window while `main` went green — indistinguishable from "still running".
  An expiry with zero events is a bug in the filter, not quiet success.

- **A green local run says nothing about the pixels.** Every one of the nineteen
  dark twins passed 3,600 tests while painting a near-white control. Render the
  story in both themes and look at it: `npx http-server storybook-static -p 4196`,
  then `iframe.html?id=<story>&globals=theme:dark`, and wait for the story root to
  hold real text — Storybook answers instantly with a spinner.

- **Do not stack test runs on this machine.** 16 GB. Three suites failed under a
  stacked run and all three passed alone; two of them were the known flake and one
  was a genuine 5-second timeout. One at a time, `--maxWorkers=2`.

- **A `describe` gets its own timeout.** `describe('DataTable', { timeout: 20000 })`
  does not cover a sibling `describe` in the same file.

- **`git commit` after a merge writes the merge commit.** Resolve, `git add -A`,
  then `git commit -F <file>` — the two parents are kept automatically.

- **Piping a long run through `grep` buffers everything** — the output file stays
  empty until it finishes, and if you redirect the _grep_ you cannot read the
  detail afterwards. Redirect the run, grep the file.

- **A successful publish and `npm view` agreeing are not simultaneous.** 2.0.0
  took about 2½ minutes; 1.0.0 took 210 seconds. Read the step log — it names the
  sigstore log index — rather than a `npm view` a minute later.

- **Ported tests need three passes of renaming, not one** — exported identifiers,
  then CSS classes, then the names that live in the component file rather than the
  barrel.

- **`@deprecated` only works in the JSDoc block immediately before the
  declaration.** A second block above it reads perfectly in a diff and does nothing.

- **A star export defeats a name-level check.** `check-exports.mjs` now knows.

- **Never `--delete-branch` a PR that has another stacked on it.** It auto-closes
  the dependent, and GitHub will neither reopen a PR whose base is missing nor
  retarget a closed one.

- **`gh pr edit` can fail on a GraphQL `projectCards` error** and silently not
  apply. `gh api -X PATCH .../pulls/N --input file.json` works.

- **Row checkboxes need `getByLabelText`** — they sit in an `aria-hidden` subtree.
- **Date tests are timezone-fragile.** Use midday on both sides.
- **The npm registry is unreachable for installs from the sandbox.** Unpack the
  tarball with `tar` and require the built entry, symlinking `node_modules`.
- **`exactOptionalPropertyTypes` is on**; the lint config forbids `as` and `!`.
- **Test files are lint-ignored but typechecked** — `npx tsc --noEmit -p
tsconfig.test.json` separately.
- **`COMPONENT-GAP.md` is public and names four colleagues.** Still undecided.

---

## Waiting on the design owner

**Settled since this table was written:** the console's upgrade (they are on 2.3.0),
`VerticalStepper` (gone from their source), the parity gate (Pranjal runs it — #201 reports 13
twins), and `required_approvals` (`main` now requires one approving review with `CODEOWNERS`).

**Two rulings were made on 2026-11-05 and are in `DECISIONS.md`:** the card footer's note stays
at 3.70:1 below AA, and the two edge colours stay as they are for now.

| Question                                                                                                                                  | Cost to act              |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| **A semantic name for the hairline.** 14 components draw neutral-20, 21 draw the semantic `border`. Deferred 2026-11-05, direction known. | A palette decision       |
| **`Select` nests a button in a button** — invalid, keyboard-unreachable, shipped through two majors and four minors with no decision.     | Half a day               |
| **`CodeWell` needs a theme-invariant surface token** — the terminal ground, still near-white in dark.                                     | A palette decision       |
| **`check:tokens` reports violations and nothing gates it.** Grandfather the existing ones and block new, the shape `check:api` uses?      | An hour to wire the gate |
| **Prettier is a hook, not a gate**, and `main` carries 10+ unformatted files as a result.                                                 | An hour                  |
| **Six console `--mdt-client-view` copper tokens** appeared in their `tokens.css` and were never proposed here.                            | A palette decision       |
| **A neutral step between 40 and 50** — the ramp's widest gap, why `Switch` carries a raw hex.                                             | A palette decision       |
| **Banner's tint is 1.03–1.08:1 on white** now the edge is gone. Deliberate on a card; invisible on a bare page.                           | Confirm or revisit       |
| **Six orphaned `--mdt-feedback-*-border` tokens** — nothing uses them since Banner dropped its edge.                                      | Keep or retire           |
| **Fourteen deprecated families** have shipped under two majors and four minors. When do they go?                                          | A release decision       |
| **The 27 hollow dot icons** — deferred 2026-10-12, fix is one rule in the generator plus a re-cut.                                        | Half a day               |
| **Close issues #1, #2, #5?** All three are built. And #177 is still open.                                                                 | Minutes                  |
| `CLAUDE.md` still points at `G:\Claude Project\...` on a Mac.                                                                             | One line                 |
