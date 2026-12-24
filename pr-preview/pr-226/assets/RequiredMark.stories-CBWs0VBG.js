import{j as e}from"./iframe-CPFYaGCz.js";import{R as f}from"./RequiredMark-CNZXxhnJ.js";import{I as a}from"./Input-Bph6wykP.js";import{S as x}from"./Select-Dhfb2Z6o.js";import{C as y}from"./Combobox-CyMyS2ah.js";import{T as w}from"./Textarea-I5h-Q_0j.js";import{F as q}from"./FormLabel-DhOx1vhf.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DlZuVj6R.js";import"./index-D1z7u3gF.js";import"./index-C6xV686X.js";import"./Icon-DHmyj7Yt.js";import"./picked-row-BGnBNViw.js";import"./index-DPIkrYQA.js";import"./index-CNxNIsrl.js";import"./index-BIRuo1Hn.js";import"./index-BdQq_4o_.js";import"./index-Ba2D4nmQ.js";import"./index-BYHWKOKA.js";import"./index-CebpQ8iw.js";import"./index-DDjKcygd.js";import"./index-CK19DjEz.js";import"./index-DeE6RrOR.js";import"./index-DJKa_dsf.js";import"./index-BJH6KPy6.js";import"./index-Cnr2fpeb.js";import"./index-DaNU9SUv.js";import"./index-DC9uhmEO.js";import"./index-BOx8Otsd.js";import"./index-Dj5y5-xH.js";import"./index-BalNZquy.js";import"./index-DyQAtL6g.js";import"./index-D4QMKBuH.js";import"./HoverCard-C7esLySK.js";import"./index-DBcZRKWh.js";import"./index-D3k3IIjc.js";import"./Popover-Cid3dv-8.js";import"./DropdownMenu-BtQNlMUt.js";import"./index-BDDwHOu5.js";import"./Checkbox-DRqaYIBE.js";const me={title:"New Components/RequiredMark",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["The red asterisk after the label of a field that must be filled in. 3 off the word, in the danger red.",'The star is for the eye only; a screen reader hears the word "required" instead.',"","**Every library field draws it by itself** when given `required` - Input, Textarea, Select, Combobox and","FormLabel. Put `<RequiredMark />` after the text of a label you draw yourself.","","`announce={false}` keeps the star and drops the hidden word, for a label whose field already tells a screen","reader it is required (`required` or `aria-required` on the control) - so the word is not heard twice.","",`**Ported from the console's RequiredMark (Pranjal, 2026-10-22)**: "In many forms we have mandatory fields but`,'we are not showing asterisk, so give that symbol beside label".'].join(`
`)}}},argTypes:{announce:{control:"boolean"}}},r={render:b=>e.jsxs("span",{className:"mdt-text-size-body mdt-font-medium mdt-text-neutral-90","data-testid":"hand-label",children:["Organization name",e.jsx(f,{...b})]})},o=[{value:"admin",label:"Administrator"},{value:"viewer",label:"Viewer"}],t={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"mdt-flex mdt-w-[22rem] mdt-max-w-full mdt-flex-col mdt-gap-4",children:[e.jsx(a,{label:"Full name",placeholder:"Enter full name",required:!0}),e.jsx(x,{label:"Role",options:o,placeholder:"Select a role",required:!0}),e.jsx(y,{label:"Owner",options:o,placeholder:"Select an owner",required:!0}),e.jsx(w,{label:"Reason",placeholder:"Why this change",required:!0}),e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-1.5",children:[e.jsx(q,{htmlFor:"story-email",weight:"medium",required:!0,children:"Email"}),e.jsx(a,{id:"story-email",placeholder:"name@company.com",required:!0})]})]})};var i,l,m,s,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: args => <span className="mdt-text-size-body mdt-font-medium mdt-text-neutral-90" data-testid="hand-label">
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
//# sourceMappingURL=RequiredMark.stories-CBWs0VBG.js.map
