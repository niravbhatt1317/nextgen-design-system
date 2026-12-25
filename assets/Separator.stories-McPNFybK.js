import{j as e}from"./iframe-lS_e_JLm.js";import{S as t}from"./Separator-3gm-8TNA.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DXAUsCas.js";import"./index-BARkj9Z8.js";const Xe={title:"Layout/Separator",component:t,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"A separator component for visually dividing content. Supports horizontal and vertical orientations, different styles (solid, dashed, dotted), thickness, and spacing options."}}},argTypes:{orientation:{control:"select",options:["horizontal","vertical"],description:"Orientation of the separator",table:{defaultValue:{summary:"horizontal"}}},variant:{control:"select",options:["solid","dashed","dotted"],description:"Style variant of the separator",table:{defaultValue:{summary:"solid"}}},thickness:{control:"select",options:["thin","medium","thick"],description:"Thickness of the separator",table:{defaultValue:{summary:"thin"}}},spacing:{control:"select",options:["none","sm","md","lg","xl"],description:"Spacing around the separator",table:{defaultValue:{summary:"none"}}},decorative:{control:"boolean",description:"Whether the separator is purely decorative",table:{defaultValue:{summary:"true"}}},label:{control:"text",description:'Label to display on the separator (e.g., "OR")'},labelPosition:{control:"select",options:["left","center","right"],description:"Position of the label on the separator",table:{defaultValue:{summary:"center"}}},labelClassName:{control:"text",description:"Custom className for the label element"}}},d={args:{},render:v=>e.jsxs("div",{className:"mdt-w-96",children:[e.jsx("p",{className:"mdt-text-size-body-large",children:"Content above"}),e.jsx(t,{...v}),e.jsx("p",{className:"mdt-text-size-body-large",children:"Content below"})]})},s={args:{orientation:"vertical"},render:v=>e.jsxs("div",{className:"mdt-flex mdt-h-20 mdt-items-center mdt-gap-space-400",children:[e.jsx("p",{className:"mdt-text-size-body-large",children:"Left content"}),e.jsx(t,{...v}),e.jsx("p",{className:"mdt-text-size-body-large",children:"Right content"})]})},a={render:()=>e.jsxs("div",{className:"mdt-w-96 mdt-space-y-space-800",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium",children:"Solid (default)"}),e.jsx(t,{variant:"solid"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium",children:"Dashed"}),e.jsx(t,{variant:"dashed"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium",children:"Dotted"}),e.jsx(t,{variant:"dotted"})]})]})},m={render:()=>e.jsxs("div",{className:"mdt-w-96 mdt-space-y-space-800",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium",children:"Thin (1px)"}),e.jsx(t,{thickness:"thin"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium",children:"Medium (2px)"}),e.jsx(t,{thickness:"medium"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium",children:"Thick (4px)"}),e.jsx(t,{thickness:"thick"})]})]})},r={render:()=>e.jsxs("div",{className:"mdt-w-96 mdt-space-y-space-800",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"None (no spacing)"}),e.jsx(t,{spacing:"none"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"Next item"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"Small spacing (8px)"}),e.jsx(t,{spacing:"sm"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"Next item"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"Medium spacing (16px)"}),e.jsx(t,{spacing:"md"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"Next item"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"Large spacing (24px)"}),e.jsx(t,{spacing:"lg"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"Next item"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"Extra large spacing (32px)"}),e.jsx(t,{spacing:"xl"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-font-medium",children:"Next item"})]})]})},i={render:()=>e.jsx("div",{className:"mdt-w-96",children:e.jsx(t,{label:"OR"})})},n={render:()=>e.jsxs("div",{className:"mdt-w-96 mdt-space-y-space-800",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Left aligned"}),e.jsx(t,{label:"Continue with",labelPosition:"left"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Center aligned (default)"}),e.jsx(t,{label:"OR",labelPosition:"center"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Right aligned"}),e.jsx(t,{label:"Continue with",labelPosition:"right"})]})]})},o={render:()=>e.jsxs("div",{className:"mdt-w-96 mdt-space-y-space-800",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Solid (default)"}),e.jsx(t,{label:"OR",variant:"solid"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Dashed"}),e.jsx(t,{label:"OR",variant:"dashed"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Dotted"}),e.jsx(t,{label:"OR",variant:"dotted"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Thick"}),e.jsx(t,{label:"OR",thickness:"thick"})]})]})},l={render:()=>e.jsxs("div",{className:"mdt-mx-auto mdt-w-96 mdt-rounded-lg mdt-border mdt-border-border mdt-bg-card mdt-p-space-600",children:[e.jsx("h2",{className:"mdt-mb-space-600 mdt-text-center mdt-text-size-display mdt-font-semibold",children:"Sign In"}),e.jsx("button",{className:"mdt-w-full mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-400 mdt-py-space-200 mdt-text-size-body-large hover:mdt-bg-muted",children:"Continue with Google"}),e.jsx("button",{className:"mdt-mt-space-200 mdt-w-full mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-400 mdt-py-space-200 mdt-text-size-body-large hover:mdt-bg-muted",children:"Continue with GitHub"}),e.jsx(t,{label:"OR",className:"mdt-my-space-600"}),e.jsx("input",{type:"email",placeholder:"Email",className:"mdt-w-full mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-300 mdt-py-space-200 mdt-text-size-body-large"}),e.jsx("input",{type:"password",placeholder:"Password",className:"mdt-mt-space-200 mdt-w-full mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-300 mdt-py-space-200 mdt-text-size-body-large"}),e.jsx("button",{className:"mdt-mt-space-400 mdt-w-full mdt-rounded-md mdt-bg-primary mdt-px-space-400 mdt-py-space-200 mdt-text-size-body-large mdt-text-primary-foreground hover:mdt-bg-primary/90",children:"Sign In"})]})},c={render:()=>e.jsxs("div",{className:"mdt-w-96 mdt-space-y-space-800",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Bold uppercase"}),e.jsx(t,{label:"OR",labelClassName:"mdt-font-semibold mdt-uppercase"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Primary color"}),e.jsx(t,{label:"OR",labelClassName:"mdt-text-primary mdt-font-semibold"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"Larger text"}),e.jsx(t,{label:"OR",labelClassName:"mdt-text-size-heading-small mdt-font-medium"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium",children:"With background"}),e.jsx(t,{label:"OR",labelClassName:"mdt-bg-muted mdt-px-space-400 mdt-py-space-100 mdt-rounded-full mdt-font-medium"})]})]})},p={render:()=>e.jsxs("div",{className:"mdt-space-y-space-800",children:[e.jsxs("div",{className:"mdt-flex mdt-h-32 mdt-items-center",children:[e.jsx("div",{className:"mdt-flex-1 mdt-text-center",children:e.jsx("p",{className:"mdt-text-size-body-large",children:"Left content"})}),e.jsx(t,{orientation:"vertical",label:"OR",className:"mdt-h-full"}),e.jsx("div",{className:"mdt-flex-1 mdt-text-center",children:e.jsx("p",{className:"mdt-text-size-body-large",children:"Right content"})})]}),e.jsxs("div",{className:"mdt-flex mdt-h-32 mdt-items-center",children:[e.jsx("div",{className:"mdt-flex-1 mdt-text-center",children:e.jsx("p",{className:"mdt-text-size-body-large",children:"Left content"})}),e.jsx(t,{orientation:"vertical",label:"OR",labelPosition:"left",className:"mdt-h-full"}),e.jsx("div",{className:"mdt-flex-1 mdt-text-center",children:e.jsx("p",{className:"mdt-text-size-body-large",children:"Right content"})})]})]})},x={render:()=>e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-400",children:[e.jsxs("div",{className:"mdt-flex mdt-h-12 mdt-items-center mdt-gap-space-400",children:[e.jsx("span",{className:"mdt-text-size-body-large",children:"Item 1"}),e.jsx(t,{orientation:"vertical"}),e.jsx("span",{className:"mdt-text-size-body-large",children:"Item 2"})]}),e.jsxs("div",{className:"mdt-flex mdt-h-16 mdt-items-center mdt-gap-space-400",children:[e.jsx("span",{className:"mdt-text-size-body-large",children:"Taller"}),e.jsx(t,{orientation:"vertical",thickness:"medium"}),e.jsx("span",{className:"mdt-text-size-body-large",children:"Items"})]}),e.jsxs("div",{className:"mdt-flex mdt-h-20 mdt-items-center mdt-gap-space-400",children:[e.jsx("span",{className:"mdt-text-size-body-large",children:"Even"}),e.jsx(t,{orientation:"vertical",thickness:"thick"}),e.jsx("span",{className:"mdt-text-size-body-large",children:"Taller"})]})]})},b={render:()=>e.jsxs("div",{className:"mdt-w-96 mdt-rounded-lg mdt-border mdt-border-border",children:[e.jsxs("div",{className:"mdt-p-space-400",children:[e.jsx("h4",{className:"mdt-font-medium",children:"Item 1"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-text-muted-foreground",children:"Description for item 1"})]}),e.jsx(t,{}),e.jsxs("div",{className:"mdt-p-space-400",children:[e.jsx("h4",{className:"mdt-font-medium",children:"Item 2"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-text-muted-foreground",children:"Description for item 2"})]}),e.jsx(t,{}),e.jsxs("div",{className:"mdt-p-space-400",children:[e.jsx("h4",{className:"mdt-font-medium",children:"Item 3"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-text-muted-foreground",children:"Description for item 3"})]})]})},u={render:()=>e.jsxs("nav",{className:"mdt-flex mdt-items-center mdt-gap-space-400 mdt-rounded-lg mdt-border mdt-border-border mdt-p-space-400",children:[e.jsx("button",{type:"button",className:"mdt-text-size-body-large hover:mdt-text-primary",children:"Home"}),e.jsx(t,{orientation:"vertical",className:"mdt-h-4"}),e.jsx("button",{type:"button",className:"mdt-text-size-body-large hover:mdt-text-primary",children:"About"}),e.jsx(t,{orientation:"vertical",className:"mdt-h-4"}),e.jsx("button",{type:"button",className:"mdt-text-size-body-large hover:mdt-text-primary",children:"Services"}),e.jsx(t,{orientation:"vertical",className:"mdt-h-4"}),e.jsx("button",{type:"button",className:"mdt-text-size-body-large hover:mdt-text-primary",children:"Contact"})]})},h={render:()=>e.jsxs("div",{className:"mdt-w-96",children:[e.jsxs("section",{children:[e.jsx("h2",{className:"mdt-mb-space-200 mdt-text-size-heading-small mdt-font-semibold",children:"Section 1"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-text-muted-foreground",children:"This is the first section with some content explaining the first topic."})]}),e.jsx(t,{spacing:"lg",thickness:"medium"}),e.jsxs("section",{children:[e.jsx("h2",{className:"mdt-mb-space-200 mdt-text-size-heading-small mdt-font-semibold",children:"Section 2"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-text-muted-foreground",children:"This is the second section with different content."})]}),e.jsx(t,{spacing:"lg",thickness:"medium"}),e.jsxs("section",{children:[e.jsx("h2",{className:"mdt-mb-space-200 mdt-text-size-heading-small mdt-font-semibold",children:"Section 3"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-text-muted-foreground",children:"This is the third section continuing the content."})]})]})},g={render:()=>e.jsxs("div",{className:"mdt-w-96 mdt-rounded-lg mdt-border mdt-border-border mdt-bg-card mdt-p-space-600",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"mdt-mb-space-100 mdt-text-size-heading-small mdt-font-semibold",children:"Card Title"}),e.jsx("p",{className:"mdt-text-size-body-large mdt-text-muted-foreground",children:"Card subtitle or description"})]}),e.jsx(t,{spacing:"md",variant:"dashed"}),e.jsxs("div",{children:[e.jsx("h4",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium",children:"Details"}),e.jsxs("ul",{className:"mdt-space-y-space-100 mdt-text-size-body-large mdt-text-muted-foreground",children:[e.jsx("li",{children:"• Detail item 1"}),e.jsx("li",{children:"• Detail item 2"}),e.jsx("li",{children:"• Detail item 3"})]})]}),e.jsx(t,{spacing:"md",variant:"dashed"}),e.jsxs("div",{className:"mdt-flex mdt-justify-end mdt-gap-space-200",children:[e.jsx("button",{className:"mdt-rounded-md mdt-border mdt-border-input mdt-px-space-300 mdt-py-space-150 mdt-text-size-body-large hover:mdt-bg-muted",children:"Cancel"}),e.jsx("button",{className:"mdt-rounded-md mdt-bg-primary mdt-px-space-300 mdt-py-space-150 mdt-text-size-body-large mdt-text-primary-foreground hover:mdt-bg-primary/90",children:"Submit"})]})]})};var N,y,f,j,z;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {},
  render: args => <div className="mdt-w-96">
      <p className="mdt-text-size-body-large">Content above</p>
      <Separator {...args} />
      <p className="mdt-text-size-body-large">Content below</p>
    </div>
}`,...(f=(y=d.parameters)==null?void 0:y.docs)==null?void 0:f.source},description:{story:"Default horizontal separator.",...(z=(j=d.parameters)==null?void 0:j.docs)==null?void 0:z.description}}};var S,w,k,C,R;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: args => <div className="mdt-flex mdt-h-20 mdt-items-center mdt-gap-space-400">
      <p className="mdt-text-size-body-large">Left content</p>
      <Separator {...args} />
      <p className="mdt-text-size-body-large">Right content</p>
    </div>
}`,...(k=(w=s.parameters)==null?void 0:w.docs)==null?void 0:k.source},description:{story:"Vertical separator between items.",...(R=(C=s.parameters)==null?void 0:C.docs)==null?void 0:R.description}}};var D,L,O,T,V;a.parameters={...a.parameters,docs:{...(D=a.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96 mdt-space-y-space-800">
      <div>
        <p className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium">Solid (default)</p>
        <Separator variant="solid" />
      </div>

      <div>
        <p className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium">Dashed</p>
        <Separator variant="dashed" />
      </div>

      <div>
        <p className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium">Dotted</p>
        <Separator variant="dotted" />
      </div>
    </div>
}`,...(O=(L=a.parameters)==null?void 0:L.docs)==null?void 0:O.source},description:{story:"Different style variants.",...(V=(T=a.parameters)==null?void 0:T.docs)==null?void 0:V.description}}};var I,P,E,W,G;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96 mdt-space-y-space-800">
      <div>
        <p className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium">Thin (1px)</p>
        <Separator thickness="thin" />
      </div>

      <div>
        <p className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium">Medium (2px)</p>
        <Separator thickness="medium" />
      </div>

      <div>
        <p className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium">Thick (4px)</p>
        <Separator thickness="thick" />
      </div>
    </div>
}`,...(E=(P=m.parameters)==null?void 0:P.docs)==null?void 0:E.source},description:{story:"Different thickness options.",...(G=(W=m.parameters)==null?void 0:W.docs)==null?void 0:G.description}}};var H,M,A,B,F;r.parameters={...r.parameters,docs:{...(H=r.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96 mdt-space-y-space-800">
      <div>
        <p className="mdt-text-size-body-large mdt-font-medium">None (no spacing)</p>
        <Separator spacing="none" />
        <p className="mdt-text-size-body-large mdt-font-medium">Next item</p>
      </div>

      <div>
        <p className="mdt-text-size-body-large mdt-font-medium">Small spacing (8px)</p>
        <Separator spacing="sm" />
        <p className="mdt-text-size-body-large mdt-font-medium">Next item</p>
      </div>

      <div>
        <p className="mdt-text-size-body-large mdt-font-medium">Medium spacing (16px)</p>
        <Separator spacing="md" />
        <p className="mdt-text-size-body-large mdt-font-medium">Next item</p>
      </div>

      <div>
        <p className="mdt-text-size-body-large mdt-font-medium">Large spacing (24px)</p>
        <Separator spacing="lg" />
        <p className="mdt-text-size-body-large mdt-font-medium">Next item</p>
      </div>

      <div>
        <p className="mdt-text-size-body-large mdt-font-medium">Extra large spacing (32px)</p>
        <Separator spacing="xl" />
        <p className="mdt-text-size-body-large mdt-font-medium">Next item</p>
      </div>
    </div>
}`,...(A=(M=r.parameters)==null?void 0:M.docs)==null?void 0:A.source},description:{story:"Spacing around the separator.",...(F=(B=r.parameters)==null?void 0:B.docs)==null?void 0:F.description}}};var _,q,J,K,Q;i.parameters={...i.parameters,docs:{...(_=i.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96">
      <Separator label="OR" />
    </div>
}`,...(J=(q=i.parameters)==null?void 0:q.docs)==null?void 0:J.source},description:{story:"Separator with text label (centered).",...(Q=(K=i.parameters)==null?void 0:K.docs)==null?void 0:Q.description}}};var U,X,Y,Z,$;n.parameters={...n.parameters,docs:{...(U=n.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96 mdt-space-y-space-800">
      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">Left aligned</p>
        <Separator label="Continue with" labelPosition="left" />
      </div>

      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">
          Center aligned (default)
        </p>
        <Separator label="OR" labelPosition="center" />
      </div>

      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">Right aligned</p>
        <Separator label="Continue with" labelPosition="right" />
      </div>
    </div>
}`,...(Y=(X=n.parameters)==null?void 0:X.docs)==null?void 0:Y.source},description:{story:"Separator with label in different positions.",...($=(Z=n.parameters)==null?void 0:Z.docs)==null?void 0:$.description}}};var ee,te,de,se,ae;o.parameters={...o.parameters,docs:{...(ee=o.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96 mdt-space-y-space-800">
      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">Solid (default)</p>
        <Separator label="OR" variant="solid" />
      </div>

      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">Dashed</p>
        <Separator label="OR" variant="dashed" />
      </div>

      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">Dotted</p>
        <Separator label="OR" variant="dotted" />
      </div>

      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">Thick</p>
        <Separator label="OR" thickness="thick" />
      </div>
    </div>
}`,...(de=(te=o.parameters)==null?void 0:te.docs)==null?void 0:de.source},description:{story:"Separator with label and different variants.",...(ae=(se=o.parameters)==null?void 0:se.docs)==null?void 0:ae.description}}};var me,re,ie,ne,oe;l.parameters={...l.parameters,docs:{...(me=l.parameters)==null?void 0:me.docs,source:{originalSource:`{
  render: () => <div className="mdt-mx-auto mdt-w-96 mdt-rounded-lg mdt-border mdt-border-border mdt-bg-card mdt-p-space-600">
      <h2 className="mdt-mb-space-600 mdt-text-center mdt-text-size-display mdt-font-semibold">
        Sign In
      </h2>

      <button className="mdt-w-full mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-400 mdt-py-space-200 mdt-text-size-body-large hover:mdt-bg-muted">
        Continue with Google
      </button>

      <button className="mdt-mt-space-200 mdt-w-full mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-400 mdt-py-space-200 mdt-text-size-body-large hover:mdt-bg-muted">
        Continue with GitHub
      </button>

      <Separator label="OR" className="mdt-my-space-600" />

      <input type="email" placeholder="Email" className="mdt-w-full mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-300 mdt-py-space-200 mdt-text-size-body-large" />

      <input type="password" placeholder="Password" className="mdt-mt-space-200 mdt-w-full mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-300 mdt-py-space-200 mdt-text-size-body-large" />

      <button className="mdt-mt-space-400 mdt-w-full mdt-rounded-md mdt-bg-primary mdt-px-space-400 mdt-py-space-200 mdt-text-size-body-large mdt-text-primary-foreground hover:mdt-bg-primary/90">
        Sign In
      </button>
    </div>
}`,...(ie=(re=l.parameters)==null?void 0:re.docs)==null?void 0:ie.source},description:{story:"Real-world login form example with separator label.",...(oe=(ne=l.parameters)==null?void 0:ne.docs)==null?void 0:oe.description}}};var le,ce,pe,xe,be;c.parameters={...c.parameters,docs:{...(le=c.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96 mdt-space-y-space-800">
      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">Bold uppercase</p>
        <Separator label="OR" labelClassName="mdt-font-semibold mdt-uppercase" />
      </div>

      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">Primary color</p>
        <Separator label="OR" labelClassName="mdt-text-primary mdt-font-semibold" />
      </div>

      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">Larger text</p>
        <Separator label="OR" labelClassName="mdt-text-size-heading-small mdt-font-medium" />
      </div>

      <div>
        <p className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium">With background</p>
        <Separator label="OR" labelClassName="mdt-bg-muted mdt-px-space-400 mdt-py-space-100 mdt-rounded-full mdt-font-medium" />
      </div>
    </div>
}`,...(pe=(ce=c.parameters)==null?void 0:ce.docs)==null?void 0:pe.source},description:{story:"Separator with custom label styling.",...(be=(xe=c.parameters)==null?void 0:xe.docs)==null?void 0:be.description}}};var ue,he,ge,ve,Ne;p.parameters={...p.parameters,docs:{...(ue=p.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  render: () => <div className="mdt-space-y-space-800">
      <div className="mdt-flex mdt-h-32 mdt-items-center">
        <div className="mdt-flex-1 mdt-text-center">
          <p className="mdt-text-size-body-large">Left content</p>
        </div>
        <Separator orientation="vertical" label="OR" className="mdt-h-full" />
        <div className="mdt-flex-1 mdt-text-center">
          <p className="mdt-text-size-body-large">Right content</p>
        </div>
      </div>

      <div className="mdt-flex mdt-h-32 mdt-items-center">
        <div className="mdt-flex-1 mdt-text-center">
          <p className="mdt-text-size-body-large">Left content</p>
        </div>
        <Separator orientation="vertical" label="OR" labelPosition="left" className="mdt-h-full" />
        <div className="mdt-flex-1 mdt-text-center">
          <p className="mdt-text-size-body-large">Right content</p>
        </div>
      </div>
    </div>
}`,...(ge=(he=p.parameters)==null?void 0:he.docs)==null?void 0:ge.source},description:{story:"Vertical separator with label.",...(Ne=(ve=p.parameters)==null?void 0:ve.docs)==null?void 0:Ne.description}}};var ye,fe,je,ze,Se;x.parameters={...x.parameters,docs:{...(ye=x.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-items-center mdt-gap-space-400">
      <div className="mdt-flex mdt-h-12 mdt-items-center mdt-gap-space-400">
        <span className="mdt-text-size-body-large">Item 1</span>
        <Separator orientation="vertical" />
        <span className="mdt-text-size-body-large">Item 2</span>
      </div>

      <div className="mdt-flex mdt-h-16 mdt-items-center mdt-gap-space-400">
        <span className="mdt-text-size-body-large">Taller</span>
        <Separator orientation="vertical" thickness="medium" />
        <span className="mdt-text-size-body-large">Items</span>
      </div>

      <div className="mdt-flex mdt-h-20 mdt-items-center mdt-gap-space-400">
        <span className="mdt-text-size-body-large">Even</span>
        <Separator orientation="vertical" thickness="thick" />
        <span className="mdt-text-size-body-large">Taller</span>
      </div>
    </div>
}`,...(je=(fe=x.parameters)==null?void 0:fe.docs)==null?void 0:je.source},description:{story:"Vertical separator with different heights.",...(Se=(ze=x.parameters)==null?void 0:ze.docs)==null?void 0:Se.description}}};var we,ke,Ce,Re,De;b.parameters={...b.parameters,docs:{...(we=b.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96 mdt-rounded-lg mdt-border mdt-border-border">
      <div className="mdt-p-space-400">
        <h4 className="mdt-font-medium">Item 1</h4>
        <p className="mdt-text-size-body-large mdt-text-muted-foreground">Description for item 1</p>
      </div>
      <Separator />
      <div className="mdt-p-space-400">
        <h4 className="mdt-font-medium">Item 2</h4>
        <p className="mdt-text-size-body-large mdt-text-muted-foreground">Description for item 2</p>
      </div>
      <Separator />
      <div className="mdt-p-space-400">
        <h4 className="mdt-font-medium">Item 3</h4>
        <p className="mdt-text-size-body-large mdt-text-muted-foreground">Description for item 3</p>
      </div>
    </div>
}`,...(Ce=(ke=b.parameters)==null?void 0:ke.docs)==null?void 0:Ce.source},description:{story:"List with separators.",...(De=(Re=b.parameters)==null?void 0:Re.docs)==null?void 0:De.description}}};var Le,Oe,Te,Ve,Ie;u.parameters={...u.parameters,docs:{...(Le=u.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  render: () => <nav className="mdt-flex mdt-items-center mdt-gap-space-400 mdt-rounded-lg mdt-border mdt-border-border mdt-p-space-400">
      <button type="button" className="mdt-text-size-body-large hover:mdt-text-primary">
        Home
      </button>
      <Separator orientation="vertical" className="mdt-h-4" />
      <button type="button" className="mdt-text-size-body-large hover:mdt-text-primary">
        About
      </button>
      <Separator orientation="vertical" className="mdt-h-4" />
      <button type="button" className="mdt-text-size-body-large hover:mdt-text-primary">
        Services
      </button>
      <Separator orientation="vertical" className="mdt-h-4" />
      <button type="button" className="mdt-text-size-body-large hover:mdt-text-primary">
        Contact
      </button>
    </nav>
}`,...(Te=(Oe=u.parameters)==null?void 0:Oe.docs)==null?void 0:Te.source},description:{story:"Navigation with vertical separators.",...(Ie=(Ve=u.parameters)==null?void 0:Ve.docs)==null?void 0:Ie.description}}};var Pe,Ee,We,Ge,He;h.parameters={...h.parameters,docs:{...(Pe=h.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96">
      <section>
        <h2 className="mdt-mb-space-200 mdt-text-size-heading-small mdt-font-semibold">
          Section 1
        </h2>
        <p className="mdt-text-size-body-large mdt-text-muted-foreground">
          This is the first section with some content explaining the first topic.
        </p>
      </section>

      <Separator spacing="lg" thickness="medium" />

      <section>
        <h2 className="mdt-mb-space-200 mdt-text-size-heading-small mdt-font-semibold">
          Section 2
        </h2>
        <p className="mdt-text-size-body-large mdt-text-muted-foreground">
          This is the second section with different content.
        </p>
      </section>

      <Separator spacing="lg" thickness="medium" />

      <section>
        <h2 className="mdt-mb-space-200 mdt-text-size-heading-small mdt-font-semibold">
          Section 3
        </h2>
        <p className="mdt-text-size-body-large mdt-text-muted-foreground">
          This is the third section continuing the content.
        </p>
      </section>
    </div>
}`,...(We=(Ee=h.parameters)==null?void 0:Ee.docs)==null?void 0:We.source},description:{story:"Section divider example.",...(He=(Ge=h.parameters)==null?void 0:Ge.docs)==null?void 0:He.description}}};var Me,Ae,Be,Fe,_e;g.parameters={...g.parameters,docs:{...(Me=g.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  render: () => <div className="mdt-w-96 mdt-rounded-lg mdt-border mdt-border-border mdt-bg-card mdt-p-space-600">
      <div>
        <h3 className="mdt-mb-space-100 mdt-text-size-heading-small mdt-font-semibold">
          Card Title
        </h3>
        <p className="mdt-text-size-body-large mdt-text-muted-foreground">
          Card subtitle or description
        </p>
      </div>

      <Separator spacing="md" variant="dashed" />

      <div>
        <h4 className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-medium">Details</h4>
        <ul className="mdt-space-y-space-100 mdt-text-size-body-large mdt-text-muted-foreground">
          <li>• Detail item 1</li>
          <li>• Detail item 2</li>
          <li>• Detail item 3</li>
        </ul>
      </div>

      <Separator spacing="md" variant="dashed" />

      <div className="mdt-flex mdt-justify-end mdt-gap-space-200">
        <button className="mdt-rounded-md mdt-border mdt-border-input mdt-px-space-300 mdt-py-space-150 mdt-text-size-body-large hover:mdt-bg-muted">
          Cancel
        </button>
        <button className="mdt-rounded-md mdt-bg-primary mdt-px-space-300 mdt-py-space-150 mdt-text-size-body-large mdt-text-primary-foreground hover:mdt-bg-primary/90">
          Submit
        </button>
      </div>
    </div>
}`,...(Be=(Ae=g.parameters)==null?void 0:Ae.docs)==null?void 0:Be.source},description:{story:"Card with sections.",...(_e=(Fe=g.parameters)==null?void 0:Fe.docs)==null?void 0:_e.description}}};const Ye=["Default","Vertical","Variants","Thickness","Spacing","WithLabel","LabelPositions","LabelWithVariants","LoginFormExample","CustomLabelStyling","VerticalWithLabel","VerticalVariations","ListExample","NavigationExample","SectionDivider","CardSections"];export{g as CardSections,c as CustomLabelStyling,d as Default,n as LabelPositions,o as LabelWithVariants,b as ListExample,l as LoginFormExample,u as NavigationExample,h as SectionDivider,r as Spacing,m as Thickness,a as Variants,s as Vertical,x as VerticalVariations,p as VerticalWithLabel,i as WithLabel,Ye as __namedExportsOrder,Xe as default};
//# sourceMappingURL=Separator.stories-McPNFybK.js.map
