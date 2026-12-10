---
'@mtdt/nextgen-design-system': minor
---

The side drawer, section by section - Nikhil's Side Drawer spec (2026-11-03 to 2026-11-05), built from the
library's parts and shown in Storybook under **New Components / Side Drawer** with its sub-pages Header, Header
section, Footer and Sizes: six stories - three detail drawers (detail view, identity view, tabbed view), a form, a
wizard and the anatomy - each composed from a header kind, a header section kind, a count of banners, a body kind and
a size as controls, live on a mock page at true size; the Header and Footer pages show the title row and the footer
alone. **Foundation / Side drawer structure** is the page beside Page structure: where a drawer's sections go and
how they behave - the sections table (header 60 · band 58 · banners · header section · tab strip 48 · body · footer
65), the rules, and twelve live wireframe drawers drawn with the real frame and flat blanks.

Merged onto 2.4.0, which carries Pranjal's side panel (#189), the row family (#196) and KpiCard's `filled` variant:
the stories use `RowList`, `KpiCard variant="filled"`, `SheetField` / `SheetFields` and the guard's `leave()` from
there rather than copies of their own.

**New, opt-in:**

- `SheetBody` gains `lead`, `tabs` and `tab`. With a `lead` (the banners and the identity band) the body becomes the
  one scroller the fleet drawers have: the lead scrolls away edge to edge, the `tabs` strip sticks to the top on the
  page's paper with the frame's inset (one hairline, never two), the content is always tall enough for the strip to
  pin, the scrollbar is hidden where a strip pins, and a change of `tab` brings a body scrolled past the strip back
  to it. A `BannerStack` placed in the lead takes the frame's inset as its gutter. Inside a `SheetNavigation` the
  body remembers where each page was scrolled to, so back returns there (`useSheetPageScroll`, exported). Without
  `lead` or `tabs` the body renders exactly as before.
