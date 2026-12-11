import{j as t}from"./iframe-DjVkw2P5.js";import{C as s}from"./ColumnChart-tNsO6rnj.js";import{C as L,a as D,b as O}from"./Card-DTYGlEsM.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./ChartTip-Usq8NvdS.js";import"./Tooltip-UFJpZou5.js";import"./index-CInXHehO.js";import"./index-CU0vTH1G.js";import"./index-C4HTu2AF.js";import"./index-D0LqB2m8.js";import"./index-Qjl89jel.js";import"./index-DB9nMF7d.js";import"./index-Dmf3IjWr.js";import"./index-D_P3KtRf.js";import"./index-BC2BEHCq.js";import"./index-Bm90MCqN.js";import"./index-6AuZOAjK.js";import"./index-DoviKTv2.js";import"./index-D10_XW4m.js";import"./index-DVgPGn4X.js";import"./chartFormat-BOSPnXVm.js";import"./index-ChEho857.js";import"./Icon-Dhu3TFly.js";const{expect:R,userEvent:A,within:c}=__STORYBOOK_MODULE_TEST__,B=e=>`${String(e)} ${e===1?"agent":"agents"}`,i=[["Under 1h",0],["1–6h",4],["6–24h",10],["1–2 days",18],["Over 2 days",0]].map(([e,o],T)=>({label:String(e),n:Number(o),tone:T>=3?"crit":"quiet",tip:`${String(e)} silent · ${B(Number(o))}`,onPick:()=>{}})),I=[{label:"Under 60%",n:9,tone:"quiet",tip:"Room to spare · 9 collectors"},{label:"60 to 85%",n:1,tone:"quiet",tip:"Getting full · 1 collector"},{label:"85% and over",n:2,tone:"crit",tip:"At capacity · 2 collectors"}],N=({title:e,children:o})=>t.jsxs(L,{className:"mdt-flex mdt-w-[436px] mdt-flex-col mdt-rounded-xl",children:[t.jsx(D,{plain:!0,heading:e}),t.jsx(O,{className:"mdt-flex mdt-flex-1 mdt-flex-col",children:o})]}),ie={title:"New Components/Chart/Columns",component:s,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["One column per group, its count above it, scaled to the biggest. Each column is a button that opens its members, with a one-line hover - the mark and its value, never a list. A zero column is disabled and its count is quiet.","","`fill` lets the columns fill their card (at least 210 high, gaps of 12, counts 14/600, columns at most 64 wide); each column can carry its own `tone` - grey while it may come back, red from a day on - and `marker` draws a dashed line with its word where that starts.","",'**Ported from the console (Pranjal, 2026-10-28)**: Agent Fleet Health\'s "Silent for how long" and Collector Fleet\'s "How full they are" (afm/screens/health/charts.tsx `Columns`). Dark comes from the theme toggle.'].join(`
`)}}}},k=()=>t.jsx(N,{title:"Silent for how long",children:t.jsx(s,{fill:!0,marker:{at:3,label:"1 day"},cols:i})}),l={render:k},r={render:()=>t.jsx(N,{title:"How full they are",children:t.jsx(s,{fill:!0,marker:{at:2,label:"At capacity"},cols:I})})},a={render:()=>t.jsxs("div",{className:"mdt-flex mdt-w-[436px] mdt-flex-col mdt-gap-8",children:[t.jsx(s,{cols:i.map(({tone:e,...o})=>o)}),t.jsx(s,{tone:"crit",cols:i.map(({tone:e,...o})=>o)})]})},n={render:k,play:async({canvasElement:e})=>{await A.hover(c(e).getByRole("button",{name:"18"})),await R(await c(document.body).findByRole("tooltip")).toHaveTextContent("1–2 days silent · 18 agents")}};var m,d,p;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: renderDefault
}`,...(p=(d=l.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var u,h,f,y,g;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <InCard title="How full they are">
      <ColumnChart fill marker={{
      at: 2,
      label: 'At capacity'
    }} cols={FULL} />
    </InCard>
}`,...(f=(h=r.parameters)==null?void 0:h.docs)==null?void 0:f.source},description:{story:`Collector Fleet's "How full they are": three columns, "At capacity" marked.`,...(g=(y=r.parameters)==null?void 0:y.docs)==null?void 0:g.description}}};var x,w,C,v,b;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-w-[436px] mdt-flex-col mdt-gap-8">
      <ColumnChart cols={SILENT.map(({
      tone: _tone,
      ...c
    }) => c)} />
      <ColumnChart tone="crit" cols={SILENT.map(({
      tone: _tone,
      ...c
    }) => c)} />
    </div>
}`,...(C=(w=a.parameters)==null?void 0:w.docs)==null?void 0:C.source},description:{story:'Without `fill`: 132 high, gaps of 8, every column in the chart blue (or `tone="crit"` for all of them).',...(b=(v=a.parameters)==null?void 0:v.docs)==null?void 0:b.description}}};var j,S,E,_,H;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: renderDefault,
  play: async ({
    canvasElement
  }) => {
    await userEvent.hover(within(canvasElement).getByRole('button', {
      name: '18'
    }));
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent('1–2 days silent · 18 agents');
  }
}`,...(E=(S=n.parameters)==null?void 0:S.docs)==null?void 0:E.source},description:{story:'The hover: one line, the column and its count - "1–2 days silent · 18 agents".',...(H=(_=n.parameters)==null?void 0:_.docs)==null?void 0:H.description}}};const ce=["Default","Collectors","Plain","Hover"];export{r as Collectors,l as Default,n as Hover,a as Plain,ce as __namedExportsOrder,ie as default};
//# sourceMappingURL=ColumnChart.stories-gtrsa0x6.js.map
