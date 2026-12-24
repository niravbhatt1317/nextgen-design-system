---
'@mtdt/nextgen-design-system': patch
---

The library's own stylesheets now write the spacing tokens: the padding, margin and gap values in
eleven component CSS files (`left-nav.css`, `chart.css`, `rowList.css` and eight more) read
`var(--mdt-space-*)` instead of typed-in pixels, and the last old-form spacing classes in `Text`,
`Heading` and `Tabs` use the token utilities.

Nothing moves on screen at the usual 16px root: every value converted was already a step on the
scale. Because the tokens are rem, this spacing now grows with the reader's browser font size, as
the rest of the library's spacing already did.
