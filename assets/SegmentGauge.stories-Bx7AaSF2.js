import{j as e}from"./iframe-fFQdAek9.js";import{S as t}from"./SegmentGauge-DPKr9NDm.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-BqiyDl6l.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";import"./kpiOptions-C_0ZB7Ih.js";import"./likenessParts-BWwhWCB-.js";/* empty css              */const u=({title:r,children:o})=>e.jsxs("section",{className:"mdt-mb-space-600",children:[e.jsx("h3",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-semibold mdt-text-foreground",children:r}),e.jsx("div",{className:"mdt-flex mdt-flex-wrap mdt-items-start mdt-gap-space-800",children:o})]}),a=(r,o,O)=>[{value:r,label:"In use now",tone:"quiet"},{value:o,label:"Its work",tone:O,stand:!0}],g=[{value:230,label:"Log slice"},{value:102,label:"Flare"}],ee={title:"New Components/Chart/Segment gauge",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["A half ring of stacked parts: what each one takes of a whole, end to end from the left. A limit draws a round-ended tick across the ring, so whether the parts reach it is the first thing read; the ring past it stays the plain grey track.","","One component for the console's two hand-drawn segmented rings - the collector room check's `SpaceGauge` and both fleet drawers' troubleshooting `BudgetRing` - each now a `size`.","","A part with a `tone` wears it; parts without one take the shades of one blue in order, darkest first. `stand` draws one part wider than the ring, for the gauge that is about that part."].join(`
`)}}},args:{label:"Space in Zone A for its work",parts:a(52,14,"good"),limit:85,figure:"Fits",figureTone:"good",ends:["Empty","Full"]},argTypes:{size:{control:"inline-radio",options:["kpi","panel"]},hover:{control:"boolean"}}},s={},i={render:()=>e.jsxs(u,{title:"kpi — room for its work: fits, just fits, no room",children:[e.jsx(t,{label:"Space in Zone A",parts:a(52,14,"good"),limit:85,figure:"Fits",figureTone:"good",ends:["Empty","Full"],legend:!0}),e.jsx(t,{label:"Space in Zone B",parts:a(66,15,"warn"),limit:85,figure:"Just fits",figureTone:"warn",ends:["Empty","Full"],legend:!0}),e.jsx(t,{label:"Space in Zone C",parts:a(78,19,"crit"),limit:85,figure:"No room",figureTone:"crit",ends:["Empty","Full"],legend:!0})]})},n={render:()=>e.jsxs(u,{title:"panel — a budget split by who spent it",children:[e.jsx(t,{size:"panel",label:"Troubleshooting budget",max:2048,parts:g,figure:"332",caption:"of 2,048 MB",legend:!0}),e.jsx(t,{size:"panel",label:"Troubleshooting budget",max:2048,parts:[...g,{value:610,label:"Packet capture"}],figure:"942",caption:"of 2,048 MB",legend:!0}),e.jsx(t,{size:"panel",label:"Troubleshooting budget",max:2048,parts:[{value:1420,label:"Log slice"},{value:780,label:"Flare"}],figure:"2,200",caption:"of 2,048 MB",captionTone:"warn",legend:!0})]})},l={render:()=>e.jsxs(u,{title:"hover - off by default, on here",children:[e.jsx(t,{label:"Space in Zone A for its work",parts:a(52,14,"good"),limit:85,figure:"Fits",figureTone:"good",ends:["Empty","Full"],hover:!0}),e.jsx(t,{size:"panel",label:"Troubleshooting budget",max:2048,parts:[...g,{value:610,label:"Packet capture"}],figure:"942",caption:"of 2,048 MB",hover:!0})]})},p={render:()=>e.jsxs(u,{title:"untoned parts, and every tone",children:[e.jsx(t,{size:"panel",label:"Five untoned parts",parts:[20,16,12,10,8].map((r,o)=>({value:r,label:`Part ${String(o+1)}`})),figure:"66",caption:"of 100",legend:!0}),e.jsx(t,{size:"panel",label:"Every tone",parts:["good","warn","crit","info","quiet"].map(r=>({value:14,label:r,tone:r})),figure:"70",caption:"of 100",legend:!0})]})},d={render:()=>e.jsxs(u,{title:"edges",children:[e.jsx(t,{label:"Nothing spent",parts:[],limit:85,figure:"0%",ends:["Empty","Full"]}),e.jsx(t,{label:"A tiny part",parts:a(40,.4,"good"),limit:85,figure:"Fits",figureTone:"good",ends:["Empty","Full"]}),e.jsx(t,{label:"Past the whole",parts:a(80,40,"crit"),limit:85,figure:"No room",figureTone:"crit",ends:["Empty","Full"]}),e.jsx(t,{size:"panel",label:"No limit, one part",parts:[{value:64,label:"Used"}],figure:"64",caption:"of 100 GB"})]})};var c,m,f,h,b;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(f=(m=s.parameters)==null?void 0:m.docs)==null?void 0:f.source},description:{story:"The room check: what the zone carries now, its work on top, the 85% line.",...(b=(h=s.parameters)==null?void 0:h.docs)==null?void 0:b.description}}};var w,y,v,S,x;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => <Row title="kpi — room for its work: fits, just fits, no room">
      <SegmentGauge label="Space in Zone A" parts={space(52, 14, 'good')} limit={85} figure="Fits" figureTone="good" ends={['Empty', 'Full']} legend />
      <SegmentGauge label="Space in Zone B" parts={space(66, 15, 'warn')} limit={85} figure="Just fits" figureTone="warn" ends={['Empty', 'Full']} legend />
      <SegmentGauge label="Space in Zone C" parts={space(78, 19, 'crit')} limit={85} figure="No room" figureTone="crit" ends={['Empty', 'Full']} legend />
    </Row>
}`,...(v=(y=i.parameters)==null?void 0:y.docs)==null?void 0:v.source},description:{story:"The room check's three answers, with the key under each.",...(x=(S=i.parameters)==null?void 0:S.docs)==null?void 0:x.description}}};var T,j,F,k,E;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <Row title="panel — a budget split by who spent it">
      <SegmentGauge size="panel" label="Troubleshooting budget" max={2048} parts={BUDGET} figure="332" caption="of 2,048 MB" legend />
      <SegmentGauge size="panel" label="Troubleshooting budget" max={2048} parts={[...BUDGET, {
      value: 610,
      label: 'Packet capture'
    }]} figure="942" caption="of 2,048 MB" legend />
      <SegmentGauge size="panel" label="Troubleshooting budget" max={2048} parts={[{
      value: 1420,
      label: 'Log slice'
    }, {
      value: 780,
      label: 'Flare'
    }]} figure="2,200" caption="of 2,048 MB" captionTone="warn" legend />
    </Row>
}`,...(F=(j=n.parameters)==null?void 0:j.docs)==null?void 0:F.source},description:{story:"The troubleshooting budget: what each tool has spent of the month's allowance.",...(E=(k=n.parameters)==null?void 0:k.docs)==null?void 0:E.description}}};var G,B,z,R,A;l.parameters={...l.parameters,docs:{...(G=l.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <Row title="hover - off by default, on here">
      <SegmentGauge label="Space in Zone A for its work" parts={space(52, 14, 'good')} limit={85} figure="Fits" figureTone="good" ends={['Empty', 'Full']} hover />
      <SegmentGauge size="panel" label="Troubleshooting budget" max={2048} parts={[...BUDGET, {
      value: 610,
      label: 'Packet capture'
    }]} figure="942" caption="of 2,048 MB" hover />
    </Row>
}`,...(z=(B=l.parameters)==null?void 0:B.docs)==null?void 0:z.source},description:{story:"Hover a part for its name, its value and its share. Off by default; `hover` turns it on.",...(A=(R=l.parameters)==null?void 0:R.docs)==null?void 0:A.description}}};var N,Z,M,P,U;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <Row title="untoned parts, and every tone">
      <SegmentGauge size="panel" label="Five untoned parts" parts={[20, 16, 12, 10, 8].map((value, i) => ({
      value,
      label: \`Part \${String(i + 1)}\`
    }))} figure="66" caption="of 100" legend />
      <SegmentGauge size="panel" label="Every tone" parts={(['good', 'warn', 'crit', 'info', 'quiet'] as const).map(tone => ({
      value: 14,
      label: tone,
      tone
    }))} figure="70" caption="of 100" legend />
    </Row>
}`,...(M=(Z=p.parameters)==null?void 0:Z.docs)==null?void 0:M.source},description:{story:"Untoned parts take the shades of one blue in order; toned parts keep their verdict.",...(U=(P=p.parameters)==null?void 0:P.docs)==null?void 0:U.description}}};var D,C,q,H,L;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <Row title="edges">
      <SegmentGauge label="Nothing spent" parts={[]} limit={85} figure="0%" ends={['Empty', 'Full']} />
      <SegmentGauge label="A tiny part" parts={space(40, 0.4, 'good')} limit={85} figure="Fits" figureTone="good" ends={['Empty', 'Full']} />
      <SegmentGauge label="Past the whole" parts={space(80, 40, 'crit')} limit={85} figure="No room" figureTone="crit" ends={['Empty', 'Full']} />
      <SegmentGauge size="panel" label="No limit, one part" parts={[{
      value: 64,
      label: 'Used'
    }]} figure="64" caption="of 100 GB" />
    </Row>
}`,...(q=(C=d.parameters)==null?void 0:C.docs)==null?void 0:q.source},description:{story:"The edges: nothing yet, a tiny part (still a sliver you can see), and past the whole.",...(L=(H=d.parameters)==null?void 0:H.docs)==null?void 0:L.description}}};const te=["Default","SpaceAnswers","Budget","WithHover","Shades","Edges"];export{n as Budget,s as Default,d as Edges,p as Shades,i as SpaceAnswers,l as WithHover,te as __namedExportsOrder,ee as default};
//# sourceMappingURL=SegmentGauge.stories-Bx7AaSF2.js.map
