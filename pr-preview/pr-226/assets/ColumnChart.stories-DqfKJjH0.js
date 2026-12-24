import{j as r}from"./iframe-71d0sGEM.js";import{C as s}from"./ColumnChart-DN3kuFM8.js";import{C as R,a as T,b as D}from"./Card-kfXvWdmp.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-BHDBEMr0.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";import"./likenessParts-BEjEpJLK.js";import"./index-DXAUsCas.js";import"./index-C6xV686X.js";import"./Text-Bd3psAnv.js";import"./Icon-DhpYgJfk.js";const{expect:H,userEvent:L,within:O}=__STORYBOOK_MODULE_TEST__,F=e=>`${String(e)} ${e===1?"agent":"agents"}`,l=[["Under 1h",0],["1–6h",4],["6–24h",10],["1–2 days",18],["Over 2 days",0]].map(([e,t],N)=>({label:String(e),n:Number(t),tone:N>=3?"crit":"quiet",tip:`${String(e)} silent · ${F(Number(t))}`,onPick:()=>{}})),I=[{label:"Under 60%",n:9,tone:"quiet",tip:"Room to spare · 9 collectors"},{label:"60 to 85%",n:1,tone:"quiet",tip:"Getting full · 1 collector"},{label:"85% and over",n:2,tone:"crit",tip:"At capacity · 2 collectors"}],S=({title:e,children:t})=>r.jsxs(R,{className:"mdt-flex mdt-w-[436px] mdt-flex-col mdt-rounded-xl",children:[r.jsx(T,{plain:!0,heading:e}),r.jsx(D,{className:"mdt-flex mdt-flex-1 mdt-flex-col",children:t})]}),V={title:"New Components/Chart/Column chart",component:s,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["One column per group, its count above it, scaled to the biggest. A one-line hover gives the mark and its value, never a list. A zero count reads in the quiet ink.","","`fill` lets the columns fill their card (210 high, wider gaps, counts 14/600, columns at most 64 wide); each column can carry its own `tone` - grey while it may come back, red from a day on - and `marker` draws a dashed line with its word where that starts.","","Prop for prop the chart it replaces (`Column chart Old`, under Deprecated), drawn by ECharts. Two things changed underneath, both deliberate:","",'- **A column reading zero can be asked about.** A band behind every column carries the hover and the click, so "Under 1h · 0 agents" is reachable; the hand-rolled version disables that column, because a bar of height 0 has nothing to aim at.',"- **The keyboard works.** The engine draws one `<svg>` where the original drew a button per column, so arrow keys walk the columns, Enter opens one and Escape lets go. Each step says the same words the hover does.","",'**Ported from the console (Pranjal, 2026-10-28)**: Agent Fleet Health\'s "Silent for how long" and Collector Fleet\'s "How full they are" (afm/screens/health/charts.tsx `Columns`). Dark comes from the theme toggle.'].join(`
`)}}}},_=()=>r.jsx(S,{title:"Silent for how long",children:r.jsx(s,{fill:!0,marker:{at:3,label:"1 day"},cols:l})}),c={render:_},o={render:()=>r.jsx(S,{title:"How full they are",children:r.jsx(s,{fill:!0,marker:{at:2,label:"At capacity"},cols:I})})},a={render:()=>r.jsxs("div",{className:"mdt-flex mdt-w-[436px] mdt-flex-col mdt-gap-space-800",children:[r.jsx(s,{cols:l.map(({tone:e,...t})=>t)}),r.jsx(s,{tone:"crit",cols:l.map(({tone:e,...t})=>t)})]})},n={render:_,play:async({canvasElement:e})=>{const t=O(e).getByRole("application");t.focus(),await H(t).toHaveFocus(),await L.keyboard("{ArrowRight}{ArrowRight}")}};var i,d,m;c.parameters={...c.parameters,docs:{...(i=c.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: renderDefault
}`,...(m=(d=c.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var p,h,u,g,f;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <InCard title="How full they are">
      <ColumnChart fill marker={{
      at: 2,
      label: 'At capacity'
    }} cols={FULL} />
    </InCard>
}`,...(u=(h=o.parameters)==null?void 0:h.docs)==null?void 0:u.source},description:{story:`Collector Fleet's "How full they are": three columns, "At capacity" marked.`,...(f=(g=o.parameters)==null?void 0:g.docs)==null?void 0:f.description}}};var w,y,b,x,C;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-w-[436px] mdt-flex-col mdt-gap-space-800">
      <ColumnChart cols={SILENT.map(({
      tone: _tone,
      ...c
    }) => c)} />
      <ColumnChart tone="crit" cols={SILENT.map(({
      tone: _tone,
      ...c
    }) => c)} />
    </div>
}`,...(b=(y=a.parameters)==null?void 0:y.docs)==null?void 0:b.source},description:{story:'Without `fill`: shorter, tighter, every column in the chart blue (or `tone="crit"` for all).',...(C=(x=a.parameters)==null?void 0:x.docs)==null?void 0:C.description}}};var v,k,E,j,A;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: renderDefault,
  play: async ({
    canvasElement
  }) => {
    const chart = within(canvasElement).getByRole('application');
    chart.focus();
    await expect(chart).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
  }
}`,...(E=(k=n.parameters)==null?void 0:k.docs)==null?void 0:E.source},description:{story:"Arrow keys walk the columns, including the ones reading zero; Enter opens one.",...(A=(j=n.parameters)==null?void 0:j.docs)==null?void 0:A.description}}};const X=["Default","Collectors","Plain","Keyboard"];export{o as Collectors,c as Default,n as Keyboard,a as Plain,X as __namedExportsOrder,V as default};
//# sourceMappingURL=ColumnChart.stories-DqfKJjH0.js.map
