import{j as c}from"./iframe-kmeFT9ZD.js";import{S as K}from"./StatusBlocks-X-aPXX85.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-CN_DcPlZ.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";/* empty css              */const{expect:M,userEvent:z,within:W}=__STORYBOOK_MODULE_TEST__,l=e=>String(e%24).padStart(2,"0"),q={30:97.2,31:96.4,32:95.7,33:97.6},F=e=>Array.from({length:e},(t,o)=>{const d=Math.floor(o/2),H=o%2?"30":"00",L=o%2?`${l(d+1)}:00`:`${l(d)}:30`,P=o===e-1?98.2:q[o]??98.9+o*37%7/10;return{label:o===e-1?"Now":`${l(d)}:${H}–${L}`,value:P}}),Z={title:"New Components/Chart/Status blocks",component:K,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["A status history: one block per period, coloured by its share - green at or above `good` (98%), amber at or above `warn` (96%), red under it - with the legend above, the axis under, and a quiet note naming the lowest period. A `control` (a range switch) sits at the right of the legend row; past 60 blocks the gaps close to 2.","","Prop for prop the chart it replaces (`Status blocks Old`, under Deprecated), with the **block row** drawn by ECharts. The legend, the axis words and the note are not part of the chart in the original either - they are siblings of the row inside the component - so they stay DOM a screen reader can read and a browser can find.","","One thing changed, and it is an improvement: **the keyboard is one stop, not one per block.** The original makes every block focusable, so a 90-block history is 90 tab stops to get past. Here the chart takes a single stop and arrow keys walk the periods inside it, each saying the same words the hover does.","","The hover ring is as close as the engine gets: `.mdt-chart-block:hover` draws an `outline`, which sits wholly outside the box, while a border is a stroke centred on the edge - so the engine's ring takes 1px off the hovered block where the CSS one takes none. Resting, the two rows are pixel for pixel the same at 6, 24, 48 and 90 blocks and at 300 and 720px wide.","",'**Ported from the console (Pranjal, 2026-10-28)**: the "Agents sending data" history (afm/screens/health/charts.tsx `StatusBlocks`). That card left the Overview on 2026-10-22, so there is no live console frame to measure it against. Dark comes from the theme toggle.'].join(`
`)}}},args:{blocks:F(48),axis:["24h ago","12h ago","Now"],label:"Agents sending data, the last 24 hours",what:"sending data"},decorators:[e=>c.jsx("div",{className:"mdt-w-[720px]",children:c.jsx(e,{})})]},a={},s={args:{blocks:Array.from({length:90},(e,t)=>({label:`Day ${String(t+1)}`,value:[22,23,70,71].includes(t)?96.1+t%2:99.2})),axis:["90 days ago","45 days ago","Now"],label:"Agents sending data, the last 90 days"}},r={args:{blocks:F(6),axis:["3h ago","90m ago","Now"]}},n={args:{control:c.jsxs("select",{"aria-label":"Range",className:"mdt-text-size-body-small",children:[c.jsx("option",{children:"Last 24 hours"}),c.jsx("option",{children:"Last 7 days"})]})}},i={play:async({canvasElement:e})=>{const t=W(e).getByRole("application");t.focus(),await M(t).toHaveFocus(),await z.keyboard("{ArrowRight}{ArrowRight}")}};var h,p,g,m,u;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:"{}",...(g=(p=a.parameters)==null?void 0:p.docs)==null?void 0:g.source},description:{story:"The last 24 hours in half hours.",...(u=(m=a.parameters)==null?void 0:m.docs)==null?void 0:u.description}}};var w,b,y,k,f;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(y=(b=s.parameters)==null?void 0:b.docs)==null?void 0:y.source},description:{story:"The last 90 days: past 60 blocks the gaps close from 4 to 2.",...(f=(k=s.parameters)==null?void 0:k.docs)==null?void 0:f.description}}};var x,v,S,A,D;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    blocks: halfHours(6),
    axis: ['3h ago', '90m ago', 'Now']
  }
}`,...(S=(v=r.parameters)==null?void 0:v.docs)==null?void 0:S.source},description:{story:"Few enough periods to read one by one - the gap stays 4 however wide the blocks get.",...(D=(A=r.parameters)==null?void 0:A.docs)==null?void 0:D.description}}};var R,_,N,O,j;n.parameters={...n.parameters,docs:{...(R=n.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    control: <select aria-label="Range" className="mdt-text-size-body-small">
        <option>Last 24 hours</option>
        <option>Last 7 days</option>
      </select>
  }
}`,...(N=(_=n.parameters)==null?void 0:_.docs)==null?void 0:N.source},description:{story:"A `control` sits at the right of the legend's row.",...(j=(O=n.parameters)==null?void 0:O.docs)==null?void 0:j.description}}};var E,T,$,C,B;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const chart = within(canvasElement).getByRole('application');
    chart.focus();
    await expect(chart).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
  }
}`,...($=(T=i.parameters)==null?void 0:T.docs)==null?void 0:$.source},description:{story:"One tab stop, not one per block; arrow keys walk the periods inside it.",...(B=(C=i.parameters)==null?void 0:C.docs)==null?void 0:B.description}}};const ee=["Default","Dense","Few","WithControl","Keyboard"];export{a as Default,s as Dense,r as Few,i as Keyboard,n as WithControl,ee as __namedExportsOrder,Z as default};
//# sourceMappingURL=StatusBlocks.stories-DpBmrdOJ.js.map
