import{j as e}from"./iframe-pzS-wUbD.js";import{H as r}from"./Histogram-BgucrHxH.js";import{C as N,a as F,b as K}from"./Card-ulWmoDuQ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-CFFi-G6c.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";import"./likenessParts-U5pYHLj1.js";import"./histogramBins-OHNSSTtg.js";/* empty css              */import"./index-DXAUsCas.js";import"./index-C6xV686X.js";import"./Text-0V9kLi-W.js";import"./Icon-Dq_QfnuK.js";const{expect:W,userEvent:Y,within:q}=__STORYBOOK_MODULE_TEST__,l=(a,t)=>a.flatMap((T,U)=>Array.from({length:T},()=>(U+.5)*t)),D=l([43,406,392,390,405,429,45,0,0,4,1,0,1,1,1,4,0,0,2,3,2,1,0,1,1,2],.5),L=l([0,0,187,502,475,500,446,0,1,1,1,2,3,1,1,1,6,1,4,2],35),d=({title:a,children:t})=>e.jsxs(N,{className:"mdt-flex mdt-w-[436px] mdt-flex-col mdt-rounded-xl",children:[e.jsx(F,{plain:!0,heading:a}),e.jsx(K,{className:"mdt-flex mdt-flex-1 mdt-flex-col",children:t})]}),ie={title:"New Components/Chart/Histogram",component:r,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["How a group spreads for one reading against its budget: bar height is how many, across is the reading, every bar past the budget's dashed line red. Each bar is a **tenth of the budget** wide, so the budget sits on a bar edge and no bar mixes members under and over it; the scale ends on a bar edge at least a quarter past the budget. A red bar keeps 4px, any other 3px, and a bar with no members draws nothing.","","Prop for prop the chart it replaces (`Histogram Old`, under Deprecated), with the **plot** drawn by ECharts. The axis words under it stay DOM, as they are in the original - they are siblings of the plot, not part of it.","",'One behaviour deliberately changed: **an empty bar can be asked about.** The hover, the click and the keyboard belong to the whole bin rather than to its bar, so "nothing is over budget" is an answer you can get at. The hand-rolled chart disables exactly that bar, because a bar of height 0 has nothing to aim at.',"",'With `onPick` a bar hands back which readings fall in it and its range ("0.5–1 %") - from a click or from Enter, both.',"",'**Ported from the console (Pranjal, 2026-10-22, "Now use this third chart")**: Agent Fleet Health\'s Host cost (afm/screens/health/charts.tsx `Histogram`). Dark comes from the theme toggle.'].join(`
`)}}}},o={render:()=>e.jsx(d,{title:"Host cost",children:e.jsx(r,{vals:D,budget:5,unit:"%"})})},s={render:()=>e.jsx(d,{title:"Host cost",children:e.jsx(r,{vals:L,budget:350,unit:"MB"})})},n={render:()=>e.jsx(d,{title:"Host cost",children:e.jsx(r,{vals:l([5,20,60,90,70,40,15,4,2,1],.5),budget:5,unit:"%"})})},i={render:()=>e.jsx(d,{title:"Collector cost",children:e.jsx(r,{vals:l([2,4,3,1,0,0,0,0,0,0,1],.5),budget:5,unit:"%",noun:{one:"collector",many:"collectors"}})})},c={render:()=>e.jsx(d,{title:"Host cost",children:e.jsx(r,{vals:D,budget:5,unit:"%",onPick:()=>{}})}),play:async({canvasElement:a})=>{const t=q(a).getByRole("application");t.focus(),await W(t).toHaveFocus(),await Y.keyboard("{ArrowRight}{ArrowRight}")}};var m,h,p,u,g;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <InCard title="Host cost">
      <Histogram vals={CPU} budget={5} unit="%" />
    </InCard>
}`,...(p=(h=o.parameters)==null?void 0:h.docs)==null?void 0:p.source},description:{story:"Host cost, CPU against a 5% budget.",...(g=(u=o.parameters)==null?void 0:u.docs)==null?void 0:g.description}}};var b,y,f,x,w;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <InCard title="Host cost">
      <Histogram vals={MEMORY} budget={350} unit="MB" />
    </InCard>
}`,...(f=(y=s.parameters)==null?void 0:y.docs)==null?void 0:f.source},description:{story:"Memory against 350MB: the same chart on a bigger unit.",...(w=(x=s.parameters)==null?void 0:x.docs)==null?void 0:w.description}}};var C,H,v,j,E;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <InCard title="Host cost">
      <Histogram vals={fromBins([5, 20, 60, 90, 70, 40, 15, 4, 2, 1], 0.5)} budget={5} unit="%" />
    </InCard>
}`,...(v=(H=n.parameters)==null?void 0:H.docs)==null?void 0:v.source},description:{story:"Everything inside the budget: the scale still reaches a quarter past it, so the rule shows.",...(E=(j=n.parameters)==null?void 0:j.docs)==null?void 0:E.description}}};var k,M,A,I,B;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <InCard title="Collector cost">
      <Histogram vals={fromBins([2, 4, 3, 1, 0, 0, 0, 0, 0, 0, 1], 0.5)} budget={5} unit="%" noun={{
      one: 'collector',
      many: 'collectors'
    }} />
    </InCard>
}`,...(A=(M=i.parameters)==null?void 0:M.docs)==null?void 0:A.source},description:{story:'A different member: the hovers read "collector" rather than "host".',...(B=(I=i.parameters)==null?void 0:I.docs)==null?void 0:B.description}}};var O,P,R,_,S;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <InCard title="Host cost">
      <Histogram vals={CPU} budget={5} unit="%" onPick={() => undefined} />
    </InCard>,
  play: async ({
    canvasElement
  }) => {
    const chart = within(canvasElement).getByRole('application');
    chart.focus();
    await expect(chart).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
  }
}`,...(R=(P=c.parameters)==null?void 0:P.docs)==null?void 0:R.source},description:{story:"Arrow keys walk the bars, empty ones included; Enter opens the one it is on.",...(S=(_=c.parameters)==null?void 0:_.docs)==null?void 0:S.description}}};const ce=["Default","Memory","AllWithin","Collectors","Keyboard"];export{n as AllWithin,i as Collectors,o as Default,c as Keyboard,s as Memory,ce as __namedExportsOrder,ie as default};
//# sourceMappingURL=Histogram.stories-CyddObtL.js.map
