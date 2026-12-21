---
'@mtdt/nextgen-design-system': patch
---

The zones gauge's eight fractional font sizes now say in the code why they are
fractional: each is the original stylesheet's value times 104/120, a ratio off a
120-wide viewBox shown at 104, not a size anyone chose. No value changes and no
behaviour changes — but the comments are in the built ESM, so the package does come
out different and this is the line that says so. The sixteen half-pixels that did
move (12.5 to 13, 11.5 to 12, and the rest onto T-06's steps) are all in
`src/docs/foundation`, which ships to nobody.
