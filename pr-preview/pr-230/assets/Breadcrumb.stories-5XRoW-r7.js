import{j as e,r as L}from"./iframe-Dtp4uhQr.js";import{B as t}from"./Breadcrumb-D9yedIDx.js";import"./index-C6xV686X.js";import{B as N}from"./Button-CSQFcFmp.js";import{I as P}from"./Icon-D-RxSkOU.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DXAUsCas.js";import"./index-BARkj9Z8.js";import"./icon-at-drawn-size-CUEQThOO.js";const C=[{label:"Settings"},{label:"User management",href:"#user-management"},{label:"Users"}],O=[{label:"User management"},{label:"Edit details"}],X={title:"New Components/Breadcrumb",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["A crumb says where you are and offers the way back.","","**Depth, not sequence.** Every place on a crumb already exists; you are simply","standing at the bottom of a path. A journey whose later steps have not happened yet","is `Stepper`; doors you can take in any order are `Tabs`.","","**Two forms.** The `page` form sits in the header band after the panel icon: 12/500","in the faint ink (`--mdt-faint`), the place you are on in the foreground (`--mdt-foreground`), and any ancestor given an","`href` or an `onSelect` can be followed. The `drawer` form replaces a drawer's title","while a page is open inside it — a back button, a 1 × 16 nick in neutral-30, the parent at 400 in the faint ink,","a chevron 14 with 7 either side, the step in the drawer title's own 14/600 on a 20 line in the soft ink","(neutral-130) — so the way back is visible before anyone commits.","","**In the drawer form the back button goes one step up, and every earlier step is a way back too.** Give an","earlier step an `onSelect` (or an `href`) and it is drawn in the faint ink, with the foreground and a dashed","underline under the pointer; the last step is where you are and never follows. The back button takes the","caller's path, so a dirty draft still gets its discard question first. Without `onBack` no button and no","nick are drawn and the steps alone are the way back.","","Every name stays on one line and is never shortened — the console’s crumb is nowrap throughout.","",'Announced as a navigation landmark named "Breadcrumb" holding a list, with the last',"item marked as the current page. The chevrons are drawing only.","","Measured against the console: /fields for the page form (2026-09-22); the Users drawer’s Edit and the Agent","Fleet module page for the drawer form (2026-11-12)."].join(`
`)}}},argTypes:{variant:{control:"inline-radio",options:["page","drawer"]},items:{control:!1},onBack:{control:!1},backLabel:{control:"text"},"aria-label":{control:"text"}},args:{items:C,variant:"page"}},z=({children:a})=>e.jsx("p",{className:"mdt-mt-space-300 mdt-text-size-body-small mdt-text-muted-foreground",children:a}),R=()=>{const[a,i]=L.useState(null);return e.jsxs("div",{children:[e.jsx(t,{items:[{label:"Settings"},{label:"User management",onSelect:()=>{i("User management")}},{label:"Users"}]}),e.jsx(z,{children:a?`Went to ${a}.`:"Click the middle crumb."})]})},r={parameters:{controls:{disable:!0}},render:()=>e.jsx(R,{})},H=()=>{const[a,i]=L.useState(null);return e.jsxs("div",{children:[e.jsx(t,{variant:"drawer",items:[{label:"User management",onSelect:()=>{i("the parent step")}},{label:"Edit details"}],onBack:()=>{i("the arrow")}}),e.jsx(z,{children:a!==null?`Went back by ${a}.`:'Press the arrow, or the parent step. The arrow is named "Back to User management".'})]})},s={parameters:{controls:{disable:!0}},render:()=>e.jsx(H,{})},n={name:"Drawer · three steps",parameters:{controls:{disable:!0}},render:()=>e.jsx(t,{variant:"drawer",items:[{label:"Agent details",onSelect:()=>{}},{label:"Modules",onSelect:()=>{}},{label:"Metrics"}],onBack:()=>{},backLabel:"Back to Modules"})},o={parameters:{controls:{disable:!0},layout:"fullscreen"},render:()=>e.jsxs("div",{className:"mdt-flex mdt-h-[60px] mdt-w-[1440px] mdt-max-w-full mdt-items-center mdt-gap-space-250 mdt-border-b mdt-border-neutral-30 mdt-bg-card mdt-pl-space-400 mdt-pr-space-600",children:[e.jsx(N,{variant:"ghost",iconOnly:!0,size:"sm",ariaLabel:"Collapse the sidebar",leftIcon:e.jsx(P,{name:"panel-left","aria-hidden":!0})}),e.jsx(t,{items:C})]})},d={parameters:{controls:{disable:!0},layout:"fullscreen"},render:()=>e.jsxs("div",{className:"mdt-flex mdt-min-h-[60px] mdt-w-[720px] mdt-max-w-full mdt-items-center mdt-justify-between mdt-gap-space-300 mdt-border-b mdt-border-divider mdt-bg-card mdt-px-space-500 mdt-py-space-150",children:[e.jsx(t,{variant:"drawer",items:O,onBack:()=>{}}),e.jsx(N,{variant:"ghost",iconOnly:!0,size:"sm",ariaLabel:"Close",leftIcon:e.jsx(P,{name:"x","aria-hidden":!0})})]})};var l,c,m,p,h;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <PageDemo />
}`,...(m=(c=r.parameters)==null?void 0:c.docs)==null?void 0:m.source},description:{story:`The header band's crumb: three places, the middle one clickable. The last is
where you are, in the foreground, and is never a link — you are already here.`,...(h=(p=r.parameters)==null?void 0:p.docs)==null?void 0:h.description}}};var u,b,g,w,f;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <DrawerDemo />
}`,...(g=(b=s.parameters)==null?void 0:b.docs)==null?void 0:g.source},description:{story:`The drawer's crumb, standing in the title's place. Back arrow, nick, the
parent in the faint ink at 400, a chevron, the step at the title's 14/600 in the soft ink.
The arrow goes one step up; the parent step is a way back too - point at it.`,...(f=(w=s.parameters)==null?void 0:w.docs)==null?void 0:f.description}}};var y,x,k,v,B;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Drawer · three steps',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Breadcrumb variant="drawer" items={[{
    label: 'Agent details',
    onSelect: () => undefined
  }, {
    label: 'Modules',
    onSelect: () => undefined
  }, {
    label: 'Metrics'
  }]} onBack={() => undefined} backLabel="Back to Modules" />
}`,...(k=(x=n.parameters)==null?void 0:x.docs)==null?void 0:k.source},description:{story:`Three steps deep: the arrow goes one page up (to "Modules"), and both earlier
steps go back too - "Agent details" straight to the drawer's first page,
"Modules" one page back.`,...(B=(v=n.parameters)==null?void 0:v.docs)==null?void 0:B.description}}};var j,S,D,T,A;o.parameters={...o.parameters,docs:{...(j=o.parameters)==null?void 0:j.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: () => <div className="mdt-flex mdt-h-[60px] mdt-w-[1440px] mdt-max-w-full mdt-items-center mdt-gap-space-250 mdt-border-b mdt-border-neutral-30 mdt-bg-card mdt-pl-space-400 mdt-pr-space-600">
      <Button variant="ghost" iconOnly size="sm" ariaLabel="Collapse the sidebar" leftIcon={<Icon name="panel-left" aria-hidden />} />
      <Breadcrumb items={PAGE} />
    </div>
}`,...(D=(S=o.parameters)==null?void 0:S.docs)==null?void 0:D.source},description:{story:`Where the page form lives: the B1 header band at 1440, 60 tall, the one band
with a bottom hairline (neutral-30, as the console renders it), padded 16 left so the
panel trigger hugs the rail and 24 right, everything 10 apart.`,...(A=(T=o.parameters)==null?void 0:T.docs)==null?void 0:A.description}}};var I,E,M,U,W;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: () => <div className="mdt-flex mdt-min-h-[60px] mdt-w-[720px] mdt-max-w-full mdt-items-center mdt-justify-between mdt-gap-space-300 mdt-border-b mdt-border-divider mdt-bg-card mdt-px-space-500 mdt-py-space-150">
      <Breadcrumb variant="drawer" items={DRAWER} onBack={() => undefined} />
      <Button variant="ghost" iconOnly size="sm" ariaLabel="Close" leftIcon={<Icon name="x" aria-hidden />} />
    </div>
}`,...(M=(E=d.parameters)==null?void 0:E.docs)==null?void 0:M.source},description:{story:`Where the drawer form lives: a 720 drawer's head, 60 tall, padded 6 · 20, a neutral-20
hairline under it, the crumb where the title was and the close at the right. The ✕ closes the whole
drawer; the arrow steps back one page.`,...(W=(U=d.parameters)==null?void 0:U.docs)==null?void 0:W.description}}};const Y=["Page","Drawer","DrawerThreeSteps","InAHeaderBand","InADrawerHead"];export{s as Drawer,n as DrawerThreeSteps,d as InADrawerHead,o as InAHeaderBand,r as Page,Y as __namedExportsOrder,X as default};
//# sourceMappingURL=Breadcrumb.stories-5XRoW-r7.js.map