- `SheetFigures` - a record's standing numbers on the identity's own ground: the library `KpiCard` itself on its
  quiet fill (`variant="filled"`, `size="sm"`), as the console's Users contact card and both fleets' Figures use it -
  two to four figures as its segments sharing the width, the label 12/500 in the secondary ink over the value 13/500
  at text size, a `warning` or `danger` figure keeping its tone on the number (the fleet drawers' FigValue), a figure
  with `onOpen` the card's clickable segment with the card's own hover cue. Four go two by two in the 480 drawer (the
  card wraps, as the collector drawer's does). Goes in `SheetIdentity`'s children.
- `SheetTitleMenu` - a drawer title that is a choice («Text ▾», the attribute drawers' type): the words read as the
  title with a chevron, the menu lists the options in their groups with glyphs, a tick on the current one and a
  search box at eight or more; ↑ ↓ on the closed title step without opening; `locked` renders plain text.
- `SheetSwitcher` - the ⇅ title of a page with siblings («Metrics 2/4 ⇅»): the current name with a small count
  (`count={false}` drops it), a list of the siblings on click, ↑ ↓ on the closed title to step through them with
  focus staying put. Goes as the last crumb's label of a `Breadcrumb variant="drawer"`, or alone in `SheetTitle`.
- Both title choices wear the console's measures (its attribute-type title and its module switcher, read off it
  2026-11-12): the drawer title's 14/600 on a 20 line, a box 32 tall with 8 either side pulled 8 to the left, 6
  before the glyph. `SheetTitleMenu`: a 6 corner, neutral-20 under the pointer and while open, the ▾ 16 in
  neutral-90. `SheetSwitcher`: an 8 corner, the secondary fill under the pointer and while open, the ⇅ 16 in the
  faint ink (#8FA0BD) on a 1.5 line.
- `SheetContent` gains `container` - where the panel is portalled; a transformed container holds the panel inside
  it (a product shell with its own root, or a gallery showing a drawer inside a mock page).
- `BannerStack` gains `rotate` (ms; the collector drawer's 10000): every `rotate` ms while collapsed and left alone
  the next notice comes to the front, the new one fading in over the old (400 ms) and the rail's lit tick following;
  never while fanned, pinned, hovered or focused, or while the page is hidden; after the last, back to the worst.
  Off unless given. Ported from the console's BannerStack.jsx (Nikhil, 2026-10-30, the collector drawer).

**Changed defaults, named:**

- **The drawer trail has its back button again** (Nikhil, 2026-12-09: "keep the ‹ back arrow", over the
  2026-10-26 trail with no back button in #189). `Breadcrumb variant="drawer"` given `onBack` draws a ghost ‹ and
  a 1 × 16 nick in neutral-30 before the trail, ten apart: the ‹ goes one page up, named "Back to <the page
  before>" (`backLabel`), and every earlier step given an `onSelect` or an `href` is still a way back, named by its
  own words. `SheetNavigationTitle` passes `onBack`, so **every SheetNavigation drawer shows the ‹** on a page
  after the first, and focus lands on it after a push. `onBack` no longer stands in for the step before the last.
  Under the pointer an earlier step's underline is dashed (it was solid), as every line that shows on hover is.
- **`SheetSection`s are split by a hairline again** (Nikhil, 2026-12-09: "keep my hairline"): `--mdt-divider`, 22
  above and 22 below it, the Users drawer's divider - it was 32 apart with nothing drawn (#189). This is the profile
  drawer's look, and the default. **An object drawer turns it off** with the new `SheetBody dividers={false}`, and
  its sections stand 32 apart with nothing drawn, as before (Nirav, 2026-12-10). The heading, hint and content
  measures are #189's, unchanged.
- Every other hairline a drawer draws - under `SheetHeader`, under `SheetBand`, under the pinned tab strip, over
  `SheetFooter` - reads the new `--mdt-divider` (neutral-20, the console's `--mdt-border`); it read the library's
  border token, two steps darker.
- The line under a tab strip - in `SheetBand` or `SheetBody`'s pinned strip - runs edge to edge in the tabs' own
  neutral-30, the strip pulled 1 down so its own line sits on it (the fleet drawers'); it was the strip's inset
  line alone.
- `SheetBody` draws the console's scrollbar where nothing pins: a 10 bar, the thumb a pill in neutral-20, no track;
  where a strip pins the bar stays hidden.
- `SheetIdentity`: the name in the heading ink (neutral-150, as the title and the section heads; it was the
  foreground), the lines in the drawers' muted ink (neutral-50, the console's `t.muted`; it was the muted
  foreground), their parts split by a 1 × 14 hairline in neutral-40 (the fleet drawers' line; `metaLine` takes
  `{ rule }`, ActionCard keeps its 10 in neutral-20), whole parts wrapping onto the next line when short of room.
  Inside a `size="sm"` (480) drawer with `actions` the actions drop under the name, so the name keeps its room; at
  md, lg and xl, and without `actions`, nothing changes.

**In the stories:** the inset follows what the drawer is for - 20 on a record at every width, 24 on a task and
20 at 480 - as every record drawer of the console has it; the footer's status line is the console's status word,
12/500 in neutral-90; helper lines are in the faint ink; the stage's scrim closes the drawer, as ✕ and Escape do.
`Breadcrumb` keeps its "Drawer · three steps" story, now with the ‹.

**New public names:** `SheetFigures`, `SheetTitleMenu`, `SheetSwitcher`, `useSheetPageScroll`; the types
`SheetFigure`, `SheetFiguresProps`, `SheetTitleMenuOption`, `SheetTitleMenuProps`, `SheetSwitcherItem`,
`SheetSwitcherProps`; `SheetBodyProps.lead/tabs/tab/dividers`, `SheetContentProps.container`, `SheetSwitcherProps.count`,
`BannerStackOwnProps.rotate`. No new tokens.

Reused: Sheet (the drawer frame), SheetIdentity, SheetSection, SheetField, SheetFields, SheetNavigation,
Breadcrumb (drawer), BannerStack, Banner, Tabs, Stepper, KpiCard, RowList, ActionCard, SelectableCard, Card, Table,
Input, Select, Textarea, Checkbox, MotadataSwitch, Form/useForm, CodeWell, ConfirmDialog, DropdownMenu, Popover,
Command, IconTile, Badge, Button, Icon. Built new, after `npm run find` came back empty: `figures` / `fact strip`
(SheetFigures), `title menu` (SheetTitleMenu), `switcher` (SheetSwitcher), `sticky tabs` / `scroll away band`
(SheetBody lead + tabs).
