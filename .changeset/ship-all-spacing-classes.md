---
'@mtdt/nextgen-design-system': patch
---

`styles.css` always ships the spacing and type utility classes, whether or not a component in the library still writes them.

2.8.0 moved the library's own components onto the token-named classes (`mdt-gap-space-150`), and the old-form classes it stopped writing (`mdt-gap-1.5`, `mdt-pt-3`, `mdt-leading-normal` and others) left the stylesheet with them. A product that wrote one lost its padding or gap with no error. The console hit this on 96 uses of 24 classes.

Now shipped regardless of use: padding, margin and gap in every direction, with `space-x` and `space-y`, for every Tailwind step (`0` to `96`, `px`) and every token step (`space-0` to `space-2000`), margins in their negative form too; and the size, line-height, weight and letter-spacing classes under both their token names and Tailwind's.

`styles.css` grows from 277 kB to 384 kB (42 kB to 53 kB gzipped). No component changes, no default changes, no new token.
