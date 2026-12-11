import{j as r}from"./iframe-C9CjytR2.js";import{S as N}from"./StackedBars-Cx1r_GoH.js";import{I as W}from"./InfoTip-DWc2Gb7t.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./ChartTip-D0M1Wksp.js";import"./Tooltip-B5I68KOd.js";import"./index-wp_tAB6a.js";import"./index-NtonKOl4.js";import"./index-C-zWwK96.js";import"./index-DOrXohmE.js";import"./index-COghccIH.js";import"./index-k-V3A_3g.js";import"./index-DDwLI0KR.js";import"./index-D6Id1tub.js";import"./index-ByQpIsvU.js";import"./index-CX-CwUG5.js";import"./index-BGXHTf2h.js";import"./index-CTo30BVc.js";import"./index-Ch5CPepd.js";import"./index-OqMQj4Le.js";import"./chartFormat-BOSPnXVm.js";import"./Card-DtV6Rjib.js";import"./index-ChEho857.js";import"./Icon-FcA0vkEx.js";const{expect:D,userEvent:G,within:d}=__STORYBOOK_MODULE_TEST__,U=[{key:"crashing",label:"Crashing",tone:"crit"},{key:"degraded",label:"Degraded",tone:"warn"},{key:"silent",label:"Silent",tone:"quiet"},{key:"healthy",label:"Healthy",tone:"good"}],a=(e,t,s,m,p)=>({id:e,name:e,total:t+s+m+p,values:{crashing:t,degraded:s,silent:m,healthy:p}}),K=[a("Metrics",40,63,32,1979),a("Logs",30,61,32,1992),a("Patch",19,24,20,1103),a("Inventory",16,30,20,1123),a("Remote actions",14,28,18,1091),a("Traces",8,33,21,1099)],X={Metrics:184,Logs:136,Patch:83,Inventory:70,"Remote actions":63,Traces:31,Discovery:4},Y=(e,t)=>t?Math.round(e/t*1e3)/10:0,$=e=>t=>{const s=t.values.crashing??0;return{lead:`${String(s)} ${e} · ${String(Y(s,t.total))}%`,alert:s>0,rest:` · ${String(X[t.name]??0)} restarts`}},z=[{key:"crashing",label:"Restarting",tone:"crit"},{key:"silent",label:"Not reporting",tone:"quiet"},{key:"degraded",label:"At capacity",tone:"warn"},{key:"healthy",label:"Running",tone:"good"}],J=[a("Ingestion pipeline",0,2,1,11),a("Discovery",1,2,0,6),a("Alert evaluation",0,1,0,6),a("Flow analytics",0,2,0,1),a("Patch cache",0,1,0,1),a("TFTP/PXE store",0,1,0,0),a("Orchestrator bridge",0,0,0,1)],q=({children:e})=>r.jsxs("span",{className:"mdt-inline-flex mdt-items-center mdt-gap-1",children:[e,r.jsx(W,{label:`How to read ${e.toLowerCase()}`,children:"One bar per module, the most crashes first. Click a colour in the legend to hide or show it."})]}),Re={title:"New Components/Chart/Stacked bars",component:N,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:['One stacked bar per row on a card, on a shared number axis: each bar splits into the series\' colours (red, amber, grey, green). A click on a row hands back `"all"`, a click on one colour that series\' key. The legend on the title row is the switch - each colour hides or shows itself, at least one stays on, and the scale follows what is shown. A segment carries its number only when it fits; every segment has a one-line hover, "Metrics · Crashing · 40 agents". `side` adds the column beside the bars: each row named again and a line of figures, its lead red with a dot when it is the problem. Under 640 wide the column goes under the chart and the axis hides.',"","**Ported from the console (Pranjal, 2026-10-28)**: Module health on both fleets' Health (afm/screens/health/ModuleChart.tsx). Dark comes from the theme toggle."].join(`
`)}}},args:{onPick:()=>{}},decorators:[e=>r.jsx("div",{className:"mdt-w-[884px]",children:r.jsx(e,{})})]},h={title:r.jsx(q,{children:"Module health"}),series:U,rows:K,unit:{one:"agent",many:"agents"},side:$("crashing"),sideLabel:"Crashing and restarts per module"},o={args:h},n={args:{title:r.jsx(q,{children:"Module health"}),series:z,rows:J,unit:{one:"collector",many:"collectors"},side:$("restarting"),sideLabel:"Restarting and restarts per module"}},i={args:{...h,side:void 0,sideLabel:void 0}},c={args:h,play:async({canvasElement:e})=>{const t=d(e).getByRole("group",{name:"Show or hide"});await G.click(d(t).getByRole("button",{name:"Healthy"})),await D(d(t).getByRole("button",{name:"Healthy"})).toHaveAttribute("aria-pressed","false")}},l={args:h,play:async({canvasElement:e})=>{const t=e.querySelector('.mdt-chart-stack-seg[data-key="crashing"]');t&&await G.hover(t),await D(await d(document.body).findByRole("tooltip")).toHaveTextContent("Metrics · Crashing · 40 agents")}};var g,u,y,w,f;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: AF_ARGS
}`,...(y=(u=o.parameters)==null?void 0:u.docs)==null?void 0:y.source},description:{story:"Agent Fleet's Module health.",...(f=(w=o.parameters)==null?void 0:w.docs)==null?void 0:f.description}}};var b,S,v,R,k;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    title: <Title>Module health</Title>,
    series: CF_SERIES,
    rows: CF_ROWS,
    unit: {
      one: 'collector',
      many: 'collectors'
    },
    side: sideOf('restarting'),
    sideLabel: 'Restarting and restarts per module'
  }
}`,...(v=(S=n.parameters)==null?void 0:S.docs)==null?void 0:v.source},description:{story:"Collector Fleet's: a handful of collectors, so the scale starts on a step of 5 and most numbers sit off the bar.",...(k=(R=n.parameters)==null?void 0:R.docs)==null?void 0:k.description}}};var C,x,A,E,_;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...AF_ARGS,
    side: undefined,
    sideLabel: undefined
  }
}`,...(A=(x=i.parameters)==null?void 0:x.docs)==null?void 0:A.source},description:{story:"Without `side` the chart takes the card's width.",...(_=(E=i.parameters)==null?void 0:E.docs)==null?void 0:_.description}}};var T,O,F,H,M;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: AF_ARGS,
  play: async ({
    canvasElement
  }) => {
    const legend = within(canvasElement).getByRole('group', {
      name: 'Show or hide'
    });
    await userEvent.click(within(legend).getByRole('button', {
      name: 'Healthy'
    }));
    await expect(within(legend).getByRole('button', {
      name: 'Healthy'
    })).toHaveAttribute('aria-pressed', 'false');
  }
}`,...(F=(O=c.parameters)==null?void 0:O.docs)==null?void 0:F.source},description:{story:'"Healthy" switched off in the legend: struck through, a hollow swatch, and the scale shrinks to what is left.',...(M=(H=c.parameters)==null?void 0:H.docs)==null?void 0:M.description}}};var L,j,B,I,P;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: AF_ARGS,
  play: async ({
    canvasElement
  }) => {
    const seg = canvasElement.querySelector<HTMLElement>('.mdt-chart-stack-seg[data-key="crashing"]');
    if (seg) await userEvent.hover(seg);
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent('Metrics · Crashing · 40 agents');
  }
}`,...(B=(j=l.parameters)==null?void 0:j.docs)==null?void 0:B.source},description:{story:'The hover: one line, the module, the colour and its count - "Metrics · Crashing · 40 agents".',...(P=(I=l.parameters)==null?void 0:I.docs)==null?void 0:P.description}}};const ke=["Default","Collectors","ChartOnly","LegendOff","Hover"];export{i as ChartOnly,n as Collectors,o as Default,l as Hover,c as LegendOff,ke as __namedExportsOrder,Re as default};
//# sourceMappingURL=StackedBars.stories-dyVZn1nW.js.map
