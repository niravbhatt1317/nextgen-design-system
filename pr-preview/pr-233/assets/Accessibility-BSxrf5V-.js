import{j as e}from"./iframe-BSEw6d7t.js";import{useMDXComponents as l}from"./index-C8f0vkDH.js";import{M as r}from"./blocks-C414pIOU.js";import"./preload-helper-Dp1pzeXC.js";import"./index-SjoTMFTc.js";import"./index-DtY629Up.js";function s(i){const n={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",input:"input",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Foundation/Accessibility"}),`
`,e.jsx(n.h1,{id:"accessibility",children:"Accessibility"}),`
`,e.jsx(n.p,{children:"Motadata React Library is built with accessibility as a core principle. All components are designed to be WCAG 2.1 AA compliant."}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"our-accessibility-commitment",children:"Our Accessibility Commitment"}),`
`,e.jsx(n.p,{children:"We are committed to making our components accessible to everyone, including:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"People using screen readers"}),`
`,e.jsx(n.li,{children:"People using keyboard-only navigation"}),`
`,e.jsx(n.li,{children:"People with visual impairments"}),`
`,e.jsx(n.li,{children:"People with motor disabilities"}),`
`,e.jsx(n.li,{children:"People using assistive technologies"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"wcag-21-compliance",children:"WCAG 2.1 Compliance"}),`
`,e.jsxs(n.p,{children:["All components meet ",e.jsx(n.strong,{children:"WCAG 2.1 Level AA"})," standards, including:"]}),`
`,e.jsx(n.h3,{id:"perceivable",children:"Perceivable"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Sufficient color contrast (4.5:1 for normal text, 3:1 for large text)"}),`
`,e.jsx(n.li,{children:"Text alternatives for non-text content"}),`
`,e.jsx(n.li,{children:"Adaptable layouts that work in different orientations"}),`
`,e.jsx(n.li,{children:"Distinguishable content with clear visual hierarchy"}),`
`]}),`
`,e.jsx(n.h3,{id:"operable",children:"Operable"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Full keyboard accessibility"}),`
`,e.jsx(n.li,{children:"Sufficient time for interactions"}),`
`,e.jsx(n.li,{children:"No content that could cause seizures"}),`
`,e.jsx(n.li,{children:"Clear navigation and focus indicators"}),`
`]}),`
`,e.jsx(n.h3,{id:"understandable",children:"Understandable"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Readable and understandable text"}),`
`,e.jsx(n.li,{children:"Predictable component behavior"}),`
`,e.jsx(n.li,{children:"Input assistance and error prevention"}),`
`,e.jsx(n.li,{children:"Clear error messages"}),`
`]}),`
`,e.jsx(n.h3,{id:"robust",children:"Robust"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Compatible with current and future assistive technologies"}),`
`,e.jsx(n.li,{children:"Valid, semantic HTML"}),`
`,e.jsx(n.li,{children:"ARIA attributes when needed"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"keyboard-navigation",children:"Keyboard Navigation"}),`
`,e.jsx(n.p,{children:"All components support full keyboard navigation:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Key"}),e.jsx(n.th,{children:"Action"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Tab"}),e.jsx(n.td,{children:"Move focus forward"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Shift + Tab"}),e.jsx(n.td,{children:"Move focus backward"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Enter / Space"}),e.jsx(n.td,{children:"Activate buttons, toggle switches"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Escape"}),e.jsx(n.td,{children:"Close dialogs, dismiss menus"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Arrow Keys"}),e.jsx(n.td,{children:"Navigate within lists, menus, tabs"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Home / End"}),e.jsx(n.td,{children:"Jump to first/last item"})]})]})]}),`
`,e.jsx(n.h3,{id:"testing-keyboard-navigation",children:"Testing Keyboard Navigation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Try navigating your app without a mouse
# All interactive elements should be:
# 1. Reachable via Tab key
# 2. Have visible focus indicators
# 3. Activate with Enter or Space
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"screen-reader-support",children:"Screen Reader Support"}),`
`,e.jsx(n.p,{children:"All components include proper ARIA attributes and semantic HTML:"}),`
`,e.jsx(n.h3,{id:"aria-labels",children:"ARIA Labels"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// Button with descriptive label
<Button aria-label="Close dialog">
  <X />
</Button>

// Input with associated label
<Input
  id="email"
  aria-describedby="email-help"
  aria-invalid={hasError}
/>
`})}),`
`,e.jsx(n.h3,{id:"live-regions",children:"Live Regions"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// Announce dynamic content to screen readers
<div role="status" aria-live="polite">
  Item added to cart
</div>

<div role="alert" aria-live="assertive">
  Error: Please fix the form errors
</div>
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"color-contrast",children:"Color Contrast"}),`
`,e.jsx(n.p,{children:"All color combinations meet WCAG AA standards:"}),`
`,e.jsx(n.h3,{id:"text-contrast",children:"Text Contrast"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Normal text"})," (< 18pt): 4.5:1 minimum"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Large text"})," (≥ 18pt or 14pt bold): 3:1 minimum"]}),`
`]}),`
`,e.jsx(n.h3,{id:"ui-components",children:"UI Components"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Borders, icons, focus indicators"}),": 3:1 minimum"]}),`
`]}),`
`,e.jsx(n.h3,{id:"testing-contrast",children:"Testing Contrast"}),`
`,e.jsx(n.p,{children:"Use browser DevTools or online tools:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Chrome DevTools Contrast Ratio checker"}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://webaim.org/resources/contrastchecker/",rel:"nofollow",children:"WebAIM Contrast Checker"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://www.tpgi.com/color-contrast-checker/",rel:"nofollow",children:"Colour Contrast Analyser"})}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"focus-management",children:"Focus Management"}),`
`,e.jsx(n.h3,{id:"visible-focus-indicators",children:"Visible Focus Indicators"}),`
`,e.jsx(n.p,{children:"All interactive elements have clear focus styles:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* Default focus ring */
.mdt-focus-visible:focus-visible {
  outline: 2px solid hsl(var(--mdt-ring));
  outline-offset: 2px;
}
`})}),`
`,e.jsx(n.h3,{id:"focus-trapping",children:"Focus Trapping"}),`
`,e.jsx(n.p,{children:"Dialogs and modals trap focus within them:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// Focus is trapped within dialog
<Dialog>
  <DialogContent>
    {/* Tab cycles through these elements only */}
    <input />
    <button>Save</button>
    <button>Cancel</button>
  </DialogContent>
</Dialog>
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"semantic-html",children:"Semantic HTML"}),`
`,e.jsx(n.p,{children:"We use proper semantic HTML elements:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// ✅ Good: Semantic button
<button onClick={handleClick}>Click me</button>

// ❌ Bad: Div styled as button
<div onClick={handleClick}>Click me</div>

// ✅ Good: Proper heading hierarchy
<h1>Page Title</h1>
<h2>Section Title</h2>
<h3>Subsection</h3>

// ✅ Good: Form labels
<label htmlFor="name">Name</label>
<input id="name" />
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"component-specific-accessibility",children:"Component-Specific Accessibility"}),`
`,e.jsx(n.h3,{id:"buttons",children:"Buttons"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Uses ",e.jsx(n.code,{children:"<button>"})," element"]}),`
`,e.jsx(n.li,{children:"Has accessible name (text or aria-label)"}),`
`,e.jsx(n.li,{children:"Disabled state communicated to screen readers"}),`
`,e.jsx(n.li,{children:"Keyboard accessible"}),`
`]}),`
`,e.jsx(n.h3,{id:"inputs",children:"Inputs"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Associated with ",e.jsx(n.code,{children:"<label>"})," using htmlFor/id"]}),`
`,e.jsx(n.li,{children:"Error messages linked with aria-describedby"}),`
`,e.jsx(n.li,{children:"Invalid state indicated with aria-invalid"}),`
`,e.jsx(n.li,{children:"Required fields marked with aria-required"}),`
`]}),`
`,e.jsx(n.h3,{id:"dialogs",children:"Dialogs"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Focus trapped within dialog"}),`
`,e.jsx(n.li,{children:"Escape key closes dialog"}),`
`,e.jsx(n.li,{children:"Focus returns to trigger element on close"}),`
`,e.jsx(n.li,{children:'Proper role="dialog" and aria-modal'}),`
`]}),`
`,e.jsx(n.h3,{id:"dropdown-menus",children:"Dropdown Menus"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Keyboard navigable with arrow keys"}),`
`,e.jsx(n.li,{children:'Proper role="menu" and role="menuitem"'}),`
`,e.jsx(n.li,{children:"Screen reader announcements"}),`
`,e.jsx(n.li,{children:"Focus management"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"testing-for-accessibility",children:"Testing for Accessibility"}),`
`,e.jsx(n.h3,{id:"automated-testing",children:"Automated Testing"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# Install axe-core for automated testing
npm install -D @axe-core/react

# Run accessibility tests
npm run test:a11y
`})}),`
`,e.jsx(n.h3,{id:"manual-testing-checklist",children:"Manual Testing Checklist"}),`
`,e.jsxs(n.ul,{className:"contains-task-list",children:[`
`,e.jsxs(n.li,{className:"task-list-item",children:[e.jsx(n.input,{type:"checkbox",disabled:!0})," ","Navigate entire app using only keyboard"]}),`
`,e.jsxs(n.li,{className:"task-list-item",children:[e.jsx(n.input,{type:"checkbox",disabled:!0})," ","Test with screen reader (NVDA, JAWS, VoiceOver)"]}),`
`,e.jsxs(n.li,{className:"task-list-item",children:[e.jsx(n.input,{type:"checkbox",disabled:!0})," ","Check color contrast with DevTools"]}),`
`,e.jsxs(n.li,{className:"task-list-item",children:[e.jsx(n.input,{type:"checkbox",disabled:!0})," ","Test at 200% zoom level"]}),`
`,e.jsxs(n.li,{className:"task-list-item",children:[e.jsx(n.input,{type:"checkbox",disabled:!0})," ","Test in high contrast mode"]}),`
`,e.jsxs(n.li,{className:"task-list-item",children:[e.jsx(n.input,{type:"checkbox",disabled:!0})," ","Verify all images have alt text"]}),`
`,e.jsxs(n.li,{className:"task-list-item",children:[e.jsx(n.input,{type:"checkbox",disabled:!0})," ","Check form validation errors are announced"]}),`
`,e.jsxs(n.li,{className:"task-list-item",children:[e.jsx(n.input,{type:"checkbox",disabled:!0})," ","Ensure focus indicators are visible"]}),`
`]}),`
`,e.jsx(n.h3,{id:"screen-readers",children:"Screen Readers"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Windows:"})," NVDA (free), JAWS"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Mac:"})," VoiceOver (built-in)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Linux:"})," Orca"]}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"accessibility-tools",children:"Accessibility Tools"}),`
`,e.jsx(n.h3,{id:"browser-extensions",children:"Browser Extensions"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"axe DevTools"})," - Automated accessibility testing"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"WAVE"})," - Visual feedback on accessibility"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Lighthouse"})," - Accessibility audits in Chrome"]}),`
`]}),`
`,e.jsx(n.h3,{id:"testing-tools",children:"Testing Tools"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Pa11y"})," - Automated accessibility testing"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"jest-axe"})," - Accessibility testing in Jest"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Storybook a11y addon"})," - Built into this Storybook"]}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"common-accessibility-patterns",children:"Common Accessibility Patterns"}),`
`,e.jsx(n.h3,{id:"skip-links",children:"Skip Links"}),`
`,e.jsx(n.p,{children:"Allow keyboard users to skip to main content:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<a href="#main-content" className="skip-link">
  Skip to main content
</a>

<main id="main-content">
  {/* Page content */}
</main>
`})}),`
`,e.jsx(n.h3,{id:"error-messages",children:"Error Messages"}),`
`,e.jsx(n.p,{children:"Announce errors to screen readers:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`<Input
  aria-invalid={hasError}
  aria-describedby={hasError ? "error-message" : undefined}
/>
{hasError && (
  <div id="error-message" role="alert">
    This field is required
  </div>
)}
`})}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"resources",children:"Resources"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://www.w3.org/WAI/WCAG21/quickref/",rel:"nofollow",children:"WCAG 2.1 Guidelines"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://www.radix-ui.com/primitives/docs/overview/accessibility",rel:"nofollow",children:"Radix UI Accessibility"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://webaim.org/",rel:"nofollow",children:"WebAIM"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://www.a11yproject.com/",rel:"nofollow",children:"A11y Project"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://developer.mozilla.org/en-US/docs/Web/Accessibility",rel:"nofollow",children:"MDN Accessibility"})}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{id:"related",children:"Related"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"?path=/docs/foundation-colors-palette--docs",children:"Colors"})," - Accessible color system"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"?path=/story/foundation-typography-overview--overview",children:"Typography"})," - Readable typography"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"?path=/docs/catalog--docs",children:"Components"})," - All accessible components"]}),`
`]})]})}function x(i={}){const{wrapper:n}={...l(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(s,{...i})}):s(i)}export{x as default};
//# sourceMappingURL=Accessibility-BSxrf5V-.js.map
