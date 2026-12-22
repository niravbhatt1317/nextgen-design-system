import{j as e}from"./iframe-DIUoUTog.js";import{useMDXComponents as i}from"./index-DCaWEmG-.js";import{M as r}from"./blocks-CatPDzRc.js";import"./preload-helper-Dp1pzeXC.js";import"./index-VbpuBjiv.js";import"./index-BLWfMlPo.js";function t(n){const s={blockquote:"blockquote",code:"code",em:"em",h1:"h1",h2:"h2",hr:"hr",p:"p",pre:"pre",strong:"strong",...i(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Foundation/Type scale"}),`
`,e.jsx(s.h1,{id:"type-scale",children:"Type scale"}),`
`,e.jsx(s.p,{children:"Nine steps. Every one was measured from the product, not chosen from a ladder."}),`
`,e.jsxs(s.p,{children:[`Until 22 December this library had no type tokens at all — type ran on Tailwind's defaults, and the
console it serves wrote `,e.jsx(s.strong,{children:"36 different font sizes"}),`, nine of them fractional. The sizes below are
what is left after every other one was moved onto them.`]}),`
`,e.jsx(s.hr,{}),`
`,e.jsx(s.h2,{id:"the-scale",children:"The scale"}),`
`,e.jsxs(s.p,{children:[`| Token | Utility | rem | px | The job it does |
| --- | --- | --- | --- | --- |
| `,e.jsx(s.code,{children:"--mdt-font-size-caption"})," | ",e.jsx(s.code,{children:"mdt-text-size-caption"})," | ",e.jsx(s.code,{children:"0.6875rem"})," | ",e.jsx(s.strong,{children:"11"}),` | The floor. Table headers, a mark's initials, micro-labels. |
| `,e.jsx(s.code,{children:"--mdt-font-size-body-small"})," | ",e.jsx(s.code,{children:"mdt-text-size-body-small"})," | ",e.jsx(s.code,{children:"0.75rem"})," | ",e.jsx(s.strong,{children:"12"}),` | Table cells, tabs, badges, card labels, breadcrumbs. |
| `,e.jsx(s.code,{children:"--mdt-font-size-body"})," | ",e.jsx(s.code,{children:"mdt-text-size-body"})," | ",e.jsx(s.code,{children:"0.8125rem"})," | ",e.jsx(s.strong,{children:"13"})," | ",e.jsx(s.strong,{children:"The default."}),` Buttons, toolbar controls, anything with no reason to differ. |
| `,e.jsx(s.code,{children:"--mdt-font-size-body-large"})," | ",e.jsx(s.code,{children:"mdt-text-size-body-large"})," | ",e.jsx(s.code,{children:"0.875rem"})," | ",e.jsx(s.strong,{children:"14"}),` | Sidebar rows, and body copy that needs to be easier. |
| `,e.jsx(s.code,{children:"--mdt-font-size-heading-small"})," | ",e.jsx(s.code,{children:"mdt-text-size-heading-small"})," | ",e.jsx(s.code,{children:"1rem"})," | ",e.jsx(s.strong,{children:"16"}),` | Section headers, modal titles. |
| `,e.jsx(s.code,{children:"--mdt-font-size-heading"})," | ",e.jsx(s.code,{children:"mdt-text-size-heading"})," | ",e.jsx(s.code,{children:"1.25rem"})," | ",e.jsx(s.strong,{children:"20"}),` | Page titles. |
| `,e.jsx(s.code,{children:"--mdt-font-size-display"})," | ",e.jsx(s.code,{children:"mdt-text-size-display"})," | ",e.jsx(s.code,{children:"1.5rem"})," | ",e.jsx(s.strong,{children:"24"}),` | KPI values, import counts. |
| `,e.jsx(s.code,{children:"--mdt-font-size-display-large"})," | ",e.jsx(s.code,{children:"mdt-text-size-display-large"})," | ",e.jsx(s.code,{children:"1.875rem"})," | ",e.jsx(s.strong,{children:"30"}),` | Hero titles, the figure inside a progress ring. |
| `,e.jsx(s.code,{children:"--mdt-font-size-display-xlarge"})," | ",e.jsx(s.code,{children:"mdt-text-size-display-xlarge"})," | ",e.jsx(s.code,{children:"2rem"})," | ",e.jsx(s.strong,{children:"32"})," | The largest sanctioned size. |"]}),`
`,e.jsx(s.hr,{}),`
`,e.jsx(s.h2,{id:"why-these-names-and-not-numbers",children:"Why these names and not numbers"}),`
`,e.jsxs(s.p,{children:["Spacing is numbered — ",e.jsx(s.code,{children:"mdt-p-space-200"}),` — and type is not. That is deliberate, and it follows the
naming ruling of 15 December:`]}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[`A token is named for the job it does, never for the value it holds. Numbers stay on primitive
ramps, and on the spacing scale, where `,e.jsx(s.code,{children:"space-100"})," is a ratio to the base rather than a position."]}),`
`]}),`
`,e.jsxs(s.p,{children:[`Padding has no roles: 8px between a dot and its label is the same 8px between two cards, so a
number is the most honest name it can have. `,e.jsx(s.strong,{children:"Type has roles, and they were already measured"}),` — the
console's rulebook lists them one by one (table cell 12, button 13, sidebar row 14, page title 20,
card value 24). A scale whose roles are that visible should name them.`]}),`
`,e.jsxs(s.h2,{id:"why-the-names-carry-size-",children:["Why the names carry ",e.jsx(s.code,{children:"size-"})]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.code,{children:"mdt-text-size-body"}),", not ",e.jsx(s.code,{children:"mdt-text-body"}),". Tailwind's ",e.jsx(s.code,{children:"text-"})," prefix serves ",e.jsx(s.strong,{children:"both"}),` font size and
text colour, and this library already ships `,e.jsx(s.code,{children:"--mdt-text-subtle"}),", ",e.jsx(s.code,{children:"--mdt-text-danger"}),` and six more
colours under it. Without the namespace, `,e.jsx(s.code,{children:"mdt-text-caption"}),` (a size) would sit beside
`,e.jsx(s.code,{children:"mdt-text-subtle"})," (a colour) with nothing to tell them apart."]}),`
`,e.jsxs(s.p,{children:[`The class merger is told about this explicitly, so a size and a colour never cancel each other.
`,e.jsx(s.code,{children:"src/styles/type.test.ts"})," asserts it in both orders."]}),`
`,e.jsx(s.h2,{id:"why-rem",children:"Why rem"}),`
`,e.jsx(s.p,{children:`A reader who raises their browser's font size should move the type with it. A px scale would have
pinned it. The px column above is the number every ruling is written in and the number a designer
says out loud — but the value shipped is rem.`}),`
`,e.jsx(s.hr,{}),`
`,e.jsxs(s.h2,{id:"these-do-not-replace-mdt-text-sm-yet",children:["These do not replace ",e.jsx(s.code,{children:"mdt-text-sm"})," yet"]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Read this before migrating a component."}),` Tailwind's size utilities set a line-height as well as a
size:`]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-css",children:`.mdt-text-xs  { font-size: 0.75rem;  line-height: 1rem; }
.mdt-text-sm  { font-size: 0.875rem; line-height: 1.25rem; }
`})}),`
`,e.jsxs(s.p,{children:["These tokens set ",e.jsx(s.strong,{children:"only the size"}),". Swapping ",e.jsx(s.code,{children:"mdt-text-xs"})," for ",e.jsx(s.code,{children:"mdt-text-size-body-small"}),` keeps the
pixels identical and `,e.jsx(s.strong,{children:"silently drops the line-height"})," — the text reflows and nothing fails."]}),`
`,e.jsxs(s.p,{children:[`That is why no component has been migrated with this change, and why the spacing scale's rule —
`,e.jsx(s.em,{children:"migrate one component as the proof, because a token nothing uses is a token nothing verifies"}),` —
is answered here differently. `,e.jsx(s.strong,{children:"The nine custom properties ship"}),` — all of them are in
`,e.jsx(s.code,{children:"dist/styles.css"}),", verified by counting them there. The ",e.jsx(s.em,{children:"utilities"}),` are generated on demand, as
every Tailwind utility in this library is: `,e.jsx(s.code,{children:"mdt-text-size-display"}),` appears in the stylesheet the
day a component writes it, and not before. Tailwind's content globs cover `,e.jsx(s.code,{children:".ts"})," and ",e.jsx(s.code,{children:".tsx"}),` only,
so this page cannot conjure them either.`]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Line height is the next token category"}),", and it is already logged in ",e.jsx(s.code,{children:"MISSING-TOKENS.md"}),`. Until
it exists, use these tokens for new type that sets its own line-height, and leave the Tailwind
utilities where they are.`]})]})}function x(n={}){const{wrapper:s}={...i(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(t,{...n})}):t(n)}export{x as default};
//# sourceMappingURL=Type-DeZB-RPR.js.map
