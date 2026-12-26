import{j as s}from"./iframe-P6j0UOG8.js";import{S as W}from"./StackedBars-CqmbQ8xu.js";import{I as q}from"./InfoTip-C4Wu-Gxq.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-BkonyK0L.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";import"./likenessParts-CJ2jwxDA.js";import"./stackedScale-BNhN7J5K.js";/* empty css              */import"./Card-BuuKNAxN.js";import"./index-DXAUsCas.js";import"./index-C6xV686X.js";import"./Text-N393bC9A.js";import"./Icon-BgiU23hJ.js";import"./Tooltip-C1fl2NuL.js";import"./index-pZJMNxvv.js";import"./index-DuWa1HBx.js";import"./index-CJqKbtSD.js";import"./index-BnraNV2b.js";import"./index-URiWFVwL.js";import"./index-easo6OXK.js";import"./index-Blm_tmTo.js";import"./index-BfHjHLZo.js";import"./index-D-gO449V.js";import"./index-C2RPRaDD.js";import"./index-D6GIkP1_.js";import"./index-BLQmNNE7.js";import"./index-CfgKb0jS.js";import"./index-DOVlId3W.js";const{expect:I,userEvent:B,within:G}=__STORYBOOK_MODULE_TEST__,K=[{key:"crashing",label:"Crashing",tone:"crit"},{key:"degraded",label:"Degraded",tone:"warn"},{key:"silent",label:"Silent",tone:"quiet"},{key:"healthy",label:"Healthy",tone:"good"}],a=(e,t,r,h,p)=>({id:e,name:e,total:t+r+h+p,values:{crashing:t,degraded:r,silent:h,healthy:p}}),U=[a("Metrics",40,63,32,1979),a("Logs",30,61,32,1992),a("Patch",19,24,20,1103),a("Inventory",16,30,20,1123),a("Remote actions",14,28,18,1091),a("Traces",8,33,21,1099)],X={Metrics:184,Logs:136,Patch:83,Inventory:70,"Remote actions":63,Traces:31,Discovery:4},Y=(e,t)=>t?Math.round(e/t*1e3)/10:0,$=e=>t=>{const r=t.values.crashing??0;return{lead:`${String(r)} ${e} · ${String(Y(r,t.total))}%`,alert:r>0,rest:` · ${String(X[t.name]??0)} restarts`}},z=[{key:"crashing",label:"Restarting",tone:"crit"},{key:"silent",label:"Not reporting",tone:"quiet"},{key:"degraded",label:"At capacity",tone:"warn"},{key:"healthy",label:"Running",tone:"good"}],J=[a("Ingestion pipeline",0,2,1,11),a("Discovery",1,2,0,6),a("Alert evaluation",0,1,0,6),a("Flow analytics",0,2,0,1),a("Patch cache",0,1,0,1),a("TFTP/PXE store",0,1,0,0),a("Orchestrator bridge",0,0,0,1)],N=({children:e})=>s.jsxs("span",{className:"mdt-inline-flex mdt-items-center mdt-gap-space-100",children:[e,s.jsx(q,{label:`How to read ${e.toLowerCase()}`,children:"One bar per module, the most crashes first. Click a colour in the legend to hide or show it."})]}),_e={title:"New Components/Chart/Stacked bars",component:W,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:['One stacked bar per row on a card, on a shared number axis: each bar splits into the series\' colours (red, amber, grey, green). A click on a row hands back `"all"`, a click on one colour that series\' key. The legend on the title row is the switch - each colour hides or shows itself, at least one stays on, and the scale follows what is shown. A segment carries its number only when it fits; every segment has a one-line hover, "Metrics · Crashing · 40 agents". `side` adds the column beside the bars.',"","Prop for prop the chart it replaces (`Stacked bars Old`, under Deprecated), with the **bars** drawn by ECharts. The card, the legend switch, the numbers under the bars, the rules behind them and the column beside them stay DOM - only the plot moved.","","Two details worth knowing, both measured against the original:","","- **A segment keeps its floor.** `min-width: 2px`, or 4 for one that follows another, so a count of one is still a mark rather than nothing. The engine has no `min-width`, so the floor is worked out in the reading's own units from the plot's measured width.","- **The 2px of page between segments costs half a pixel at each end of the bar.** The stylesheet clips it off one side of each segment; the engine's nearest equivalent is a 1px border, which is centred on the edge it is drawn on. Between segments the two agree exactly; at the bar's two ends the engine paints half a pixel short.","","**Ported from the console (Pranjal, 2026-10-28)**: Module health on both fleets' Health (afm/screens/health/ModuleChart.tsx). Dark comes from the theme toggle."].join(`
`)}}},args:{onPick:()=>{}},decorators:[e=>s.jsx("div",{className:"mdt-w-[884px]",children:s.jsx(e,{})})]},d={title:s.jsx(N,{children:"Module health"}),series:K,rows:U,unit:{one:"agent",many:"agents"},side:$("crashing"),sideLabel:"Crashing and restarts per module"},o={args:d},n={args:{title:s.jsx(N,{children:"Module health"}),series:z,rows:J,unit:{one:"collector",many:"collectors"},side:$("restarting"),sideLabel:"Restarting and restarts per module"}},i={args:{...d,side:void 0,sideLabel:void 0}},c={args:d,play:async({canvasElement:e})=>{const t=G(e).getByRole("button",{name:"Healthy"});await B.click(t),await I(t).toHaveAttribute("aria-pressed","false")}},l={args:d,play:async({canvasElement:e})=>{const t=G(e).getByRole("application");t.focus(),await I(t).toHaveFocus(),await B.keyboard("{ArrowDown}{ArrowDown}")}};var m,g,u,w,y;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: AF_ARGS
}`,...(u=(g=o.parameters)==null?void 0:g.docs)==null?void 0:u.source},description:{story:"Agent Fleet's Module health.",...(y=(w=o.parameters)==null?void 0:w.docs)==null?void 0:y.description}}};var b,f,S,k,v;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(S=(f=n.parameters)==null?void 0:f.docs)==null?void 0:S.source},description:{story:`Collector Fleet's: a handful of collectors, so the scale starts on a step of 5 and the floors
under a segment are what keep a count of one readable.`,...(v=(k=n.parameters)==null?void 0:k.docs)==null?void 0:v.description}}};var A,R,x,E,T;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...AF_ARGS,
    side: undefined,
    sideLabel: undefined
  }
}`,...(x=(R=i.parameters)==null?void 0:R.docs)==null?void 0:x.source},description:{story:"Without `side` the chart takes the card's width.",...(T=(E=i.parameters)==null?void 0:E.docs)==null?void 0:T.description}}};var _,C,F,O,D;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: AF_ARGS,
  play: async ({
    canvasElement
  }) => {
    const healthy = within(canvasElement).getByRole('button', {
      name: 'Healthy'
    });
    await userEvent.click(healthy);
    await expect(healthy).toHaveAttribute('aria-pressed', 'false');
  }
}`,...(F=(C=c.parameters)==null?void 0:C.docs)==null?void 0:F.source},description:{story:"The legend is the switch: hiding the healthy agents rescales the chart around what is left.",...(D=(O=c.parameters)==null?void 0:O.docs)==null?void 0:D.description}}};var M,L,j,H,P;l.parameters={...l.parameters,docs:{...(M=l.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: AF_ARGS,
  play: async ({
    canvasElement
  }) => {
    const chart = within(canvasElement).getByRole('application');
    chart.focus();
    await expect(chart).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
  }
}`,...(j=(L=l.parameters)==null?void 0:L.docs)==null?void 0:j.source},description:{story:"Arrow keys walk the rows; Enter opens the one it is on, as a click on its ground does.",...(P=(H=l.parameters)==null?void 0:H.docs)==null?void 0:P.description}}};const Ce=["Default","Collectors","ChartOnly","LegendSwitch","Keyboard"];export{i as ChartOnly,n as Collectors,o as Default,l as Keyboard,c as LegendSwitch,Ce as __namedExportsOrder,_e as default};
//# sourceMappingURL=StackedBars.stories-CZlcecmV.js.map
