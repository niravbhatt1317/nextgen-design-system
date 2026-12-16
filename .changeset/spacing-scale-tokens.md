---
'@mtdt/nextgen-design-system': minor
---

**The spacing scale becomes tokens** — sixteen steps, `--mdt-space-0` through `--mdt-space-2000`,
the first non-colour scale minted under the token rulings of 15 December. Added names only; nothing
removed and nothing renamed.

**Three more steps on 17 December: `--mdt-space-450` (18px), `--mdt-space-550` (22px) and
`--mdt-space-700` (28px).** Nineteen steps in all. These are the first that name a value Tailwind
does not have, and they exist because the scale was measured against the console as well as this
library: each is used about 31 times across the platform, where the library alone showed 3 or 4.
28px was invisible from here twice over - the library writes it as `p-7`, a real Tailwind step that
no escape scan flags, and the scale jumped 24 to 32 straight past it. Added names only.

**No pixels move.** Every value is byte-for-byte what the Tailwind step it replaces compiles to, and
Tailwind's own steps are kept rather than replaced, so `mdt-p-2` still works and still means 8px.
Verified against the published `dist/styles.css` with old classes beside new, in light, in dark, and
at a 20px root font size.

**rem, not px**, and that is the load-bearing part: a px scale would compare equal at the default
font size and then pin every gap in the library while an enlarged reader's text grew around it.

**The number is a ratio to the 4px base, not a position in a list.** `space-100` is 4px, `space-050`
is half of it, `space-200` is twice. A position-number cannot take a new step without renaming its
neighbours; a ratio can. `space-250` is that already — 10px had 137 uses and no name.

**Utilities carry the namespace**: `mdt-p-space-200`, not `mdt-p-100`. Tailwind's numbers are a
ratio to 4px and these to 8px, so a bare number would mean 400px to one reader and 8px to another.

**One default changed, and it is a default rather than a variant:** `src/utils/cn.ts` now declares
the scale to the class merger. Without it `cn('mdt-p-space-100', 'mdt-p-space-400')` keeps both
classes and the browser applies the alphabetical winner — the same defect that rendered a
`color="error"` button black. Consumers calling `cn()` get the fix whether or not they use the new
utilities; no consumer class behaves differently than before.

**Badge is migrated** as the proof that a token nothing uses is a token nothing verifies. Its gap and
padding read `--mdt-space-*` on all three sizes and on the icon-only reset. Its heights and icon
sizes deliberately did not change: a chip's height is a sizing decision, not a spacing one.

Also marks spacing done in `MISSING-TOKENS.md`, retiring the superseded 4px-base proposal there, and
documents the scale in `TOKENS.md`, whose census goes 336 → 352.

**Three more on 17 December: `--mdt-space-025` (1px), `--mdt-space-075` (3px) and
`--mdt-space-125` (5px).** Twenty-three steps. These are the three values with the most platform
demand — 44, 32 and 35 uses — and the 8px base could never have named any of them; the move to a
4px base is what made them expressible.

**`--mdt-space-025` is the one step quoted in px rather than rem.** Every 1px use in the library
aligns to a border — a tab pulled down so its own edge sits on a strip's hairline, a table head's
vertical padding, a scrollbar thumb inset in a 10px track. A border is one device pixel and does not
grow with the reader's font size, so a hairline in rem would drift to 1.25px at a 20px root while
the line it aligns to stayed at 1. Tailwind makes the same call: `px` is the only one of its spacing
steps that is not rem. 3px and 5px **are** rem, because they are rhythm rather than alignment.
