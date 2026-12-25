import{j as e}from"./iframe-pzS-wUbD.js";import{H as a}from"./Heading-CVQ0xwXk.js";import{T as _}from"./Text-0V9kLi-W.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./index-DXAUsCas.js";const B={title:"New Components/Heading",component:a,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"A title on the type scale. `level` says what it means (h1 to h6); `size` says how big it looks. Always semibold: a heading takes its rank from size, never from weight."}}}},d={args:{level:1,children:"Credential profiles"}},t={render:()=>e.jsxs("div",{className:"mdt-grid mdt-gap-space-300 mdt-text-neutral-150",children:[e.jsx(a,{level:1,children:"Level 1, the page title (20)"}),e.jsx(a,{level:2,children:"Level 2, a drawer or card title (16)"}),e.jsx(a,{level:3,children:"Level 3, a section head (14)"})]})},s={render:()=>e.jsx("div",{className:"mdt-grid mdt-gap-space-400 mdt-text-neutral-150",children:["body","body-large","heading-small","heading","display","display-large","display-xlarge"].map(l=>e.jsxs("div",{className:"mdt-grid mdt-grid-cols-[140px_1fr] mdt-items-baseline mdt-gap-space-400",children:[e.jsx(_,{size:"code",tone:"muted",children:l}),e.jsx(a,{level:2,size:l,children:"Set up discovery"})]},l))})},n={render:()=>e.jsxs("div",{className:"mdt-grid mdt-max-w-[360px] mdt-gap-space-050",children:[e.jsx(a,{level:2,tone:"primary",children:"Edit credential profile"}),e.jsx(_,{as:"p",tone:"muted",children:"Changes apply to the next run."})]})},i={render:()=>e.jsx("div",{className:"mdt-max-w-[240px] mdt-text-neutral-150",children:e.jsx(a,{level:2,truncate:!0,children:"SAN-02 backend latency 240 ms, threshold 150 ms"})})},r={render:()=>e.jsx("button",{type:"button",className:"mdt-rounded-md mdt-border mdt-border-border mdt-bg-background mdt-px-space-400 mdt-py-space-300 mdt-text-left mdt-text-neutral-150",children:e.jsx(a,{level:3,as:"span",semantic:!1,size:"heading-small",children:"A card that is one button"})})};var o,m,c;d.parameters={...d.parameters,docs:{...(o=d.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    level: 1,
    children: 'Credential profiles'
  }
}`,...(c=(m=d.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};var p,g,h,u,x;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-gap-space-300 mdt-text-neutral-150">
      <Heading level={1}>Level 1, the page title (20)</Heading>
      <Heading level={2}>Level 2, a drawer or card title (16)</Heading>
      <Heading level={3}>Level 3, a section head (14)</Heading>
    </div>
}`,...(h=(g=t.parameters)==null?void 0:g.docs)==null?void 0:h.source},description:{story:"With no size, a level takes the size its job usually has.",...(x=(u=t.parameters)==null?void 0:u.docs)==null?void 0:x.description}}};var v,y,b,f,j;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-gap-space-400 mdt-text-neutral-150">
      {(['body', 'body-large', 'heading-small', 'heading', 'display', 'display-large', 'display-xlarge'] as const).map(size => <div key={size} className="mdt-grid mdt-grid-cols-[140px_1fr] mdt-items-baseline mdt-gap-space-400">
          <Text size="code" tone="muted">
            {size}
          </Text>
          <Heading level={2} size={size}>
            Set up discovery
          </Heading>
        </div>)}
    </div>
}`,...(b=(y=s.parameters)==null?void 0:y.docs)==null?void 0:b.source},description:{story:"Size is chosen apart from level. The three display sizes take the tight letter spacing.",...(j=(f=s.parameters)==null?void 0:f.docs)==null?void 0:j.description}}};var H,z,N;n.parameters={...n.parameters,docs:{...(H=n.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-max-w-[360px] mdt-gap-space-050">
      <Heading level={2} tone="primary">
        Edit credential profile
      </Heading>
      <Text as="p" tone="muted">
        Changes apply to the next run.
      </Text>
    </div>
}`,...(N=(z=n.parameters)==null?void 0:z.docs)==null?void 0:N.source}}};var S,w,T;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => <div className="mdt-max-w-[240px] mdt-text-neutral-150">
      <Heading level={2} truncate>
        SAN-02 backend latency 240 ms, threshold 150 ms
      </Heading>
    </div>
}`,...(T=(w=i.parameters)==null?void 0:w.docs)==null?void 0:T.source}}};var k,A,L,C,E;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <button type="button" className="mdt-rounded-md mdt-border mdt-border-border mdt-bg-background mdt-px-space-400 mdt-py-space-300 mdt-text-left mdt-text-neutral-150">
      <Heading level={3} as="span" semantic={false} size="heading-small">
        A card that is one button
      </Heading>
    </button>
}`,...(L=(A=r.parameters)==null?void 0:A.docs)==null?void 0:L.source},description:{story:"`as` draws a span for a title inside an element that cannot hold a heading tag. Inside a button a\nheading is not allowed at all, so `semantic` is turned off here; elsewhere the span still announces\nas a heading.",...(E=(C=r.parameters)==null?void 0:C.docs)==null?void 0:E.description}}};const F=["Default","Levels","Sizes","WithText","Truncated","AsSpan"];export{r as AsSpan,d as Default,t as Levels,s as Sizes,i as Truncated,n as WithText,F as __namedExportsOrder,B as default};
//# sourceMappingURL=Heading.stories-fh7nVmwf.js.map
