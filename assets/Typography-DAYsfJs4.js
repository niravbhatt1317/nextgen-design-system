import{j as e}from"./iframe-DZOLgeg7.js";import{useMDXComponents as t}from"./index-CF4iX-PT.js";import{M as d}from"./blocks-VPH9TlNo.js";import"./preload-helper-Dp1pzeXC.js";import"./index-uW5ij6wN.js";import"./index-BW7HKAbD.js";function i(s){const n={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{title:"Deprecated/Typography Old"}),`
`,e.jsx(n.h1,{id:"typography",children:"Typography"}),`
`,e.jsx(n.p,{children:"The Motadata typography system provides a consistent, scalable type system for all components."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"font-families",children:"Font Families"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Inter"})," for text and ",e.jsx(n.strong,{children:"JetBrains Mono"}),` for code, each followed by the system stack
(ruled 22 December 2026).`]}),`
`,e.jsxs(n.p,{children:["The library names the two faces but ",e.jsx(n.strong,{children:"does not load them"}),` — no font file ships in the package.
Load them in your app (the console and this Storybook use Google Fonts: Inter 400/500/600/700,
JetBrains Mono 400/500). An app that loads neither falls through to its platform's own fonts,
which is exactly what every consumer rendered before this ruling.`]}),`
`,e.jsx(n.h3,{id:"sans-serif-default",children:"Sans-Serif (Default)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`--mdt-font-sans:
  'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans',
  'Liberation Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',
  'Noto Color Emoji';
`})}),`
`,e.jsx(n.p,{children:"Used for body text, headings, and UI components."}),`
`,e.jsx(n.h3,{id:"monospace",children:"Monospace"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`--mdt-font-mono: 'JetBrains Mono', ui-monospace, 'Fira Code', Consolas, monospace;
`})}),`
`,e.jsx(n.p,{children:"Used for code blocks, technical content, and data display."}),`
`,e.jsx(n.h3,{id:"platform-specific-fonts",children:"Platform-Specific Fonts"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Font"}),e.jsx(n.th,{children:"Platform"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"San Francisco"}),e.jsx(n.td,{children:"macOS, iOS"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Segoe UI"}),e.jsx(n.td,{children:"Windows 7+"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Noto Sans"}),e.jsx(n.td,{children:"Android, Linux"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Liberation Sans"}),e.jsx(n.td,{children:"Linux (fallback)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Arial"}),e.jsx(n.td,{children:"Universal fallback"})]})]})]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"type-scale",children:"Type Scale"}),`
`,e.jsx(n.h3,{id:"headings",children:"Headings"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Level"}),e.jsx(n.th,{children:"Size"}),e.jsx(n.th,{children:"Line Height"}),e.jsx(n.th,{children:"Usage"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"H1"}),e.jsx(n.td,{children:"2.25rem (36px)"}),e.jsx(n.td,{children:"2.5rem (40px)"}),e.jsx(n.td,{children:"Page titles"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"H2"}),e.jsx(n.td,{children:"1.875rem (30px)"}),e.jsx(n.td,{children:"2.25rem (36px)"}),e.jsx(n.td,{children:"Section headings"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"H3"}),e.jsx(n.td,{children:"1.5rem (24px)"}),e.jsx(n.td,{children:"2rem (32px)"}),e.jsx(n.td,{children:"Subsection headings"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"H4"}),e.jsx(n.td,{children:"1.25rem (20px)"}),e.jsx(n.td,{children:"1.75rem (28px)"}),e.jsx(n.td,{children:"Card titles"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"H5"}),e.jsx(n.td,{children:"1.125rem (18px)"}),e.jsx(n.td,{children:"1.75rem (28px)"}),e.jsx(n.td,{children:"Component titles"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"H6"}),e.jsx(n.td,{children:"1rem (16px)"}),e.jsx(n.td,{children:"1.5rem (24px)"}),e.jsx(n.td,{children:"Small headings"})]})]})]}),`
`,e.jsx(n.h3,{id:"body-text",children:"Body Text"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Size"}),e.jsx(n.th,{children:"Line Height"}),e.jsx(n.th,{children:"Usage"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Base (1rem / 16px)"}),e.jsx(n.td,{children:"1.5rem (24px)"}),e.jsx(n.td,{children:"Standard body text"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Small (0.875rem / 14px)"}),e.jsx(n.td,{children:"1.25rem (20px)"}),e.jsx(n.td,{children:"Helper text, captions"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Extra Small (0.75rem / 12px)"}),e.jsx(n.td,{children:"1rem (16px)"}),e.jsx(n.td,{children:"Labels, metadata"})]})]})]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"font-weights",children:"Font Weights"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Weight"}),e.jsx(n.th,{children:"Value"}),e.jsx(n.th,{children:"Usage"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Normal"}),e.jsx(n.td,{children:"400"}),e.jsx(n.td,{children:"Body text"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Medium"}),e.jsx(n.td,{children:"500"}),e.jsx(n.td,{children:"Emphasized text"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Semibold"}),e.jsx(n.td,{children:"600"}),e.jsx(n.td,{children:"Headings, buttons"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Bold"}),e.jsx(n.td,{children:"700"}),e.jsx(n.td,{children:"Strong emphasis"})]})]})]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"usage-examples",children:"Usage Examples"}),`
`,e.jsx(n.h3,{id:"in-htmljsx",children:"In HTML/JSX"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<h1>Page Title</h1>
<h2>Section Heading</h2>
<p>This is body text with normal weight.</p>
<p className="mdt-text-size-body-large">This is small text.</p>
<code className="mdt-font-mono">const code = true;</code>
`})}),`
`,e.jsx(n.h3,{id:"with-tailwind-css",children:"With Tailwind CSS"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<div>
  <h1 className="mdt-text-size-display-xlarge mdt-font-semibold">Heading 1</h1>
  <h2 className="mdt-text-size-display-large mdt-font-semibold">Heading 2</h2>
  <p className="mdt-text-size-heading-small">Body text</p>
  <p className="mdt-text-size-body-large mdt-text-muted-foreground">Helper text</p>
</div>
`})}),`
`,e.jsx(n.h3,{id:"custom-styles",children:"Custom Styles"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`.custom-heading {
  font-family: var(--mdt-font-sans);
  font-size: 2.25rem;
  font-weight: 700;
  line-height: 2.5rem;
}

.code-snippet {
  font-family: var(--mdt-font-mono);
  font-size: 0.875rem;
}
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"responsive-typography",children:"Responsive Typography"}),`
`,e.jsx(n.p,{children:"Font sizes automatically scale on different screen sizes using Tailwind's responsive prefixes:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<h1 className="mdt-text-size-display md:mdt-text-size-display-large lg:mdt-text-size-display-xlarge">
  Responsive Heading
</h1>
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"best-practices",children:"Best Practices"}),`
`,e.jsx(n.h3,{id:"do",children:"Do"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Use semantic HTML tags (h1, h2, p) for proper structure"}),`
`,e.jsx(n.li,{children:"Maintain consistent hierarchy (don't skip heading levels)"}),`
`,e.jsx(n.li,{children:"Use medium/semibold for emphasis instead of bold"}),`
`,e.jsx(n.li,{children:"Keep line length between 50-75 characters for readability"}),`
`]}),`
`,e.jsx(n.h3,{id:"dont",children:"Don't"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Use all caps for long passages of text"}),`
`,e.jsx(n.li,{children:"Stack multiple font weights in the same block"}),`
`,e.jsx(n.li,{children:"Use italic for large amounts of text"}),`
`,e.jsx(n.li,{children:"Override line heights without testing readability"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"accessibility",children:"Accessibility"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Contrast:"})," All text meets WCAG 2.1 AA standards (4.5:1 for normal text, 3:1 for large text)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Sizing:"})," Minimum font size is 12px (0.75rem)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Responsive:"})," Text scales appropriately on all devices"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Semantic:"})," Use proper HTML tags for screen readers"]}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"customizing-fonts",children:"Customizing Fonts"}),`
`,e.jsx(n.p,{children:"Consumers can override the default system fonts using CSS variables."}),`
`,e.jsx(n.h3,{id:"option-1-css-variables-recommended",children:"Option 1: CSS Variables (Recommended)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* In your application's global CSS */
:root {
  --mdt-font-sans: 'Inter', 'Poppins', system-ui, sans-serif;
  --mdt-font-mono: 'Fira Code', 'JetBrains Mono', monospace;
}
`})}),`
`,e.jsx(n.h3,{id:"option-2-tailwind-config-override",children:"Option 2: Tailwind Config Override"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-typescript",children:`// tailwind.config.ts
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        mono: ['Fira Code', ...defaultTheme.fontFamily.mono],
      },
    },
  },
};
`})}),`
`,e.jsx(n.h3,{id:"option-3-css-class-override",children:"Option 3: CSS Class Override"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* Target library components specifically */
.my-app [class*='mdt-'] {
  font-family: 'Your Custom Font', system-ui, sans-serif;
}
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Note:"}),` When using custom fonts, you must load the font files in your application
(via `,e.jsx(n.code,{children:"@font-face"}),", Google Fonts, Adobe Fonts, or self-hosting)."]}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"related",children:"Related"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"?path=/docs/foundation-colors-palette--docs",children:"Colors"})," - Color system"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"?path=/story/foundation-spacing-overview--overview",children:"Spacing"})," - Spacing tokens"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"?path=/docs/foundation-accessibility--docs",children:"Accessibility"})," - Accessibility guidelines"]}),`
`]})]})}function x(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{x as default};
//# sourceMappingURL=Typography-DAYsfJs4.js.map
