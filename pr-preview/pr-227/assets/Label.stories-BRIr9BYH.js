import{j as e}from"./iframe-CW534BkR.js";import{L as t}from"./Label-CbXLT8Ik.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DXAUsCas.js";import"./index-BARkj9Z8.js";const w={title:"New Components/Label",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["The uppercase micro-heading that names a group of fields, a section, or a column.","","Three of the four systems have one, and between them they use **three different","letter-spacings**: 0.04em, 0.05em and 0.06em. Org Mgmt also records its size and","line-height drifting across six files.","","This settles on 0.05em — the middle of the three, and an existing step on the","scale rather than a fourth bespoke value."].join(`
`)}}},args:{children:"Connection"}},d={},a={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-300",children:[e.jsx(t,{size:"sm",children:"Small — the default"}),e.jsx(t,{size:"md",children:"Medium"})]})},s={name:"In context",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-flex mdt-w-80 mdt-flex-col mdt-gap-space-500",children:[e.jsxs("div",{children:[e.jsx(t,{children:"Connection"}),e.jsx("div",{className:"mdt-mt-space-200 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-300 mdt-text-size-body-large mdt-text-foreground",children:"10.4.22.9 · port 22"})]}),e.jsxs("div",{children:[e.jsx(t,{children:"Credentials"}),e.jsx("div",{className:"mdt-mt-space-200 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-300 mdt-text-size-body-large mdt-text-foreground",children:"svc-monitoring"})]})]})},r={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-300",children:[e.jsx(t,{children:"span — the default, purely visual"}),e.jsx(t,{as:"h3",children:"h3 — a genuine section heading"}),e.jsx(t,{as:"h4",children:"h4 — a sub-heading"}),e.jsxs("fieldset",{className:"mdt-border mdt-border-border mdt-p-space-300",children:[e.jsx(t,{as:"legend",children:"legend — naming a fieldset"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-text-muted-foreground",children:"Fields go here"})]})]})};var o,n,m;d.parameters={...d.parameters,docs:{...(o=d.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(m=(n=d.parameters)==null?void 0:n.docs)==null?void 0:m.source}}};var i,l,c;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
      <Label size="sm">Small — the default</Label>
      <Label size="md">Medium</Label>
    </div>
}`,...(c=(l=a.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var p,h,u,b,g;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'In context',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="mdt-flex mdt-w-80 mdt-flex-col mdt-gap-space-500">
      <div>
        <Label>Connection</Label>
        <div className="mdt-mt-space-200 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-300 mdt-text-size-body-large mdt-text-foreground">
          10.4.22.9 · port 22
        </div>
      </div>
      <div>
        <Label>Credentials</Label>
        <div className="mdt-mt-space-200 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-300 mdt-text-size-body-large mdt-text-foreground">
          svc-monitoring
        </div>
      </div>
    </div>
}`,...(u=(h=s.parameters)==null?void 0:h.docs)==null?void 0:u.source},description:{story:"Naming a group of fields, which is what it is mostly for.",...(g=(b=s.parameters)==null?void 0:b.docs)==null?void 0:g.description}}};var x,f,v,j,L;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
      <Label>span — the default, purely visual</Label>
      <Label as="h3">h3 — a genuine section heading</Label>
      <Label as="h4">h4 — a sub-heading</Label>
      <fieldset className="mdt-border mdt-border-border mdt-p-space-300">
        <Label as="legend">legend — naming a fieldset</Label>
        <p className="mdt-text-size-body-large mdt-text-muted-foreground">Fields go here</p>
      </fieldset>
    </div>
}`,...(v=(f=r.parameters)==null?void 0:f.docs)==null?void 0:v.source},description:{story:`Render it as a real heading or a legend when it is one, so the structure is
not lost on a screen reader.`,...(L=(j=r.parameters)==null?void 0:j.docs)==null?void 0:L.description}}};const I=["Default","Sizes","InContext","Semantics"];export{d as Default,s as InContext,r as Semantics,a as Sizes,I as __namedExportsOrder,w as default};
//# sourceMappingURL=Label.stories-BRIr9BYH.js.map
