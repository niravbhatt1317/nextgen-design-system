---
'@mtdt/nextgen-design-system': patch
---

The shipped components now write the type tokens instead of Tailwind's size steps and typed-in
pixel values: 284 size classes, 38 line-height classes, 79 CSS declarations and 38 CSS weights, in
84 files. Charts read their sizes and weights from `chartType.ts`, which is read off the same
token lists.

**This moves some line heights by up to half a pixel per line.** The old classes set only the size
and the line height came from the page (1.5 times the size); a type token sets both. Text that was
inheriting that ratio now sits on the ladder:

- 13px text: 19.5px → 20px (Stepper, Select, Textarea, Input, Popover, Advanced filter, Progress,
  Dropdown menu)
- 11px text: 16.5px → 16px (avatar letters, row lists, action cards)
- 12px tile descriptions in `SelectableCard`: 17.4px → 18px
- an 11px avatar letter inside a table cell: 20px → 16px (the letter is centred in a fixed circle,
  so no pixel changes)

No size, weight or letter spacing changes. Across all 1,131 stories, 985 are identical and the
largest shift of any element is 2.5px, at the bottom of a long drawer form.
