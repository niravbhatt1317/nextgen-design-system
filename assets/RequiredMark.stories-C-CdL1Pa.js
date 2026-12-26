import{j as e}from"./iframe-fFQdAek9.js";import{R as f}from"./RequiredMark-PHkO7nrI.js";import{I as a}from"./Input-BcqduywI.js";import{S as x}from"./Select-kRTdKPL5.js";import{C as y}from"./Combobox-f030vvba.js";import{T as w}from"./Textarea-B8hsQrvY.js";import{F as q}from"./FormLabel-X-0rL33d.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./index-DXAUsCas.js";import"./index-C6xV686X.js";import"./Icon-BHYP5dea.js";import"./picked-row-BGnBNViw.js";import"./index-C6DXDJVL.js";import"./index-C9GjHbD7.js";import"./index-Jo7WVa-H.js";import"./index-BdQq_4o_.js";import"./index-BWLcDpMg.js";import"./index-BoslnAfP.js";import"./index-CtL8My1K.js";import"./index-NpLvJL1y.js";import"./index-BOILejEl.js";import"./index-CoYd1DFK.js";import"./index-DETlbzmx.js";import"./index-_A82PL6Q.js";import"./index-BVFDNpRT.js";import"./index-DLa8pxJP.js";import"./index-oYyKlFy7.js";import"./index-ClXy-jLa.js";import"./index-BBGOJbzT.js";import"./index-8Qx642Uc.js";import"./index-BZl1gvcm.js";import"./index-LphlI6FW.js";import"./HoverCard-BItivIMb.js";import"./index-B6TPmXM1.js";import"./index-D-QpzPqK.js";import"./Popover-CMnPsIZF.js";import"./DropdownMenu-BOQK8vRv.js";import"./index-QYesKs1P.js";import"./Checkbox-ClI1A6iK.js";const se={title:"New Components/RequiredMark",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["The red asterisk after the label of a field that must be filled in. 3 off the word, in the danger red.",'The star is for the eye only; a screen reader hears the word "required" instead.',"","**Every library field draws it by itself** when given `required` - Input, Textarea, Select, Combobox and","FormLabel. Put `<RequiredMark />` after the text of a label you draw yourself.","","`announce={false}` keeps the star and drops the hidden word, for a label whose field already tells a screen","reader it is required (`required` or `aria-required` on the control) - so the word is not heard twice.","",`**Ported from the console's RequiredMark (Pranjal, 2026-10-22)**: "In many forms we have mandatory fields but`,'we are not showing asterisk, so give that symbol beside label".'].join(`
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
}`,...(c=(p=t.parameters)==null?void 0:p.docs)==null?void 0:c.source},description:{story:"The same mark in every library field that takes `required`.",...(h=(u=t.parameters)==null?void 0:u.docs)==null?void 0:h.description}}};const me=["Default","InTheFields"];export{r as Default,t as InTheFields,me as __namedExportsOrder,se as default};
//# sourceMappingURL=RequiredMark.stories-C-CdL1Pa.js.map
