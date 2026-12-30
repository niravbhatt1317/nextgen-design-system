import{j as e}from"./iframe-NTe5kgsz.js";import{R as f}from"./RequiredMark-DUTy_YgL.js";import{I as a}from"./Input-DjZrgCAi.js";import{S as x}from"./Select-B4rYMrqC.js";import{C as y}from"./Combobox-CrX_Vbp9.js";import{T as w}from"./Textarea-CCnVBcLA.js";import{F as q}from"./FormLabel-CxJSexmG.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BMhWdfcr.js";import"./index-Cv6zBwav.js";import"./Icon-BgZY3OeA.js";import"./picked-row-BGnBNViw.js";import"./index-DNEo9wwd.js";import"./index-BlmDGcFD.js";import"./index-Dtfkd_Fr.js";import"./index-BdQq_4o_.js";import"./index-DWoFRGFi.js";import"./index-DQ_PNnQd.js";import"./index-BKJ4lhe1.js";import"./index-CosWcNwn.js";import"./index-01y6F8oZ.js";import"./index-D431Ccib.js";import"./index-C-1G5p1O.js";import"./index-DmgsfG2B.js";import"./index-Cvr-WJCm.js";import"./index-CkH2exuJ.js";import"./index-8r3AAEOZ.js";import"./index-Dz8XbPqM.js";import"./index-Yer8kRFy.js";import"./index-Cw0kk8sq.js";import"./index-Cil6LRJ_.js";import"./index-Hlh3ERCS.js";import"./HoverCard-BAsLnKZj.js";import"./index-NNfzv8js.js";import"./index-DMYfxB5w.js";import"./Popover-CVYQ466c.js";import"./DropdownMenu-D7GwPc5b.js";import"./index-P6CWApV1.js";import"./Checkbox-hb9J1-ML.js";const le={title:"New Components/RequiredMark",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["The red asterisk after the label of a field that must be filled in. 3 off the word, in the danger red.",'The star is for the eye only; a screen reader hears the word "required" instead.',"","**Every library field draws it by itself** when given `required` - Input, Textarea, Select, Combobox and","FormLabel. Put `<RequiredMark />` after the text of a label you draw yourself.","","`announce={false}` keeps the star and drops the hidden word, for a label whose field already tells a screen","reader it is required (`required` or `aria-required` on the control) - so the word is not heard twice.","",`**Ported from the console's RequiredMark (Pranjal, 2026-10-22)**: "In many forms we have mandatory fields but`,'we are not showing asterisk, so give that symbol beside label".'].join(`
`)}}},argTypes:{announce:{control:"boolean"}}},r={render:b=>e.jsxs("span",{className:"mdt-text-size-body mdt-font-medium mdt-text-neutral-90","data-testid":"hand-label",children:["Organization name",e.jsx(f,{...b})]})},o=[{value:"admin",label:"Administrator"},{value:"viewer",label:"Viewer"}],t={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-flex mdt-w-[22rem] mdt-max-w-full mdt-flex-col mdt-gap-space-400",children:[e.jsx(a,{label:"Full name",placeholder:"Enter full name",required:!0}),e.jsx(x,{label:"Role",options:o,placeholder:"Select a role",required:!0}),e.jsx(y,{label:"Owner",options:o,placeholder:"Select an owner",required:!0}),e.jsx(w,{label:"Reason",placeholder:"Why this change",required:!0}),e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-150",children:[e.jsx(q,{htmlFor:"story-email",weight:"medium",required:!0,children:"Email"}),e.jsx(a,{id:"story-email",placeholder:"name@company.com",required:!0})]})]})};var i,l,s,m,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: args => <span className="mdt-text-size-body mdt-font-medium mdt-text-neutral-90" data-testid="hand-label">
      Organization name
      <RequiredMark {...args} />
    </span>
}`,...(s=(l=r.parameters)==null?void 0:l.docs)==null?void 0:s.source},description:{story:"After the words of a label you draw yourself.",...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.description}}};var n,p,c,u,h;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="mdt-flex mdt-w-[22rem] mdt-max-w-full mdt-flex-col mdt-gap-space-400">
      <Input label="Full name" placeholder="Enter full name" required />
      <Select label="Role" options={OPTIONS} placeholder="Select a role" required />
      <Combobox label="Owner" options={OPTIONS} placeholder="Select an owner" required />
      <Textarea label="Reason" placeholder="Why this change" required />
      <div className="mdt-flex mdt-flex-col mdt-gap-space-150">
        <FormLabel htmlFor="story-email" weight="medium" required>
          Email
        </FormLabel>
        <Input id="story-email" placeholder="name@company.com" required />
      </div>
    </div>
}`,...(c=(p=t.parameters)==null?void 0:p.docs)==null?void 0:c.source},description:{story:"The same mark in every library field that takes `required`.",...(h=(u=t.parameters)==null?void 0:u.docs)==null?void 0:h.description}}};const se=["Default","InTheFields"];export{r as Default,t as InTheFields,se as __namedExportsOrder,le as default};
//# sourceMappingURL=RequiredMark.stories-BsM3njsA.js.map
