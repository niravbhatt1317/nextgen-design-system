import{j as e}from"./iframe-CsPEV8Ar.js";import{R as f}from"./RequiredMark-CwqBuCJm.js";import{I as a}from"./Input-XcYit5oS.js";import{S as x}from"./Select-BfAGJ_Jy.js";import{C as w}from"./Combobox-hWUEHHhE.js";import{T as y}from"./Textarea-CRhupclu.js";import{F as q}from"./FormLabel-DyHck6v9.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C4a3ZbMu.js";import"./index-C-zUVHlc.js";import"./index-C6xV686X.js";import"./Icon-h0TCPjJf.js";import"./picked-row-BGnBNViw.js";import"./index-DSL62Qy9.js";import"./index-BWGkZE0m.js";import"./index-BKFl9tHz.js";import"./index-BdQq_4o_.js";import"./index-CDoa-iyW.js";import"./index-BVxgtv1S.js";import"./index-D-rJnUL9.js";import"./index-BsWT5mY4.js";import"./index-1L_Eskkj.js";import"./index-CRs2DEal.js";import"./index-BT7uOhDp.js";import"./index-CmsEBxy_.js";import"./index-CpK2l75q.js";import"./index-DJQumFq6.js";import"./index-B4p650GR.js";import"./index-BBWmI7tV.js";import"./index--k-kPrcv.js";import"./index-P5ECkWfa.js";import"./index-CIeHdcb9.js";import"./index-CWO8inca.js";import"./HoverCard-CQnZOva4.js";import"./index-Cf6j-tEm.js";import"./index-B64Icjzr.js";import"./Popover-CD656un2.js";import"./DropdownMenu-CQydEOB_.js";import"./index-qkLVKPCJ.js";import"./Checkbox-CegHCuQD.js";const me={title:"New Components/RequiredMark",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["The red asterisk after the label of a field that must be filled in. 3 off the word, in the danger red.",'The star is for the eye only; a screen reader hears the word "required" instead.',"","**Every library field draws it by itself** when given `required` - Input, Textarea, Select, Combobox and","FormLabel. Put `<RequiredMark />` after the text of a label you draw yourself.","","`announce={false}` keeps the star and drops the hidden word, for a label whose field already tells a screen","reader it is required (`required` or `aria-required` on the control) - so the word is not heard twice.","",`**Ported from the console's RequiredMark (Pranjal, 2026-10-22)**: "In many forms we have mandatory fields but`,'we are not showing asterisk, so give that symbol beside label".'].join(`
`)}}},argTypes:{announce:{control:"boolean"}}},r={render:b=>e.jsxs("span",{className:"mdt-text-[13px] mdt-font-medium mdt-text-neutral-90","data-testid":"hand-label",children:["Organization name",e.jsx(f,{...b})]})},o=[{value:"admin",label:"Administrator"},{value:"viewer",label:"Viewer"}],t={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-flex mdt-w-[22rem] mdt-max-w-full mdt-flex-col mdt-gap-4",children:[e.jsx(a,{label:"Full name",placeholder:"Enter full name",required:!0}),e.jsx(x,{label:"Role",options:o,placeholder:"Select a role",required:!0}),e.jsx(w,{label:"Owner",options:o,placeholder:"Select an owner",required:!0}),e.jsx(y,{label:"Reason",placeholder:"Why this change",required:!0}),e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-1.5",children:[e.jsx(q,{htmlFor:"story-email",weight:"medium",required:!0,children:"Email"}),e.jsx(a,{id:"story-email",placeholder:"name@company.com",required:!0})]})]})};var i,l,m,s,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: args => <span className="mdt-text-[13px] mdt-font-medium mdt-text-neutral-90" data-testid="hand-label">
      Organization name
      <RequiredMark {...args} />
    </span>
}`,...(m=(l=r.parameters)==null?void 0:l.docs)==null?void 0:m.source},description:{story:"After the words of a label you draw yourself.",...(d=(s=r.parameters)==null?void 0:s.docs)==null?void 0:d.description}}};var n,p,c,u,h;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="mdt-flex mdt-w-[22rem] mdt-max-w-full mdt-flex-col mdt-gap-4">
      <Input label="Full name" placeholder="Enter full name" required />
      <Select label="Role" options={OPTIONS} placeholder="Select a role" required />
      <Combobox label="Owner" options={OPTIONS} placeholder="Select an owner" required />
      <Textarea label="Reason" placeholder="Why this change" required />
      <div className="mdt-flex mdt-flex-col mdt-gap-1.5">
        <FormLabel htmlFor="story-email" weight="medium" required>
          Email
        </FormLabel>
        <Input id="story-email" placeholder="name@company.com" required />
      </div>
    </div>
}`,...(c=(p=t.parameters)==null?void 0:p.docs)==null?void 0:c.source},description:{story:"The same mark in every library field that takes `required`.",...(h=(u=t.parameters)==null?void 0:u.docs)==null?void 0:h.description}}};const se=["Default","InTheFields"];export{r as Default,t as InTheFields,se as __namedExportsOrder,me as default};
//# sourceMappingURL=RequiredMark.stories-CDV8Jsi4.js.map
