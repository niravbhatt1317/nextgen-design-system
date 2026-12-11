import{j as i}from"./iframe-DjVkw2P5.js";import{B as j}from"./BarList-1oupc5Fq.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./ChartTip-Usq8NvdS.js";import"./Tooltip-UFJpZou5.js";import"./index-CInXHehO.js";import"./index-CU0vTH1G.js";import"./index-C4HTu2AF.js";import"./index-D0LqB2m8.js";import"./index-Qjl89jel.js";import"./index-DB9nMF7d.js";import"./index-Dmf3IjWr.js";import"./index-D_P3KtRf.js";import"./index-BC2BEHCq.js";import"./index-Bm90MCqN.js";import"./index-6AuZOAjK.js";import"./index-DoviKTv2.js";import"./index-D10_XW4m.js";import"./index-DVgPGn4X.js";import"./chartFormat-BOSPnXVm.js";const{expect:L,userEvent:$,within:c}=__STORYBOOK_MODULE_TEST__,R=e=>`${e.toLocaleString("en-US")} ${e===1?"agent":"agents"}`,_=[["7.4.0",1086],["7.3.2",702],["7.2.9",287],["7.1.4",58],["6.9.0",1]].map(([e,t],n)=>({label:String(e),n:Number(t),current:n===0,tip:`${String(e)} · ${R(Number(t))}`,onPick:()=>{}})),H=[["Under 1h",0],["1–6h",4],["6–24h",10],["1–2 days",18],["Over 2 days",0]].map(([e,t],n)=>({label:String(e),n:Number(t),tone:n>=3?"crit":"quiet",tip:`${String(e)} silent · ${R(Number(t))}`})),re={title:"New Components/Chart/Bar list",component:j,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:['One row per group: its name, its bar scaled to the biggest group, then the count and its share of the total. A chart, not a progress bar - no track - unless `track` lays a pale one under every bar. A row can be `current` (green, with a quiet "current") or carry a `tone` (red, grey). Every row is a button with a one-line hover.',"","**Ported from the console (Pranjal, 2026-10-28)**: Agent Fleet Health's Fleet state lists (afm/screens/health/charts.tsx `BarList`). Fleet state is not on a page today, so there is no live console frame to measure it against. Dark comes from the theme toggle."].join(`
`)}}},decorators:[e=>i.jsx("div",{className:"mdt-w-[436px]",children:i.jsx(e,{})})]},r={args:{rows:_}},o={args:{rows:H,track:!0}},a={args:{rows:[]}},s={args:{rows:_},play:async({canvasElement:e})=>{await $.hover(c(e).getByRole("button",{name:/^7\.3\.2/})),await L(await c(document.body).findByRole("tooltip")).toHaveTextContent("7.3.2 · 702 agents")}};var p,m,d,u,l;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    rows: VERSIONS
  }
}`,...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.source},description:{story:"The versions running, the current one in green.",...(l=(u=r.parameters)==null?void 0:u.docs)==null?void 0:l.description}}};var g,h,w,y,v;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    rows: SILENT,
    track: true
  }
}`,...(w=(h=o.parameters)==null?void 0:h.docs)==null?void 0:w.source},description:{story:"`track`: a pale track under every bar, 12px bars with round ends; the tones grey and red.",...(v=(y=o.parameters)==null?void 0:y.docs)==null?void 0:v.description}}};var S,b,E,x,N;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    rows: []
  }
}`,...(E=(b=a.parameters)==null?void 0:b.docs)==null?void 0:E.source},description:{story:'No rows reads "Nothing in this scope."',...(N=(x=a.parameters)==null?void 0:x.docs)==null?void 0:N.description}}};var f,T,k,O,B;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    rows: VERSIONS
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.hover(within(canvasElement).getByRole('button', {
      name: /^7\\.3\\.2/
    }));
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent('7.3.2 · 702 agents');
  }
}`,...(k=(T=s.parameters)==null?void 0:T.docs)==null?void 0:k.source},description:{story:'The hover: one line, the row and its count - "7.3.2 · 702 agents".',...(B=(O=s.parameters)==null?void 0:O.docs)==null?void 0:B.description}}};const oe=["Default","WithTrack","Empty","Hover"];export{r as Default,a as Empty,s as Hover,o as WithTrack,oe as __namedExportsOrder,re as default};
//# sourceMappingURL=BarList.stories-B2Wj02nP.js.map
