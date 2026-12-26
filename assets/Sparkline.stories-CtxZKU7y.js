import{j as e}from"./iframe-fFQdAek9.js";import{S as t}from"./Sparkline-DXTi23zi.js";import{K as j}from"./KpiCard-D8EI-v7F.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-BqiyDl6l.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";import"./kpiOptions-C_0ZB7Ih.js";import"./likenessParts-BWwhWCB-.js";import"./index-C6xV686X.js";/* empty css                */import"./Icon-BHYP5dea.js";import"./index-DXAUsCas.js";import"./Badge-B2_JKuyD.js";const he=(s,n,b,C)=>Array.from({length:s},(xe,g)=>Number((n+b*Math.sin((g+C)/4)+b/2*Math.sin(g*C/7)).toFixed(1))),o=he(48,31,9,3),i=he(48,640,180,5),me=Array.from({length:48},(s,n)=>Number((40+n*1.1+4*Math.sin(n/3)).toFixed(1))),ue=Array.from({length:48},()=>12),a=({title:s,children:n})=>e.jsxs("section",{className:"mdt-mb-space-600",children:[e.jsx("h3",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-semibold mdt-text-foreground",children:s}),e.jsx("div",{className:"mdt-flex mdt-flex-wrap mdt-items-end mdt-gap-space-600",children:n})]}),r=({name:s,children:n})=>e.jsxs("div",{className:"mdt-flex mdt-w-40 mdt-flex-col mdt-gap-space-100",children:[e.jsx("span",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:s}),n]}),Te={title:"New Components/Chart/Sparkline",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["A small line of recent readings: a pale wash under it, an optional dashed threshold across it and an optional dot on the latest reading. No axis and no labels: it is read for its shape, beside a number that already says the level.","","One component for the console's three hand-drawn lines - the Capacity table's cell line, the Collector Health card's `ThresholdTrend` and the drawer's `Trend` against a budget - each now a `size`.","",'- **`scale="fit"`** (the default without a threshold) draws the line against its own range, so a 20-point rise is a rise and not a flat line on a 0-100 scale.','- **`scale="zero"`** (the default with one) starts at zero, so the gap between the line and the threshold is true.'].join(`
`)}}},args:{label:"CPU",unit:"%",points:o},argTypes:{size:{control:"inline-radio",options:["cell","kpi","panel"]},tone:{control:"inline-radio",options:["info","good","warn","crit"]},thresholdTone:{control:"inline-radio",options:["warn","crit"]},scale:{control:"inline-radio",options:["fit","zero"]},hover:{control:"boolean"}},render:s=>e.jsx("div",{className:s.size==="kpi"?void 0:"mdt-w-72",children:e.jsx(t,{...s})})},l={},d={render:()=>e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-600",children:[e.jsx(a,{title:"cell — a table column's width, 28 tall",children:e.jsx("div",{className:"mdt-w-40",children:e.jsx(t,{label:"CPU",unit:"%",points:o})})}),e.jsx(a,{title:"kpi — a KpiCard's chart area, 104 × 62",children:e.jsx(t,{label:"Queue",unit:"items",size:"kpi",points:i,threshold:800,dot:!0})}),e.jsx(a,{title:"panel — a drawer section's width, 56 tall",children:e.jsx("div",{className:"mdt-w-80",children:e.jsx(t,{label:"Memory",unit:"MB",size:"panel",points:i,threshold:900,thresholdTone:"crit"})})})]})},c={render:()=>e.jsx(a,{title:"tone",children:["info","good","warn","crit"].map(s=>e.jsx(r,{name:s,children:e.jsx(t,{label:`CPU, ${s}`,unit:"%",tone:s,points:o})},s))})},p={render:()=>e.jsxs(a,{title:"threshold, at every size",children:[e.jsx(r,{name:"warn, under it",children:e.jsx(t,{label:"Queue",unit:"items",points:i,threshold:900})}),e.jsx(r,{name:"crit, crossing it",children:e.jsx(t,{label:"Queue",unit:"items",tone:"crit",points:i,threshold:700,thresholdTone:"crit"})}),e.jsx(t,{label:"Queue",unit:"items",size:"kpi",tone:"warn",points:i,threshold:750,dot:!0}),e.jsx("div",{className:"mdt-w-64",children:e.jsx(t,{label:"Memory",unit:"MB",size:"panel",tone:"crit",points:me,threshold:70,thresholdTone:"crit"})})]})},h={render:()=>e.jsxs(a,{title:"scale",children:[e.jsx(r,{name:"fit — the shape",children:e.jsx(t,{label:"CPU",unit:"%",points:o,scale:"fit"})}),e.jsx(r,{name:"zero — the level",children:e.jsx(t,{label:"CPU",unit:"%",points:o,scale:"zero"})}),e.jsx(r,{name:"fit, with a threshold",children:e.jsx(t,{label:"CPU",unit:"%",points:o,scale:"fit",threshold:45})})]})},m={render:()=>e.jsxs(a,{title:"dot, and a flat series",children:[e.jsx(r,{name:"dot",children:e.jsx(t,{label:"CPU",unit:"%",points:o,dot:!0})}),e.jsx(r,{name:"flat",children:e.jsx(t,{label:"Agents",points:ue,dot:!0})})]})},u={render:s=>e.jsxs(a,{title:"hover - off by default",children:[e.jsx(r,{name:"hover: the reading and its unit",children:e.jsx(t,{...s,size:"panel",hover:!0})}),e.jsx(r,{name:"tip: your own line, which turns hover on",children:e.jsx(t,{...s,size:"panel",tip:(n,b)=>`${String(47-b)}h ago · ${String(n)}%`})}),e.jsx(r,{name:"neither: answers no pointer",children:e.jsx(t,{...s,size:"panel"})})]})},x={render:()=>e.jsxs(a,{title:"empty",children:[e.jsx(r,{name:"null",children:e.jsx(t,{label:"CPU",points:null})}),e.jsx(r,{name:"one reading, own words",children:e.jsx(t,{label:"CPU",points:[4],empty:"Not enough readings yet"})})]})},w={render:()=>e.jsxs("div",{className:"mdt-grid mdt-max-w-xl mdt-grid-cols-2 mdt-gap-space-300",children:[e.jsx(j,{label:"Queue",value:"642",hint:"Amber at 800",chart:e.jsx(t,{label:"Queue",unit:"items",size:"kpi",points:i,threshold:800,dot:!0})}),e.jsx(j,{label:"Dropped",value:"4.2%",hint:"Amber at 2%",chart:e.jsx(t,{label:"Dropped",unit:"%",size:"kpi",tone:"crit",points:me.map(s=>s/20),threshold:2,dot:!0})})]})};var f,v,S,y,U;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:"{}",...(S=(v=l.parameters)==null?void 0:v.docs)==null?void 0:S.source},description:{story:"The table cell's line: 28 tall, the width of its column, scaled to its own range.",...(U=(y=l.parameters)==null?void 0:y.docs)==null?void 0:U.description}}};var k,z,N,P,R;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      <Row title="cell — a table column's width, 28 tall">
        <div className="mdt-w-40">
          <Sparkline label="CPU" unit="%" points={CPU} />
        </div>
      </Row>
      <Row title="kpi — a KpiCard's chart area, 104 × 62">
        <Sparkline label="Queue" unit="items" size="kpi" points={QUEUE} threshold={800} dot />
      </Row>
      <Row title="panel — a drawer section's width, 56 tall">
        <div className="mdt-w-80">
          <Sparkline label="Memory" unit="MB" size="panel" points={QUEUE} threshold={900} thresholdTone="crit" />
        </div>
      </Row>
    </div>
}`,...(N=(z=d.parameters)==null?void 0:z.docs)==null?void 0:N.source},description:{story:"The three sizes, one per place the console draws a line.",...(R=(P=d.parameters)==null?void 0:P.docs)==null?void 0:R.description}}};var T,A,Q,E,M;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <Row title="tone">
      {(['info', 'good', 'warn', 'crit'] as const).map(tone => <Cell key={tone} name={tone}>
          <Sparkline label={\`CPU, \${tone}\`} unit="%" tone={tone} points={CPU} />
        </Cell>)}
    </Row>
}`,...(Q=(A=c.parameters)==null?void 0:A.docs)==null?void 0:Q.source},description:{story:"The four tones: the chart blue, and the three verdicts.",...(M=(E=c.parameters)==null?void 0:E.docs)==null?void 0:M.description}}};var I,K,D,F,$;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <Row title="threshold, at every size">
      <Cell name="warn, under it">
        <Sparkline label="Queue" unit="items" points={QUEUE} threshold={900} />
      </Cell>
      <Cell name="crit, crossing it">
        <Sparkline label="Queue" unit="items" tone="crit" points={QUEUE} threshold={700} thresholdTone="crit" />
      </Cell>
      <Sparkline label="Queue" unit="items" size="kpi" tone="warn" points={QUEUE} threshold={750} dot />
      <div className="mdt-w-64">
        <Sparkline label="Memory" unit="MB" size="panel" tone="crit" points={RISING} threshold={70} thresholdTone="crit" />
      </div>
    </Row>
}`,...(D=(K=p.parameters)==null?void 0:K.docs)==null?void 0:D.source},description:{story:"A threshold: amber for a line you are warned at, red for one you must not pass.",...($=(F=p.parameters)==null?void 0:F.docs)==null?void 0:$.description}}};var B,H,_,G,L;h.parameters={...h.parameters,docs:{...(B=h.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <Row title="scale">
      <Cell name="fit — the shape">
        <Sparkline label="CPU" unit="%" points={CPU} scale="fit" />
      </Cell>
      <Cell name="zero — the level">
        <Sparkline label="CPU" unit="%" points={CPU} scale="zero" />
      </Cell>
      <Cell name="fit, with a threshold">
        <Sparkline label="CPU" unit="%" points={CPU} scale="fit" threshold={45} />
      </Cell>
    </Row>
}`,...(_=(H=h.parameters)==null?void 0:H.docs)==null?void 0:_.source},description:{story:"The two scales on the same readings: `fit` shows the shape, `zero` shows the level.",...(L=(G=h.parameters)==null?void 0:G.docs)==null?void 0:L.description}}};var O,W,q,J,V;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <Row title="dot, and a flat series">
      <Cell name="dot">
        <Sparkline label="CPU" unit="%" points={CPU} dot />
      </Cell>
      <Cell name="flat">
        <Sparkline label="Agents" points={FLAT} dot />
      </Cell>
    </Row>
}`,...(q=(W=m.parameters)==null?void 0:W.docs)==null?void 0:q.source},description:{story:"A dot on the latest reading, and a flat line, which `fit` still draws mid-height.",...(V=(J=m.parameters)==null?void 0:J.docs)==null?void 0:V.description}}};var X,Y,Z,ee,te;u.parameters={...u.parameters,docs:{...(X=u.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: args => <Row title="hover - off by default">
      <Cell name="hover: the reading and its unit">
        <Sparkline {...args} size="panel" hover />
      </Cell>
      <Cell name="tip: your own line, which turns hover on">
        <Sparkline {...args} size="panel" tip={(v: number, i: number) => \`\${String(47 - i)}h ago · \${String(v)}%\`} />
      </Cell>
      <Cell name="neither: answers no pointer">
        <Sparkline {...args} size="panel" />
      </Cell>
    </Row>
}`,...(Z=(Y=u.parameters)==null?void 0:Y.docs)==null?void 0:Z.source},description:{story:"A hover, when the sparkline is not inside something you are about to click.",...(te=(ee=u.parameters)==null?void 0:ee.docs)==null?void 0:te.description}}};var se,re,ne,ae,oe;x.parameters={...x.parameters,docs:{...(se=x.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => <Row title="empty">
      <Cell name="null">
        <Sparkline label="CPU" points={null} />
      </Cell>
      <Cell name="one reading, own words">
        <Sparkline label="CPU" points={[4]} empty="Not enough readings yet" />
      </Cell>
    </Row>
}`,...(ne=(re=x.parameters)==null?void 0:re.docs)==null?void 0:ne.source},description:{story:"Nothing to draw: `null`, or one reading, says so instead.",...(oe=(ae=x.parameters)==null?void 0:ae.docs)==null?void 0:oe.description}}};var ie,le,de,ce,pe;w.parameters={...w.parameters,docs:{...(ie=w.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-max-w-xl mdt-grid-cols-2 mdt-gap-space-300">
      <KpiCard label="Queue" value="642" hint="Amber at 800" chart={<Sparkline label="Queue" unit="items" size="kpi" points={QUEUE} threshold={800} dot />} />
      <KpiCard label="Dropped" value="4.2%" hint="Amber at 2%" chart={<Sparkline label="Dropped" unit="%" size="kpi" tone="crit" points={RISING.map(v => v / 20)} threshold={2} dot />} />
    </div>
}`,...(de=(le=w.parameters)==null?void 0:le.docs)==null?void 0:de.source},description:{story:"In a KpiCard, as the Collector Health tab draws its four measures.",...(pe=(ce=w.parameters)==null?void 0:ce.docs)==null?void 0:pe.description}}};const Ae=["Default","Sizes","Tones","Thresholds","Scales","DotAndFlat","WithHover","Empty","InAKpiCard"];export{l as Default,m as DotAndFlat,x as Empty,w as InAKpiCard,h as Scales,d as Sizes,p as Thresholds,c as Tones,u as WithHover,Ae as __namedExportsOrder,Te as default};
//# sourceMappingURL=Sparkline.stories-CtxZKU7y.js.map
