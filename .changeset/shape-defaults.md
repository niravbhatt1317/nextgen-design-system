---
'@mtdt/nextgen-design-system': minor
---

Default looks changed. Each of these reaches every consumer on upgrade, so each is named.

**Keyboard focus**

- `Button` (and so the Banner's action): the ring, 2px in the focus colour at a 2px gap. It was a blue-40 edge drawn inside the button.
- The close box of `Dialog` and `Sheet`, and the advanced filter's small buttons: the ring. It was a 1px primary ring with a halo.
- `Tabs` and the `DatePicker` day: a 2px ring inside the edge, in the focus colour. It was 1px (2px on the day) in blue-40.
- `Pagination` links: the ring. They drew Tailwind's default blue at 50%.
- `IconTile`, `Resizable`'s handle, the remove and close marks of `TagPill`, `InlineTags`, `Toast`, `CodeWell`, `Callout` and `Banner`, `InfoTip`, `OverflowCount`, `PhoneInput`'s country button: the ring at a 2px gap. They were at 0 or 1, and two were not in the focus colour.
- `InputGroup`, the `Combobox` trigger, `OTPInput` and the table pager's page number: a primary border and the field halo. They showed nothing, or only a darker border.
- `ToolbarButton`: keeps its hover look on focus and gains the ring.
- `LeftNav`: rows take the ring inside the edge; the rail search focuses as a field.
- `Slider`: the thumb takes the ring. It was a 3px halo at 35%.
- `TreeView` rows, the `InputAction` button and `ActionCard`: the ring inside the edge. They were a 1px primary edge, a 1px edge with a halo, and a ring with no gap.
- The stacked bars chart's legend buttons: the ring at a 2px gap (was 1).

**Corner radius**

- `InputGroup`, `OTPInput`, `Pagination` links, the segmented `Radio` strip, the `ToggleGroup` tray: 8 (was 6). A `ToggleGroup` item: 6 (was 4).
- `Popover`, `HoverCard`, the `Select`, `Combobox` and `Command` lists, the advanced filter panel, the `DateInput` panel: 10 (was 6, 8 or 12).
- `Dialog`: 12 (was 8).
- The `LeftNav` org switcher's account tile and search box: 8 (was 7). `NumberInput`'s step buttons: 4 (was 3). The `BannerStack` tick: fully round (was 2).
- Option rows in `Select`, `Combobox`, `Command` and the advanced filter: 6 (was 4). `DropdownMenu` rows: 6 (was 7). The filled `Tabs` chip: 4 (was 5).

**Shadow**

- `Select`, `Combobox`, `HoverCard` and the advanced filter's lists: `lg` (was `md`).
- The advanced filter panel, the filled `Tabs` chip and the table bulk bar: `lg`, `sm` and `xl`. Each had a typed-in shadow.
- `Switch` thumb: `sm` (was `lg`).

**Opacity**

- Disabled is 0.5 everywhere. It was 0.4 on the bulk bar's buttons, 0.45 on the table pager, the `Stepper`'s disabled step and a full `Upload`, 0.55 on a disabled `RowList` row, and 0.7 on a `FormLabel` beside a disabled field.
- A disabled `InputGroup`, `OTPInput`, `Combobox` and `Command` input no longer fades. It sits on the grey ground with full ink, as `Input` does.
- A solid `Badge`'s dot no longer fades (was 0.8). The `Tooltip` hint is 0.65 (was 0.62). `Upload`'s supporting line and a `DropdownMenu` shortcut lose their fade and take the muted ink.
- `LeftNav`: an "off" row is 0.5 (was 0.4) and a "soon" row 0.65 (was 0.7).

**Border width**

- `Radio`: the ring is 1.5px (was 1px).
- `SelectableCard`: a chosen radio is a filled mark with a 6px dot. It was a border thickened to 5px.
