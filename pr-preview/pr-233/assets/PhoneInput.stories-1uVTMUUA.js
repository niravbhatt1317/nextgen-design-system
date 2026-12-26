import{j as e,r as p}from"./iframe-BSEw6d7t.js";import{P as n}from"./PhoneInput-DjawQhtE.js";import"./preload-helper-Dp1pzeXC.js";import"./Input-CDKF2IIW.js";import"./index-DXAUsCas.js";import"./index-BARkj9Z8.js";import"./RequiredMark-7L8M820J.js";import"./Icon-BlvTXEaW.js";import"./Combobox-D87nBCG7.js";import"./picked-row-BGnBNViw.js";import"./index-CG8e5TcK.js";import"./index-CTGm9knU.js";import"./index-SjoTMFTc.js";import"./index-DtY629Up.js";import"./index-BTIK24pA.js";import"./index-BcVXbDRO.js";import"./index-C9Cp0Zeq.js";import"./index-DcM9mqe0.js";import"./index-k_rXxbK2.js";import"./index-B9lNGOiP.js";import"./index-BMfVr9V-.js";import"./index-DdPUjqW9.js";import"./index-BTOm41jr.js";import"./index-dfdsjMy1.js";import"./index-BC5j_hlp.js";import"./index-SsF_G0wD.js";import"./Select-CxROVS7Q.js";import"./index-CY8eofTu.js";import"./index-BdQq_4o_.js";import"./index-CkJqt1ZM.js";import"./index-BybDflpg.js";import"./index-blWYvVnA.js";import"./index-BgjkWxq_.js";import"./HoverCard-4VBZEaiA.js";import"./Popover-BI4ukLm1.js";import"./DropdownMenu-ZrV0kaXS.js";import"./index-CoaoKiKj.js";import"./Checkbox-BZ3BgUIX.js";const Me={title:"New Components/PhoneInput",component:n,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:'One field joining a searchable country-code picker (the library Combobox) and the national number (the library Input), with the Input\'s label, help, error, held state and sizes. The value is `{ country, number }` or a stored phone string ("+44 20 7946 0958"); `onChange` hands back both the parts and the joined "+<dial> <national>" string. The field hints the chosen country\'s own number format. Without `renderFlag` a country shows its two-letter code in a small tile.'}}},argTypes:{size:{control:"select",options:["sm","md","lg"]},disabled:{control:"boolean"},locked:{control:"boolean"}},args:{label:"Phone",defaultValue:{country:"IN",number:""}},decorators:[r=>e.jsx("div",{className:"mdt-w-80",children:e.jsx(r,{})})]},c={},ee=r=>{const[K,Q]=p.useState({country:"GB",number:"20 7946 0958"}),[X,Y]=p.useState("+44 20 7946 0958");return e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-300",children:[e.jsx(n,{...r,value:K,onChange:(Z,$)=>{Q(Z),Y($)}}),e.jsxs("span",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:["Stored: ",X||"(empty)"]})]})},o={render:r=>e.jsx(ee,{...r})},t={args:{defaultValue:"+1868 555 0100"}},i={args:{helperText:"Used for account recovery only"}},m={args:{defaultValue:{country:"US",number:"555"},error:"Enter a full phone number"}},s={args:{defaultValue:"+91 98765 43210",locked:!0}},l={args:{defaultValue:{country:"DE",number:"030 1234567"},disabled:!0}},a={args:{defaultValue:{country:"",number:""}}},d={render:r=>e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-400",children:[e.jsx(n,{...r,size:"sm",label:"Small"}),e.jsx(n,{...r,size:"md",label:"Medium"}),e.jsx(n,{...r,size:"lg",label:"Large"})]})};var u,h,g;c.parameters={...c.parameters,docs:{...(u=c.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(g=(h=c.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var b,y,f,x,S;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => <ControlledDemo {...args} />
}`,...(f=(y=o.parameters)==null?void 0:y.docs)==null?void 0:f.source},description:{story:"Controlled with the two parts; the joined string is what a record keeps.",...(S=(x=o.parameters)==null?void 0:x.docs)==null?void 0:S.description}}};var j,V,z,C,w;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    defaultValue: '+1868 555 0100'
  }
}`,...(z=(V=t.parameters)==null?void 0:V.docs)==null?void 0:z.source},description:{story:"A stored string in: split into the country and the national number.",...(w=(C=t.parameters)==null?void 0:C.docs)==null?void 0:w.description}}};var N,k,v;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    helperText: 'Used for account recovery only'
  }
}`,...(v=(k=i.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var E,D,I;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    defaultValue: {
      country: 'US',
      number: '555'
    },
    error: 'Enter a full phone number'
  }
}`,...(I=(D=m.parameters)==null?void 0:D.docs)==null?void 0:I.source}}};var P,T,W,L,U;s.parameters={...s.parameters,docs:{...(P=s.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    defaultValue: '+91 98765 43210',
    locked: true
  }
}`,...(W=(T=s.parameters)==null?void 0:T.docs)==null?void 0:W.source},description:{story:"Held: a directory-managed person's phone - disabled with the lock, and the country closed too.",...(U=(L=s.parameters)==null?void 0:L.docs)==null?void 0:U.description}}};var F,H,M;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    defaultValue: {
      country: 'DE',
      number: '030 1234567'
    },
    disabled: true
  }
}`,...(M=(H=l.parameters)==null?void 0:H.docs)==null?void 0:M.source}}};var O,_,A,B,G;a.parameters={...a.parameters,docs:{...(O=a.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    defaultValue: {
      country: '',
      number: ''
    }
  }
}`,...(A=(_=a.parameters)==null?void 0:_.docs)==null?void 0:A.source},description:{story:"No country chosen yet: a dash in the tile, the generic format.",...(G=(B=a.parameters)==null?void 0:B.docs)==null?void 0:G.description}}};var R,q,J;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: args => <div className="mdt-flex mdt-flex-col mdt-gap-space-400">
      <PhoneInput {...args} size="sm" label="Small" />
      <PhoneInput {...args} size="md" label="Medium" />
      <PhoneInput {...args} size="lg" label="Large" />
    </div>
}`,...(J=(q=d.parameters)==null?void 0:q.docs)==null?void 0:J.source}}};const Oe=["Default","Controlled","FromString","WithHelperText","WithError","Locked","Disabled","NoCountry","Sizes"];export{o as Controlled,c as Default,l as Disabled,t as FromString,s as Locked,a as NoCountry,d as Sizes,m as WithError,i as WithHelperText,Oe as __namedExportsOrder,Me as default};
//# sourceMappingURL=PhoneInput.stories-1uVTMUUA.js.map
