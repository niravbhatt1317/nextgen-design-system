import{j as e}from"./iframe-DZOLgeg7.js";import{S as t}from"./SecretDots-OINZkCiV.js";import{L as N}from"./Label-DN1OLMCP.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./index-DXAUsCas.js";const k={title:"New Components/SecretDots",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["A masked secret.","","**Always eight bullets**, whatever the secret really is. Credential fixes the","count deliberately so the rendering does not leak how long the value is.","","Credential's audit also records a gap this closes: its dots are `aria-hidden`, so a","screen-reader user gets no indication a secret exists at all unless the caller","happens to supply a caption. Here the caption is built in."].join(`
`)}}}},r={},d={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-300",children:[e.jsx(t,{size:"sm"}),e.jsx(t,{size:"md"})]})},s={name:"Fixed length",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-300",children:[e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-400",children:[e.jsx(t,{label:"Hidden four-character secret"}),e.jsx("span",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:"masking a 4-character value"})]}),e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-400",children:[e.jsx(t,{label:"Hidden sixty-character secret"}),e.jsx("span",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:"masking a 60-character value"})]})]})},a={name:"In context",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-w-80 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-400",children:[e.jsx(N,{children:"Secret"}),e.jsxs("div",{className:"mdt-mt-space-200 mdt-flex mdt-items-center mdt-justify-between",children:[e.jsx(t,{label:"Hidden credential secret"}),e.jsx("span",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:"Local store"})]})]})};var m,c,o;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(o=(c=r.parameters)==null?void 0:c.docs)==null?void 0:o.source}}};var n,l,i;d.parameters={...d.parameters,docs:{...(n=d.parameters)==null?void 0:n.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
      <SecretDots size="sm" />
      <SecretDots size="md" />
    </div>
}`,...(i=(l=d.parameters)==null?void 0:l.docs)==null?void 0:i.source}}};var p,x,u,h,g;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Fixed length',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
      <div className="mdt-flex mdt-items-center mdt-gap-space-400">
        <SecretDots label="Hidden four-character secret" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">
          masking a 4-character value
        </span>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-400">
        <SecretDots label="Hidden sixty-character secret" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">
          masking a 60-character value
        </span>
      </div>
    </div>
}`,...(u=(x=s.parameters)==null?void 0:x.docs)==null?void 0:u.source},description:{story:"Same length every time, so nothing about the secret is given away.",...(g=(h=s.parameters)==null?void 0:h.docs)==null?void 0:g.description}}};var b,f,v,j,y;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'In context',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="mdt-w-80 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-400">
      <Label>Secret</Label>
      <div className="mdt-mt-space-200 mdt-flex mdt-items-center mdt-justify-between">
        <SecretDots label="Hidden credential secret" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">Local store</span>
      </div>
    </div>
}`,...(v=(f=a.parameters)==null?void 0:f.docs)==null?void 0:v.source},description:{story:"Where it actually appears — in a labelled row on a detail panel.",...(y=(j=a.parameters)==null?void 0:j.docs)==null?void 0:y.description}}};const C=["Default","Sizes","FixedLength","InContext"];export{r as Default,s as FixedLength,a as InContext,d as Sizes,C as __namedExportsOrder,k as default};
//# sourceMappingURL=SecretDots.stories-DTdnXM4r.js.map
