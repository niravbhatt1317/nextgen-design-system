import{j as e}from"./iframe-pzS-wUbD.js";import"./index-C6xV686X.js";import{I as n}from"./InfoTip-1Ym39FtX.js";import{I as z}from"./Icon-Dq_QfnuK.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./Tooltip-CcHCIrok.js";import"./index-_tsqMz7W.js";import"./index-lNdGJnSX.js";import"./index-Dp3tj2Fv.js";import"./index-D-nsvYSr.js";import"./index-D65USGfj.js";import"./index-DFhLFjO7.js";import"./index-CjJip14o.js";import"./index-BSo05PGH.js";import"./index-ByXA2OB8.js";import"./index-CnIdG8-1.js";import"./index-DF3JTiYA.js";import"./index-BjizltHY.js";import"./index-Brn2_59x.js";import"./index-CvuVXdFy.js";import"./index-DXAUsCas.js";const{userEvent:M,within:C}=__STORYBOOK_MODULE_TEST__,re={title:"New Components/InfoTip",component:n,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:["The ⓘ beside a heading or a label, in place of a helper paragraph. Its explainer opens in the library Tooltip on hover, on keyboard focus and on a press - touch has no hover - and a second press on the ⓘ does not blink it shut. Leaving, Escape, blur or a press anywhere else closes it.","","A 20px box holding the filled info glyph at 14, quiet at rest so it never competes with the heading beside it; the explainer opens under its start, reads from the left and wraps at 340.","",'On hover, focus and while its explainer is open **only the glyph answers**: neutral-40 darkens to neutral-60 and nothing is drawn behind it, in either theme, so it never shows a pale box on a tinted card (Pranjal, 2026-10-27: "only icon should have hover"). The keyboard keeps its focus ring.',"","`learnMore` adds a link at the foot. The pointer can travel into the bubble to reach it, and Tab on the open ⓘ moves into it; from the link, Tab moves on, Shift+Tab returns to the ⓘ and Escape closes.","","**Ported from the console (Pranjal, 2026-10-13)**, which had three hand-made copies: the Settings headings' ⓘ (its look), the offboarding cards' ⓘ (the same placement) and the setup drawers' ⓘ (its press-to-open behaviour). The link is new."].join(`
`)}}},args:{label:"About Security policy",children:"Applies to every user in this organization. A stricter rule set on a site wins over this one."},argTypes:{learnMore:{control:"object"},icon:{control:!1}},decorators:[i=>e.jsx("div",{className:"mdt-flex mdt-min-h-[220px] mdt-items-start mdt-justify-center mdt-pt-space-600",children:e.jsx(i,{})})]},a={},t={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-flex mdt-w-[24rem] mdt-flex-col mdt-gap-space-600",children:[e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-100",children:[e.jsx("h3",{className:"mdt-m-space-0 mdt-text-size-heading-small mdt-font-semibold mdt-text-foreground",children:"Security policy"}),e.jsx(n,{label:"About Security policy",children:"Applies to every user in this organization. A stricter rule set on a site wins over this one."})]}),e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-100",children:[e.jsx("span",{className:"mdt-text-size-body mdt-font-medium mdt-text-neutral-90",children:"Entity ID"}),e.jsx(n,{label:"About Entity ID",children:"The name your identity provider knows OneOps by. Paste it into the provider's SAML settings."})]})]})},r={parameters:{controls:{disable:!0}},play:async({canvasElement:i})=>{await M.hover(C(i).getByRole("button",{name:"About retiring"}))},render:()=>e.jsxs("div",{className:"mdt-flex mdt-w-[24rem] mdt-items-center mdt-gap-space-100 mdt-rounded-lg mdt-border mdt-border-solid mdt-border-feedback-danger-border mdt-bg-feedback-danger-bg mdt-p-space-400",children:[e.jsx("h3",{className:"mdt-m-space-0 mdt-text-size-body-large mdt-font-semibold mdt-text-foreground",children:"Retire this agent"}),e.jsx(n,{label:"About retiring",children:"The agent stops reporting and its seat is released. Its history stays for 30 days."})]})},s={args:{label:"About SCIM",children:"Your identity provider creates, updates and removes users here, so nobody has to do it by hand.",learnMore:{href:"https://scim.cloud",newTab:!0}}},o={args:{label:"Why this mapping is broken",children:"The source attribute no longer exists in the directory. Pick another, or remove the row.",icon:e.jsx(z,{name:"alert-triangle",size:14,"aria-hidden":!0})}};var d,m,l;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(l=(m=a.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var c,p,h,u,b;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="mdt-flex mdt-w-[24rem] mdt-flex-col mdt-gap-space-600">
      <div className="mdt-flex mdt-items-center mdt-gap-space-100">
        <h3 className="mdt-m-space-0 mdt-text-size-heading-small mdt-font-semibold mdt-text-foreground">
          Security policy
        </h3>
        <InfoTip label="About Security policy">
          Applies to every user in this organization. A stricter rule set on a site wins over this
          one.
        </InfoTip>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-100">
        <span className="mdt-text-size-body mdt-font-medium mdt-text-neutral-90">Entity ID</span>
        <InfoTip label="About Entity ID">
          The name your identity provider knows OneOps by. Paste it into the provider&apos;s SAML
          settings.
        </InfoTip>
      </div>
    </div>
}`,...(h=(p=t.parameters)==null?void 0:p.docs)==null?void 0:h.source},description:{story:"Beside a heading and beside a field label - where it lives.",...(b=(u=t.parameters)==null?void 0:u.docs)==null?void 0:b.description}}};var g,y,f,x,v;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.hover(within(canvasElement).getByRole('button', {
      name: 'About retiring'
    }));
  },
  render: () => <div className="mdt-flex mdt-w-[24rem] mdt-items-center mdt-gap-space-100 mdt-rounded-lg mdt-border mdt-border-solid mdt-border-feedback-danger-border mdt-bg-feedback-danger-bg mdt-p-space-400">
      <h3 className="mdt-m-space-0 mdt-text-size-body-large mdt-font-semibold mdt-text-foreground">
        Retire this agent
      </h3>
      <InfoTip label="About retiring">
        The agent stops reporting and its seat is released. Its history stays for 30 days.
      </InfoTip>
    </div>
}`,...(f=(y=r.parameters)==null?void 0:y.docs)==null?void 0:f.source},description:{story:`Under the pointer, on a tinted card: only the glyph darkens (neutral-40 to neutral-60) - nothing is drawn
behind it, so no pale box shows on the danger wash (Pranjal, 2026-10-27). The play hovers the ⓘ.`,...(v=(x=r.parameters)==null?void 0:x.docs)==null?void 0:v.description}}};var w,T,I,A,j;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: 'About SCIM',
    children: 'Your identity provider creates, updates and removes users here, so nobody has to do it by hand.',
    learnMore: {
      href: 'https://scim.cloud',
      newTab: true
    }
  }
}`,...(I=(T=s.parameters)==null?void 0:T.docs)==null?void 0:I.source},description:{story:"A link at the foot of the explainer.",...(j=(A=s.parameters)==null?void 0:A.docs)==null?void 0:j.description}}};var k,S,N,E,O;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    label: 'Why this mapping is broken',
    children: 'The source attribute no longer exists in the directory. Pick another, or remove the row.',
    icon: <Icon name="alert-triangle" size={14} aria-hidden />
  }
}`,...(N=(S=o.parameters)==null?void 0:S.docs)==null?void 0:N.source},description:{story:"Another glyph with the same explainer.",...(O=(E=o.parameters)==null?void 0:E.docs)==null?void 0:O.description}}};const se=["Default","InContext","HoveredOnATintedCard","WithLearnMore","CustomIcon"];export{o as CustomIcon,a as Default,r as HoveredOnATintedCard,t as InContext,s as WithLearnMore,se as __namedExportsOrder,re as default};
//# sourceMappingURL=InfoTip.stories-CKdszqmv.js.map
