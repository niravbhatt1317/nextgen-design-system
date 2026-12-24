import{j as e}from"./iframe-CPFYaGCz.js";import{useMDXComponents as i}from"./index-Dly9HdnQ.js";import{M as d}from"./blocks-CF6QiWqa.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CNxNIsrl.js";import"./index-BIRuo1Hn.js";function t(s){const n={blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...i(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{title:"Foundation/Type scale"}),`
`,e.jsx(n.h1,{id:"type-scale",children:"Type scale"}),`
`,e.jsx(n.p,{children:"Nine sizes, each with the leading it was measured with, and one more name for code."}),`
`,e.jsxs(n.p,{children:[`Until 22 December this library had no type tokens at all — type ran on Tailwind's defaults, and the
console it serves wrote `,e.jsx(n.strong,{children:"36 different font sizes"}),`, nine of them fractional. The sizes below are
what is left after every other one was moved onto them.`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"the-scale",children:"The scale"}),`
`,e.jsxs(n.p,{children:[`| Token                            | Utility                        | rem         | px     | The job it does                                                                |
| -------------------------------- | ------------------------------ | ----------- | ------ | ------------------------------------------------------------------------------ |
| `,e.jsx(n.code,{children:"--mdt-font-size-caption"}),"        | ",e.jsx(n.code,{children:"mdt-text-size-caption"}),"        | ",e.jsx(n.code,{children:"0.6875rem"})," | ",e.jsx(n.strong,{children:"11"}),` | The floor. Table headers, a mark's initials, micro-labels.                     |
| `,e.jsx(n.code,{children:"--mdt-font-size-body-small"}),"     | ",e.jsx(n.code,{children:"mdt-text-size-body-small"}),"     | ",e.jsx(n.code,{children:"0.75rem"}),"   | ",e.jsx(n.strong,{children:"12"}),` | Table cells, tabs, badges, card labels, breadcrumbs.                           |
| `,e.jsx(n.code,{children:"--mdt-font-size-body"}),"           | ",e.jsx(n.code,{children:"mdt-text-size-body"}),"           | ",e.jsx(n.code,{children:"0.8125rem"})," | ",e.jsx(n.strong,{children:"13"})," | ",e.jsx(n.strong,{children:"The default."}),` Buttons, toolbar controls, anything with no reason to differ. |
| `,e.jsx(n.code,{children:"--mdt-font-size-body-large"}),"     | ",e.jsx(n.code,{children:"mdt-text-size-body-large"}),"     | ",e.jsx(n.code,{children:"0.875rem"}),"  | ",e.jsx(n.strong,{children:"14"}),` | Sidebar rows, and body copy that needs to be easier.                           |
| `,e.jsx(n.code,{children:"--mdt-font-size-heading-small"}),"  | ",e.jsx(n.code,{children:"mdt-text-size-heading-small"}),"  | ",e.jsx(n.code,{children:"1rem"}),"      | ",e.jsx(n.strong,{children:"16"}),` | Section headers, modal titles.                                                 |
| `,e.jsx(n.code,{children:"--mdt-font-size-heading"}),"        | ",e.jsx(n.code,{children:"mdt-text-size-heading"}),"        | ",e.jsx(n.code,{children:"1.25rem"}),"   | ",e.jsx(n.strong,{children:"20"}),` | Page titles.                                                                   |
| `,e.jsx(n.code,{children:"--mdt-font-size-display"}),"        | ",e.jsx(n.code,{children:"mdt-text-size-display"}),"        | ",e.jsx(n.code,{children:"1.5rem"}),"    | ",e.jsx(n.strong,{children:"24"}),` | KPI values, import counts.                                                     |
| `,e.jsx(n.code,{children:"--mdt-font-size-display-large"}),"  | ",e.jsx(n.code,{children:"mdt-text-size-display-large"}),"  | ",e.jsx(n.code,{children:"1.875rem"}),"  | ",e.jsx(n.strong,{children:"30"}),` | Hero titles, the figure inside a progress ring.                                |
| `,e.jsx(n.code,{children:"--mdt-font-size-display-xlarge"})," | ",e.jsx(n.code,{children:"mdt-text-size-display-xlarge"})," | ",e.jsx(n.code,{children:"2rem"}),"      | ",e.jsx(n.strong,{children:"32"})," | The largest sanctioned size.                                                   |"]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"why-these-names-and-not-numbers",children:"Why these names and not numbers"}),`
`,e.jsxs(n.p,{children:["Spacing is numbered — ",e.jsx(n.code,{children:"mdt-p-space-200"}),` — and type is not. That is deliberate, and it follows the
naming ruling of 15 December:`]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[`A token is named for the job it does, never for the value it holds. Numbers stay on primitive
ramps, and on the spacing scale, where `,e.jsx(n.code,{children:"space-100"})," is a ratio to the base rather than a position."]}),`
`]}),`
`,e.jsxs(n.p,{children:[`Padding has no roles: 8px between a dot and its label is the same 8px between two cards, so a
number is the most honest name it can have. `,e.jsx(n.strong,{children:"Type has roles, and they were already measured"}),` — the
console's rulebook lists them one by one (table cell 12, button 13, sidebar row 14, page title 20,
card value 24). A scale whose roles are that visible should name them.`]}),`
`,e.jsxs(n.h2,{id:"why-the-names-carry-size-",children:["Why the names carry ",e.jsx(n.code,{children:"size-"})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"mdt-text-size-body"}),", not ",e.jsx(n.code,{children:"mdt-text-body"}),". Tailwind's ",e.jsx(n.code,{children:"text-"})," prefix serves ",e.jsx(n.strong,{children:"both"}),` font size and
text colour, and this library already ships `,e.jsx(n.code,{children:"--mdt-text-subtle"}),", ",e.jsx(n.code,{children:"--mdt-text-danger"}),` and six more
colours under it. Without the namespace, `,e.jsx(n.code,{children:"mdt-text-caption"}),` (a size) would sit beside
`,e.jsx(n.code,{children:"mdt-text-subtle"})," (a colour) with nothing to tell them apart."]}),`
`,e.jsxs(n.p,{children:[`The class merger is told about this explicitly, so a size and a colour never cancel each other.
`,e.jsx(n.code,{children:"src/styles/type.test.ts"})," asserts it in both orders."]}),`
`,e.jsx(n.h2,{id:"why-rem",children:"Why rem"}),`
`,e.jsx(n.p,{children:`A reader who raises their browser's font size should move the type with it. A px scale would have
pinned it. The px column above is the number every ruling is written in and the number a designer
says out loud — but the value shipped is rem.`}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"every-step-carries-its-leading",children:"Every step carries its leading"}),`
`,e.jsx(n.p,{children:"Each size utility sets a line height as well as a size, the way Tailwind's own do:"}),`
`,e.jsxs(n.p,{children:[`| Utility                        | Size / leading | The Tailwind step it replaces              |
| ------------------------------ | -------------- | ------------------------------------------ |
| `,e.jsx(n.code,{children:"mdt-text-size-caption"}),`        | 11 / 16        | —                                          |
| `,e.jsx(n.code,{children:"mdt-text-size-body-small"}),"     | 12 / 16        | ",e.jsx(n.code,{children:"mdt-text-size-body-small"}),`, same pixels    |
| `,e.jsx(n.code,{children:"mdt-text-size-body"}),`           | 13 / 20        | —                                          |
| `,e.jsx(n.code,{children:"mdt-text-size-body-large"}),"     | 14 / 20        | ",e.jsx(n.code,{children:"mdt-text-size-body-large"}),`, same pixels    |
| `,e.jsx(n.code,{children:"mdt-text-size-heading-small"}),"  | 16 / 24        | ",e.jsx(n.code,{children:"mdt-text-size-heading-small"}),`, same pixels |
| `,e.jsx(n.code,{children:"mdt-text-size-heading"}),"        | 20 / 28        | ",e.jsx(n.code,{children:"mdt-text-size-heading"}),`, same pixels       |
| `,e.jsx(n.code,{children:"mdt-text-size-display"}),"        | 24 / 32        | ",e.jsx(n.code,{children:"mdt-text-size-display"}),`, same pixels       |
| `,e.jsx(n.code,{children:"mdt-text-size-display-large"}),"  | 30 / 36        | ",e.jsx(n.code,{children:"mdt-text-size-display-large"}),`, same pixels |
| `,e.jsx(n.code,{children:"mdt-text-size-display-xlarge"}),` | 32 / 36        | —                                          |
| `,e.jsx(n.code,{children:"mdt-text-size-code"}),"           | 12 / 18        | — write it with ",e.jsx(n.code,{children:"mdt-font-mono"}),"            |"]}),`
`,e.jsxs(n.p,{children:["Text that wants the default writes ",e.jsx(n.strong,{children:"no leading class at all"}),"."]}),`
`,e.jsx(n.h2,{id:"departing-from-the-default",children:"Departing from the default"}),`
`,e.jsxs(n.p,{children:["The leading ladder is its own scale — ",e.jsx(n.code,{children:"mdt-leading-350"}),` (14px, for an 11px second line only) and
`,e.jsx(n.code,{children:"mdt-leading-400"})," (16px) through ",e.jsx(n.code,{children:"mdt-leading-900"}),` (36px),
numbered as the spacing scale numbers the same values — plus `,e.jsx(n.code,{children:"mdt-leading-flat"}),`, a line exactly as
tall as the glyph, for a letter in a mark, a digit in a box or a KPI figure.`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// Tabs: the body size on an 18 line instead of its default 20
'mdt-text-size-body mdt-leading-450';
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Size first, leading second — always."}),` A size sets a line height, so the class merger drops a
leading that a size follows. In CVA, the override belongs in a variant, never ahead of the size in
the base list.`]}),`
`,e.jsxs(n.p,{children:["Why the steps are numbered and the sizes are named: a size has a job (",e.jsx(n.code,{children:"body"}),", ",e.jsx(n.code,{children:"caption"}),`); a leading
step does not. 16 serves both 11 and 12, 20 serves both 13 and 14, and 18 is tighter than the
default under 13 and looser than it under 12. A borrowed name would claim a step belongs to one
size, which is the thing the census of 8,873 pairs disproved.`]}),`
`,e.jsx(n.h2,{id:"weight",children:"Weight"}),`
`,e.jsx(n.p,{children:"Four weights, and the product writes no others."}),`
`,e.jsxs(n.p,{children:[`| Token                        | Class               | Value | Use it for                                          |
| ---------------------------- | ------------------- | ----- | --------------------------------------------------- |
| `,e.jsx(n.code,{children:"--mdt-font-weight-regular"}),"  | ",e.jsx(n.code,{children:"mdt-font-normal"}),`   | 400   | Reading text and plain rows                         |
| `,e.jsx(n.code,{children:"--mdt-font-weight-medium"}),"   | ",e.jsx(n.code,{children:"mdt-font-medium"}),`   | 500   | Labels, buttons, menu items, names                  |
| `,e.jsx(n.code,{children:"--mdt-font-weight-semibold"})," | ",e.jsx(n.code,{children:"mdt-font-semibold"}),` | 600   | Titles, section heads, the active tab               |
| `,e.jsx(n.code,{children:"--mdt-font-weight-bold"}),"     | ",e.jsx(n.code,{children:"mdt-font-bold"}),"     | 700   | A word made strong inside a sentence — nothing else |"]}),`
`,e.jsx(n.p,{children:`The classes are Tailwind's own names, pointed at the tokens. Hierarchy comes from size, not weight:
a heading is never bold.`}),`
`,e.jsx(n.h2,{id:"letter-spacing",children:"Letter spacing"}),`
`,e.jsx(n.p,{children:"Two values, each with one job. Text that is neither takes none."}),`
`,e.jsxs(n.p,{children:[`| Token                  | Class                | Value   | Use it for                                    |
| ---------------------- | -------------------- | ------- | --------------------------------------------- |
| `,e.jsx(n.code,{children:"--mdt-tracking-tight"})," | ",e.jsx(n.code,{children:"mdt-tracking-tight"}),` | −0.01em | Large figures and titles: a KPI value, a hero |
| `,e.jsx(n.code,{children:"--mdt-tracking-caps"}),"  | ",e.jsx(n.code,{children:"mdt-tracking-caps"}),"  | 0.04em  | Uppercase labels and keyboard shortcut hints  |"]}),`
`,e.jsx(n.p,{children:`Masked secrets and one-time-code fields spread their dots and digits with their own wide spacing.
That belongs to those parts and is not a type token.`}),`
`,e.jsx(n.h2,{id:"below-the-floor",children:"Below the floor"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"11 is still the floor."}),` Nothing here adds a step to the scale, and there is no token or utility
for any size below 11 — on purpose, so that none of them can be reached by name. Ten places in the
library draw smaller text by ruling (Nirav, 2026-12-24). This table is the whole list.`]}),`
`,e.jsxs(n.p,{children:[`| #    | Size | Where                              | What it is                                           | Why it is small                          |
| ---- | ---- | ---------------------------------- | ---------------------------------------------------- | ---------------------------------------- |
| E-01 | 10   | `,e.jsx(n.code,{children:"Tooltip/Tooltip.tsx"}),`              | The hint line under a tooltip's main text            | A second, quieter line under 12px text   |
| E-02 | 10   | `,e.jsx(n.code,{children:"PhoneInput/PhoneInput.tsx"}),`        | The two-letter country code in the 18px tile         | Two letters inside an 18px box           |
| E-03 | 10   | `,e.jsx(n.code,{children:"Upload/Upload.tsx"}),`                | The file-type word on the file mark, any type        | A word drawn inside a 40px icon          |
| E-04 | 10   | `,e.jsx(n.code,{children:"EChart/kpiOptions.ts"}),` half gauge  | The per-cent sign beside the number                  | A unit beside a 14px figure              |
| E-05 | 10   | `,e.jsx(n.code,{children:"EChart/kpiOptions.ts"}),` half gauge  | The caption under the number                         | A caption inside a 104px gauge           |
| E-06 | 10   | `,e.jsx(n.code,{children:"EChart/kpiOptions.ts"}),` bars        | The row labels of the small bars chart in a KPI card | Row labels of a chart 62px tall          |
| E-07 | 8.7  | `,e.jsx(n.code,{children:"EChart/kpiOptions.ts"}),` zones gauge | The per-cent sign beside the number                  | 10 in a 120 drawing shown at 104         |
| E-08 | 8.2  | `,e.jsx(n.code,{children:"EChart/kpiOptions.ts"}),` zones gauge | The status word under the number                     | 9.5 in the same drawing                  |
| E-09 | 7.4  | `,e.jsx(n.code,{children:"EChart/kpiOptions.ts"}),` zones gauge | The threshold labels at the ring's ends              | 8.5 in the same drawing                  |
| E-10 | 7.4  | `,e.jsx(n.code,{children:"EChart/segmentOptions.ts"}),"         | The end labels of the segment gauge                  | Placed as the zones gauge places its own |"]}),`
`,e.jsx(n.p,{children:"Four values, ten places, six components."}),`
`,e.jsx(n.h3,{id:"10-is-the-only-one-anybody-may-reach-for",children:"10 is the only one anybody may reach for"}),`
`,e.jsxs(n.p,{children:["Use it only when ",e.jsx(n.strong,{children:"every"})," line here is true:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"It is a second voice."}),` A unit beside a figure, a caption under a number, a hint under a main
line, a short code inside a mark. The text beside it is larger and carries the meaning.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"The part cannot grow."}),` A tile, an icon or a KPI chart with a fixed size, where 11 would not fit
or would crowd the figure it serves.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"It is one short line."})," A few characters or a few words. It never wraps."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Nothing is lost if it cannot be read."}),` The same information is in larger text nearby, in a
tooltip, or in the accessible name.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"It passes contrast."})," Text this small gets no allowance: 4.5 to 1 against its ground."]}),`
`]}),`
`,e.jsx(n.p,{children:`Never use it for a control's label, form text, a table cell, an error or a status the reader must
act on, a sentence of body text, or anything a product page writes itself. A console page never
writes a size under 11; it only receives one from inside a component listed above.`}),`
`,e.jsx(n.h3,{id:"87-82-and-74-are-not-sizes",children:"8.7, 8.2 and 7.4 are not sizes"}),`
`,e.jsx(n.p,{children:`They are what 10, 9.5 and 8.5 become when the zones gauge's 120-wide drawing is shown at 104. They
belong to that drawing and to the segment gauge that copies its end labels. Never type one anywhere
else, and never round another text to match them. If either gauge is redrawn at its real size, its
rows leave this table.`}),`
`,e.jsx(n.h3,{id:"adding-a-row",children:"Adding a row"}),`
`,e.jsxs(n.p,{children:[`A new place below 11 is a ruling by the design owner, not a judgement made in a pull request. It
gets a row here with its reason, a comment at the line naming its number, and an entry in
`,e.jsx(n.code,{children:"DECISIONS.md"}),`. Sizes that are not in the table — 9, 9.5, 10.5 — are not exceptions; they are
mistakes.`]})]})}function x(s={}){const{wrapper:n}={...i(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(t,{...s})}):t(s)}export{x as default};
//# sourceMappingURL=Type-hTyQIQpa.js.map
