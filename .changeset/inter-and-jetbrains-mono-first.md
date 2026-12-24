---
'@mtdt/nextgen-design-system': minor
---

**A default changed: the font tokens now name Inter and JetBrains Mono first.**

`--mdt-font-sans` begins `'Inter', ui-sans-serif, system-ui, …` and `--mdt-font-mono` begins
`'JetBrains Mono', ui-monospace, …`. Both previously led with the system face.

This reaches every consumer, so plainly: **if your app loads Inter or JetBrains Mono, text that
was rendering in the system face will now render in them.** If it loads neither, nothing moves —
the rest of each stack is unchanged and the library still ships no font file. An app that already
overrides either token is unaffected.

Why: the console and Storybook each overrode `--mdt-font-sans` to put Inter in front, so the
default was not what any known consumer rendered. And with `ui-monospace` leading, a Mac drew
SF Mono from the token while styles naming JetBrains Mono directly drew that — two mono faces on
one screen. Ruled by Nirav, 2026-12-22.
