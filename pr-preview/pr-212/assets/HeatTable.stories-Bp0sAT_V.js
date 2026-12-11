import{j as l}from"./iframe-DjVkw2P5.js";import{H as L}from"./HeatTable-DBRM9eSp.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./ChartTip-Usq8NvdS.js";import"./Tooltip-UFJpZou5.js";import"./index-CInXHehO.js";import"./index-CU0vTH1G.js";import"./index-C4HTu2AF.js";import"./index-D0LqB2m8.js";import"./index-Qjl89jel.js";import"./index-DB9nMF7d.js";import"./index-Dmf3IjWr.js";import"./index-D_P3KtRf.js";import"./index-BC2BEHCq.js";import"./index-Bm90MCqN.js";import"./index-6AuZOAjK.js";import"./index-DoviKTv2.js";import"./index-D10_XW4m.js";import"./index-DVgPGn4X.js";import"./chartFormat-BOSPnXVm.js";const{expect:T,userEvent:$,within:d}=__STORYBOOK_MODULE_TEST__,x=(e,t,o)=>`${e.toLocaleString("en-US")} ${e===1?t:o}`,F=["Silent","With a problem or holding data","Crashing module","Over budget","Behind 7.4.0"],z=[32,50,125,24,1048].map(e=>e/2134),m=(e,t,o)=>({label:e,n:t,cells:o.map((r,s)=>({n:r,of:t,fleetRate:z[s]??0,tip:`${e} · ${F[s]??""} · ${x(r,"agent","agents")}`,onPick:()=>{}}))}),H=[m("Retail stores",1075,[16,27,66,15,528]),m("Retail core",1059,[16,23,59,9,520])],k=["Not reporting","Module fault","At capacity","Unverified build","Behind 4.9.0"],N=[1,1,2,2,14].map(e=>e/14),c=(e,t,o)=>({label:e,n:t,cells:o.map((r,s)=>({n:r,of:t,fleetRate:N[s]??0,tip:`${e} · ${k[s]??""} · ${x(r,"collector","collectors")}`,onPick:()=>{}}))}),j=[c("zone-fra-eu-1",2,[1,1,0,0,2]),c("zone-iad-east-1",2,[0,0,0,0,2]),c("zone-sfo-west",2,[0,0,1,0,2]),c("No zone",1,[0,0,0,0,1])],ae={title:"New Components/Chart/Heat table",component:L,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["Groups by problems, as shaded cells: each cell holds its count and, under it, its share of the row, shaded against the whole's rate for that problem - lighter is better than the fleet, darker worse, in five steps, named by the ramp under the table. A cell with none is the quiet ground and disabled. Each cell is a button opening its members, with a one-line hover; hover darkens the cell's own shade, keyboard focus rings it. On the two darkest shades the share reads in the full ink.","",'**Ported from the console (Pranjal, 2026-10-28)**: "Where the problems are" on both fleets\' Health Overview (afm/screens/health/charts.tsx `HeatTable`). Dark comes from the theme toggle.'].join(`
`)}}},decorators:[e=>l.jsx("div",{className:"mdt-w-[842px]",children:l.jsx(e,{})})]},A={head:"Zone",countLabel:"Agents",cols:F,rows:H},a={args:A},n={args:{head:"Network zone",countLabel:"Collectors",cols:k,rows:j}},i={args:A,play:async({canvasElement:e})=>{await $.hover(d(e).getByRole("button",{name:/^15\s?1\.4%$/})),await T(await d(document.body).findByRole("tooltip")).toHaveTextContent("Retail stores · Over budget · 15 agents")}};var p,h,u,g,b;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: AF_ARGS
}`,...(u=(h=a.parameters)==null?void 0:h.docs)==null?void 0:u.source},description:{story:"Agent Fleet by zone.",...(b=(g=a.parameters)==null?void 0:g.docs)==null?void 0:b.description}}};var w,f,v,y,C;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    head: 'Network zone',
    countLabel: 'Collectors',
    cols: CF_COLS,
    rows: CF_ZONES
  }
}`,...(v=(f=n.parameters)==null?void 0:f.docs)==null?void 0:v.source},description:{story:'Collector Fleet by network zone: the count column says "Collectors"; empty cells sit on the quiet ground.',...(C=(y=n.parameters)==null?void 0:y.docs)==null?void 0:C.description}}};var O,S,E,R,_;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: AF_ARGS,
  play: async ({
    canvasElement
  }) => {
    /* the browser names the cell "15 1.4%" (its two lines are blocks), jsdom "151.4%" */
    await userEvent.hover(within(canvasElement).getByRole('button', {
      name: /^15\\s?1\\.4%$/
    }));
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent('Retail stores · Over budget · 15 agents');
  }
}`,...(E=(S=i.parameters)==null?void 0:S.docs)==null?void 0:E.source},description:{story:'The hover: one line, the cell and its count - "Retail stores · Over budget · 15 agents".',...(_=(R=i.parameters)==null?void 0:R.docs)==null?void 0:_.description}}};const ne=["Default","Collectors","Hover"];export{n as Collectors,a as Default,i as Hover,ne as __namedExportsOrder,ae as default};
//# sourceMappingURL=HeatTable.stories-Bp0sAT_V.js.map
