import{j as c}from"./iframe-DjVkw2P5.js";import{S as A}from"./StatusBlocks-wC58ZgE0.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./ChartTip-Usq8NvdS.js";import"./Tooltip-UFJpZou5.js";import"./index-CInXHehO.js";import"./index-CU0vTH1G.js";import"./index-C4HTu2AF.js";import"./index-D0LqB2m8.js";import"./index-Qjl89jel.js";import"./index-DB9nMF7d.js";import"./index-Dmf3IjWr.js";import"./index-D_P3KtRf.js";import"./index-BC2BEHCq.js";import"./index-Bm90MCqN.js";import"./index-6AuZOAjK.js";import"./index-DoviKTv2.js";import"./index-D10_XW4m.js";import"./index-DVgPGn4X.js";const{expect:D,userEvent:N,within:$}=__STORYBOOK_MODULE_TEST__,i=e=>String(e%24).padStart(2,"0"),j={30:97.2,31:96.4,32:95.7,33:97.6},H=e=>Array.from({length:e},(t,o)=>{const n=Math.floor(o/2),_=o%2?"30":"00",E=o%2?`${i(n+1)}:00`:`${i(n)}:30`,T=o===e-1?98.2:j[o]??98.9+o*37%7/10;return{label:o===e-1?"Now":`${i(n)}:${_}–${E}`,value:T}}),Z={title:"New Components/Chart/Status blocks",component:A,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["A status history: one block per period, coloured by its share - green at or above `good` (98%), amber at or above `warn` (96%), red under it - with the legend above, the axis under, and a quiet note naming the lowest period. Each block takes keyboard focus and opens its one-line hover. A `control` (a range switch) sits at the right of the legend row; past 60 blocks the gaps close to 2.","",'**Ported from the console (Pranjal, 2026-10-28)**: the "Agents sending data" history (afm/screens/health/charts.tsx `StatusBlocks`). That card left the Overview on 2026-10-22, so there is no live console frame to measure it against. Dark comes from the theme toggle.'].join(`
`)}}},args:{blocks:H(48),axis:["24h ago","12h ago","Now"],label:"Agents sending data, the last 24 hours",what:"sending data"},decorators:[e=>c.jsx("div",{className:"mdt-w-[720px]",children:c.jsx(e,{})})]},a={},s={args:{blocks:Array.from({length:90},(e,t)=>({label:`Day ${String(t+1)}`,value:[22,23,70,71].includes(t)?96.1+t%2:99.2})),axis:["90 days ago","45 days ago","Now"],label:"Agents sending data, the last 90 days"}},r={play:async({canvasElement:e})=>{const t=e.querySelector(".mdt-chart-block:last-child");t&&await N.hover(t),await D(await $(document.body).findByRole("tooltip")).toHaveTextContent("Now · 98.2% sending data")}};var d,l,m,p,h;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(m=(l=a.parameters)==null?void 0:l.docs)==null?void 0:m.source},description:{story:"The last 24 hours in half hours.",...(h=(p=a.parameters)==null?void 0:p.docs)==null?void 0:h.description}}};var g,u,y,w,b;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    blocks: Array.from({
      length: 90
    }, (_, i) => ({
      label: \`Day \${String(i + 1)}\`,
      value: [22, 23, 70, 71].includes(i) ? 96.1 + i % 2 : 99.2
    })),
    axis: ['90 days ago', '45 days ago', 'Now'],
    label: 'Agents sending data, the last 90 days'
  }
}`,...(y=(u=s.parameters)==null?void 0:u.docs)==null?void 0:y.source},description:{story:"The last 90 days: past 60 blocks the gaps close from 4 to 2.",...(b=(w=s.parameters)==null?void 0:w.docs)==null?void 0:b.description}}};var f,v,x,S,k;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const now = canvasElement.querySelector<HTMLElement>('.mdt-chart-block:last-child');
    if (now) await userEvent.hover(now);
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent('Now · 98.2% sending data');
  }
}`,...(x=(v=r.parameters)==null?void 0:v.docs)==null?void 0:x.source},description:{story:'The hover: one line, the period and its share - "Now · 98.2% sending data".',...(k=(S=r.parameters)==null?void 0:S.docs)==null?void 0:k.description}}};const ee=["Default","Dense","Hover"];export{a as Default,s as Dense,r as Hover,ee as __namedExportsOrder,Z as default};
//# sourceMappingURL=StatusBlocks.stories-BuXzR_lt.js.map
