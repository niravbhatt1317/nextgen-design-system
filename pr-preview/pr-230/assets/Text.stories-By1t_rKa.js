import{j as e}from"./iframe-Dtp4uhQr.js";import{T as t}from"./Text-C-_IfzTt.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DXAUsCas.js";import"./index-BARkj9Z8.js";const Y={title:"New Components/Text",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Running text on the type scale. One prop picks the size and its line height; weight and ink are inherited unless asked for. For an uppercase micro-heading use `Label`, for a key `Kbd`, for a block of code `CodeWell`."}}}},s="Discovery runs on the collectors you assign to this profile.",m={args:{children:s}},a={render:()=>e.jsx("div",{className:"mdt-grid mdt-gap-space-300",children:["caption","body-small","body","body-large","heading-small","code"].map(r=>e.jsxs("div",{className:"mdt-grid mdt-grid-cols-[140px_1fr] mdt-items-baseline mdt-gap-space-400",children:[e.jsx(t,{size:"code",tone:"muted",children:r}),e.jsx(t,{size:r,tone:"primary",children:s})]},r))})},d={render:()=>e.jsxs("div",{className:"mdt-grid mdt-gap-space-200",children:[e.jsx(t,{weight:"regular",children:"Regular, for reading text and plain rows"}),e.jsx(t,{weight:"medium",children:"Medium, for labels, buttons and names"}),e.jsx(t,{weight:"semibold",children:"Semibold, for the active tab and an avatar letter"}),e.jsxs(t,{children:["Type"," ",e.jsx(t,{as:"strong",size:"inherit",weight:"bold",tone:"primary",children:"delete"})," ","to confirm"]})]})},i={render:()=>e.jsxs("div",{className:"mdt-grid mdt-gap-space-200",children:[["primary","secondary","muted","faint","foreground"].map(r=>e.jsxs(t,{tone:r,children:[r,": ",s]},r)),e.jsx("div",{className:"mdt-text-red-70",children:e.jsx(t,{children:"inherit: this line takes the red of the box it sits in."})})]})},n={render:()=>e.jsxs("div",{className:"mdt-grid mdt-max-w-[320px] mdt-gap-space-400",children:[e.jsxs(t,{as:"p",size:"body-small",tone:"secondary",children:["12 on its own 16 line. ",s," ",s]}),e.jsxs(t,{as:"p",size:"body-small",leading:"450",tone:"secondary",children:["12 on the 18 line, as a table cell sets it. ",s," ",s]})]})},c={render:()=>e.jsxs("div",{className:"mdt-grid mdt-max-w-[260px] mdt-gap-space-400",children:[e.jsxs(t,{truncate:!0,tone:"primary",children:[s," ",s]}),e.jsxs(t,{as:"p",truncate:2,tone:"primary",children:[s," ",s]}),e.jsxs(t,{as:"p",truncate:3,tone:"primary",children:[s," ",s," ",s]})]})},o={render:()=>e.jsx("div",{className:"mdt-grid mdt-w-[120px] mdt-justify-items-end mdt-gap-space-100",children:["1,204","118","21,911"].map(r=>e.jsx(t,{tabular:!0,tone:"primary",children:r},r))})},p={render:()=>e.jsxs("div",{className:"mdt-grid mdt-w-[240px] mdt-gap-space-100",children:[e.jsx(t,{as:"label",htmlFor:"text-story-code",size:"body-small",weight:"medium",tone:"secondary",children:"One-time code"}),e.jsx("input",{id:"text-story-code",className:"mdt-h-8 mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-200"})]})};var l,x,g;m.parameters={...m.parameters,docs:{...(l=m.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    children: SAMPLE
  }
}`,...(g=(x=m.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var h,u,y,b,T;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-gap-space-300">
      {(['caption', 'body-small', 'body', 'body-large', 'heading-small', 'code'] as const).map(size => <div key={size} className="mdt-grid mdt-grid-cols-[140px_1fr] mdt-items-baseline mdt-gap-space-400">
            <Text size="code" tone="muted">
              {size}
            </Text>
            <Text size={size} tone="primary">
              {SAMPLE}
            </Text>
          </div>)}
    </div>
}`,...(y=(u=a.parameters)==null?void 0:u.docs)==null?void 0:y.source},description:{story:"Each size brings its own line height.",...(T=(b=a.parameters)==null?void 0:b.docs)==null?void 0:T.description}}};var f,v,j,w,S;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-gap-space-200">
      <Text weight="regular">Regular, for reading text and plain rows</Text>
      <Text weight="medium">Medium, for labels, buttons and names</Text>
      <Text weight="semibold">Semibold, for the active tab and an avatar letter</Text>
      <Text>
        Type{' '}
        <Text as="strong" size="inherit" weight="bold" tone="primary">
          delete
        </Text>{' '}
        to confirm
      </Text>
    </div>
}`,...(j=(v=d.parameters)==null?void 0:v.docs)==null?void 0:j.source},description:{story:"Bold has one job: a word made strong inside a sentence.",...(S=(w=d.parameters)==null?void 0:w.docs)==null?void 0:S.description}}};var N,L,z,E,A;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-gap-space-200">
      {(['primary', 'secondary', 'muted', 'faint', 'foreground'] as const).map(tone => <Text key={tone} tone={tone}>
          {tone}: {SAMPLE}
        </Text>)}
      <div className="mdt-text-red-70">
        <Text>inherit: this line takes the red of the box it sits in.</Text>
      </div>
    </div>
}`,...(z=(L=i.parameters)==null?void 0:L.docs)==null?void 0:z.source},description:{story:"The inks. `inherit`, the default, writes no colour and follows the parent.",...(A=(E=i.parameters)==null?void 0:E.docs)==null?void 0:A.description}}};var M,P,k,F,O;n.parameters={...n.parameters,docs:{...(M=n.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-max-w-[320px] mdt-gap-space-400">
      <Text as="p" size="body-small" tone="secondary">
        12 on its own 16 line. {SAMPLE} {SAMPLE}
      </Text>
      <Text as="p" size="body-small" leading="450" tone="secondary">
        12 on the 18 line, as a table cell sets it. {SAMPLE} {SAMPLE}
      </Text>
    </div>
}`,...(k=(P=n.parameters)==null?void 0:P.docs)==null?void 0:k.source},description:{story:"`leading` departs from the size's own line height; `inherit` hands it back to the parent.",...(O=(F=n.parameters)==null?void 0:F.docs)==null?void 0:O.description}}};var R,_,D;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-max-w-[260px] mdt-gap-space-400">
      <Text truncate tone="primary">
        {SAMPLE} {SAMPLE}
      </Text>
      <Text as="p" truncate={2} tone="primary">
        {SAMPLE} {SAMPLE}
      </Text>
      <Text as="p" truncate={3} tone="primary">
        {SAMPLE} {SAMPLE} {SAMPLE}
      </Text>
    </div>
}`,...(D=(_=c.parameters)==null?void 0:_.docs)==null?void 0:D.source}}};var W,C,B,K,q;o.parameters={...o.parameters,docs:{...(W=o.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-w-[120px] mdt-justify-items-end mdt-gap-space-100">
      {['1,204', '118', '21,911'].map(n => <Text key={n} tabular tone="primary">
          {n}
        </Text>)}
    </div>
}`,...(B=(C=o.parameters)==null?void 0:C.docs)==null?void 0:B.source},description:{story:"Fixed-width figures line up in a column.",...(q=(K=o.parameters)==null?void 0:K.docs)==null?void 0:q.description}}};var G,H,I;p.parameters={...p.parameters,docs:{...(G=p.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-w-[240px] mdt-gap-space-100">
      <Text as="label" htmlFor="text-story-code" size="body-small" weight="medium" tone="secondary">
        One-time code
      </Text>
      <input id="text-story-code" className="mdt-h-8 mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-200" />
    </div>
}`,...(I=(H=p.parameters)==null?void 0:H.docs)==null?void 0:I.source}}};const Z=["Default","Sizes","Weights","Tones","Leading","Truncate","Tabular","AsLabel"];export{p as AsLabel,m as Default,n as Leading,a as Sizes,o as Tabular,i as Tones,c as Truncate,d as Weights,Z as __namedExportsOrder,Y as default};
//# sourceMappingURL=Text.stories-By1t_rKa.js.map
