import{j as e}from"./iframe-71d0sGEM.js";import{k as c,c as H}from"./Sheet-tZCswcQL.js";import{S as d}from"./strip-C8R8tk70.js";import{B as t}from"./Button-CPIj7whT.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C07eXszx.js";import"./index-9wQ0GFiU.js";import"./index-Cvyw-wwg.js";import"./index-wvlzeMDA.js";import"./index-DlT4y02x.js";import"./index-iIW9Nvdf.js";import"./index-Bb1_JS66.js";import"./index-Bv-MnlWC.js";import"./index-DRUox4px.js";import"./index-DeaR3VxV.js";import"./index-BVBy-yoQ.js";import"./index-BguivhSQ.js";import"./index-DXAUsCas.js";import"./index-BARkj9Z8.js";import"./index-C6xV686X.js";import"./Breadcrumb-DDrsyRtW.js";import"./Icon-DhpYgJfk.js";import"./icon-at-drawn-size-BuymzKUg.js";const le={title:"New Components/Side Drawer/Footer",tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["The footer (`SheetFooter`) appears only when the drawer is a task - a form, a stepper, a decision, a review.","The escape or a status line stays on the left (`start`), so the verbs on the right are always the ones that","change something. A verb never appears in both the header section and the footer. Records have no footer.","Each kind is shown below as the footer alone: 16 above and below the verbs, a hairline above. «All kinds»","beside this page stacks the four in one canvas.","","- **Form** - Cancel left; Save right, disabled until a field changes.","- **Stepper** - Cancel left; Back and Next (or Finish) right.","- **Decision** - the destructive verb waits for the typed word.","- **Review** - a status line on the left, two verbs on the right. The line is a status word, text only:","  12/500 in neutral-90, the ink Cancel wears in the same slot - never a pill, never the muted grey."].join(`
`)}}}},p=({name:r})=>e.jsx(H,{className:"mdt-sr-only",children:r}),I=()=>e.jsxs(e.Fragment,{children:[e.jsx(p,{name:"Form"}),e.jsx(c,{start:e.jsx(t,{variant:"ghost",children:"Cancel"}),children:e.jsx(t,{children:"Save changes"})})]}),_=()=>e.jsxs(e.Fragment,{children:[e.jsx(p,{name:"Stepper"}),e.jsxs(c,{start:e.jsx(t,{variant:"ghost",children:"Cancel"}),children:[e.jsx(t,{variant:"outline",children:"Back"}),e.jsx(t,{children:"Next"})]})]}),O=()=>e.jsxs(e.Fragment,{children:[e.jsx(p,{name:"Decision"}),e.jsx(c,{start:e.jsx(t,{variant:"ghost",children:"Cancel"}),children:e.jsx(t,{variant:"destructive",children:"Delete record"})})]}),q=()=>e.jsxs(e.Fragment,{children:[e.jsx(p,{name:"Review"}),e.jsxs(c,{start:e.jsx("span",{"data-slot":"footer-status",className:"mdt-text-size-body-small mdt-font-medium mdt-leading-400 mdt-text-neutral-90",children:"Awaiting approval · you are 1 of 2"}),children:[e.jsx(t,{variant:"outline",children:"Reject"}),e.jsx(t,{children:"Approve"})]})]}),s={tags:["!dev"],render:()=>e.jsx(d,{part:"sheet-footer",children:e.jsx(I,{})})},o={tags:["!dev"],render:()=>e.jsx(d,{part:"sheet-footer",children:e.jsx(_,{})})},a={tags:["!dev"],render:()=>e.jsx(d,{part:"sheet-footer",children:e.jsx(O,{})})},i={tags:["!dev"],render:()=>e.jsx(d,{part:"sheet-footer",children:e.jsx(q,{})})},J=[{name:"Form",Kind:I},{name:"Stepper",Kind:_},{name:"Decision",Kind:O},{name:"Review",Kind:q}],n={name:"All kinds",tags:["!autodocs"],render:()=>e.jsx("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-600",children:J.map(({name:r,Kind:G})=>e.jsxs("section",{"data-kind":r,children:[e.jsx("p",{className:"mdt-mb-space-200 mdt-text-size-body mdt-leading-500 mdt-text-neutral-90",children:r}),e.jsx(d,{part:"sheet-footer",children:e.jsx(G,{})})]},r))})};var m,l,h,x,v;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  tags: ['!dev'],
  render: () => <Strip part="sheet-footer">
      <FormFooter />
    </Strip>
}`,...(h=(l=s.parameters)==null?void 0:l.docs)==null?void 0:h.source},description:{story:"Cancel left, Save right - disabled until a field changes.",...(v=(x=s.parameters)==null?void 0:x.docs)==null?void 0:v.description}}};var g,u,f,j,S;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['!dev'],
  render: () => <Strip part="sheet-footer">
      <StepperFooter />
    </Strip>
}`,...(f=(u=o.parameters)==null?void 0:u.docs)==null?void 0:f.source},description:{story:"Cancel left; Back and Next (or Finish) right.",...(S=(j=o.parameters)==null?void 0:j.docs)==null?void 0:S.description}}};var w,F,b,y,k;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['!dev'],
  render: () => <Strip part="sheet-footer">
      <DecisionFooter />
    </Strip>
}`,...(b=(F=a.parameters)==null?void 0:F.docs)==null?void 0:b.source},description:{story:"The destructive verb waits for the typed word.",...(k=(y=a.parameters)==null?void 0:y.docs)==null?void 0:k.description}}};var N,D,K,R,A;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  tags: ['!dev'],
  render: () => <Strip part="sheet-footer">
      <ReviewFooter />
    </Strip>
}`,...(K=(D=i.parameters)==null?void 0:D.docs)==null?void 0:K.source},description:{story:"A status line on the left, two verbs on the right.",...(A=(R=i.parameters)==null?void 0:R.docs)==null?void 0:A.description}}};var C,T,B,z,E;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'All kinds',
  tags: ['!autodocs'],
  render: () => <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      {KINDS.map(({
      name,
      Kind
    }) => <section key={name} data-kind={name}>
          <p className="mdt-mb-space-200 mdt-text-size-body mdt-leading-500 mdt-text-neutral-90">
            {name}
          </p>
          <Strip part="sheet-footer">
            <Kind />
          </Strip>
        </section>)}
    </div>
}`,...(B=(T=n.parameters)==null?void 0:T.docs)==null?void 0:B.source},description:{story:"The four footers stacked, each the footer alone at 560.",...(E=(z=n.parameters)==null?void 0:z.docs)==null?void 0:E.description}}};const he=["Form","Stepper","Decision","Review","AllKinds"];export{n as AllKinds,a as Decision,s as Form,i as Review,o as Stepper,he as __namedExportsOrder,le as default};
//# sourceMappingURL=SideDrawerFooter.stories-HO3v3ajC.js.map
