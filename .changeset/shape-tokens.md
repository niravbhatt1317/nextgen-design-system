---
'@mtdt/nextgen-design-system': minor
---

Shape tokens: corner radius, border width, opacity and the focus ring.

Twenty-one new custom properties. Each is permanent from this release:

- **Radius:** `--mdt-radius-0`, `--mdt-radius-100` (4px), `--mdt-radius-150` (6px), `--mdt-radius-200` (8px), `--mdt-radius-250` (10px), `--mdt-radius-300` (12px), `--mdt-radius-full`.
- **Border width:** `--mdt-border-width-none`, `--mdt-border-width-hairline` (1px), `--mdt-border-width-mark` (1.5px), `--mdt-border-width-strong` (2px).
- **Opacity:** `--mdt-opacity-disabled` (0.5), `--mdt-opacity-dimmed` (0.65), `--mdt-opacity-dragging` (0.4), `--mdt-opacity-busy` (0.6), `--mdt-opacity-glyph` (0.5).
- **Focus:** `--mdt-focus-color`, `--mdt-focus-width` (2px), `--mdt-focus-gap` (2px), `--mdt-focus-halo`, `--mdt-focus-halo-danger`.

Two new classes, `mdt-focus-ring` and `mdt-focus-ring-inset`, draw keyboard focus outside or inside a part. New utilities: `mdt-rounded-radius-*`, `mdt-border-width-*`, `mdt-opacity-disabled` and its four siblings, `mdt-shadow-focus-halo`, `mdt-shadow-focus-halo-danger` and `mdt-shadow-nudge`.

`--mdt-radius` and `--mdt-ring` are kept, as other names for `--mdt-radius-200` and `--mdt-focus-color`. Nothing that reads them changes, with one exception: **the focus colour in dark is now #008CFF** (it was #7186A8), so anything painted with `--mdt-ring` in the dark theme turns from grey-blue to the interactive blue.

Shadow needed no new token; the six `--mdt-shadow-*` steps are unchanged.
