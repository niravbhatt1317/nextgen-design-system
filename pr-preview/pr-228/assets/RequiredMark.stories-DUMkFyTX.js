import{j as e}from"./iframe-Cnd_0IOi.js";import{R as f}from"./RequiredMark-B6E42eGh.js";import{I as a}from"./Input-C69sWCE0.js";import{S as x}from"./Select-CHs54Mws.js";import{C as y}from"./Combobox-CPtpIyyG.js";import{T as w}from"./Textarea-D8KJUrfu.js";import{F as q}from"./FormLabel-o1K67m8K.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./index-DXAUsCas.js";import"./Icon-8guePV53.js";import"./picked-row-BGnBNViw.js";import"./index-CbLLDLz3.js";import"./index-3ULgdHBa.js";import"./index-DhwZWv9F.js";import"./index-BdQq_4o_.js";import"./index-naRcsjL-.js";import"./index-y1s4gvyJ.js";import"./index-BvCSpqL_.js";import"./index-Du5JLMm-.js";import"./index-CP9WS4fa.js";import"./index-CoUYutZa.js";import"./index-Dd9QLbf5.js";import"./index-qZDugAYK.js";import"./index-DdLm2eoS.js";import"./index-jDP6f4VJ.js";import"./index-BCLBeelo.js";import"./index-Ca5UaROb.js";import"./index-DnI5V74R.js";import"./index-fIYQ1oIn.js";import"./index-DHFRVp6w.js";import"./index-BY4aqhGE.js";import"./HoverCard-B415Xhjs.js";import"./index-Bk66ZTck.js";import"./index-CaU3vjg3.js";import"./Popover-CAOV0e_3.js";import"./DropdownMenu-D2i3j-v9.js";import"./index-eqZdnigI.js";import"./Checkbox-BKl8y0_C.js";const le={title:"New Components/RequiredMark",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["The red asterisk after the label of a field that must be filled in. 3 off the word, in the danger red.",'The star is for the eye only; a screen reader hears the word "required" instead.',"","**Every library field draws it by itself** when given `required` - Input, Textarea, Select, Combobox and","FormLabel. Put `<RequiredMark />` after the text of a label you draw yourself.","","`announce={false}` keeps the star and drops the hidden word, for a label whose field already tells a screen","reader it is required (`required` or `aria-required` on the control) - so the word is not heard twice.","",`**Ported from the console's RequiredMark (Pranjal, 2026-10-22)**: "In many forms we have mandatory fields but`,'we are not showing asterisk, so give that symbol beside label".'].join(`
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
//# sourceMappingURL=RequiredMark.stories-DUMkFyTX.js.map
