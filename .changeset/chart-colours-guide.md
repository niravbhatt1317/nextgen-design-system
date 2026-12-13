---
'@mtdt/nextgen-design-system': patch
---

**The Charts page gains the half a token table cannot carry: why these colours, and how to choose
between them.** Two new sections, modelled on the way Uber's Base documents its data visualisation
palette.

**Types of data** — the step before picking a colour at all. Categorical splits into nominal and
ordinal, numerical into discrete and continuous, each with examples from this product (service,
priority, open tickets, response time) and the tokens it wants. Plus the two mistakes this
taxonomy exists to prevent: painting a quantity with series colours, and painting a name with a
scale.

**Questions** — why we are not using the brand colours (our primary is black, which is what a
button wears; our red means destructive), what order to use them in, what to do past eight, why
status is never borrowed as a ninth series, and how the palette was built. In words, not numbers —
the measurements stay in `TOKENS.md` and `DECISIONS.md`.

Documentation only; no token or component changes. The prose lives in a new
`src/docs/foundation/chartGuide.tsx`, because the stories file was at 847 lines against the
1000-line limit.
