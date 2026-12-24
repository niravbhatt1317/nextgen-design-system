---
'@mtdt/nextgen-design-system': minor
---

**Two new components: `Text` and `Heading`.**

`Text` sets running text on the type scale: `size` picks the step and its line height; `weight`,
`tone` and `leading` are optional and inherit when left out. `Heading` separates what a title means
(`level`, h1 to h6) from how big it looks (`size`), and is always semibold.

New public names: `Text`, `textVariants`, `Heading`, and the types `TextProps`, `TextSize`,
`TextWeight`, `TextTone`, `TextLeading`, `TextTruncate`, `TextElement`, `HeadingProps`,
`HeadingSize`, `HeadingLevel`. No existing component changed.

Shaped by measurement: every text on the console's 68 pages and this library's 1,131 stories was
compared with a first draft, which fitted 8% of it. This version fits 75% with props alone. Ruled by
Nirav on 2026-12-24.
