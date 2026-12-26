import{j as i}from"./iframe-fFQdAek9.js";import{B as P}from"./BarList-UGF4ffAH.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-BqiyDl6l.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";import"./likenessParts-BWwhWCB-.js";/* empty css              */const{expect:U,userEvent:W,within:q}=__STORYBOOK_MODULE_TEST__,F=e=>`${e.toLocaleString("en-US")} ${e===1?"agent":"agents"}`,d=[["7.4.0",1086],["7.3.2",702],["7.2.9",287],["7.1.4",58],["6.9.0",1]].map(([e,r],p)=>({label:String(e),n:Number(r),current:p===0,tip:`${String(e)} · ${F(Number(r))}`,onPick:()=>{}})),M=[["Under 1h",0],["1–6h",4],["6–24h",10],["1–2 days",18],["Over 2 days",0]].map(([e,r],p)=>({label:String(e),n:Number(r),tone:p>=3?"crit":"quiet",tip:`${String(e)} silent · ${F(Number(r))}`})),ae={title:"New Components/Chart/Bar list",component:P,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:['One row per group: its name, its bar scaled to the biggest group, then the count and its share of the total. A chart, not a progress bar - no track - unless `track` lays a pale one under every bar. A row can be `current` (green, with a quiet "current") or carry a `tone` (red, grey). No rows reads "Nothing in this scope."',"","Prop for prop the chart it replaces (`Bar list Old`, under Deprecated), drawn by ECharts. Two things changed underneath, both deliberate:","","- **Every bar is on one scale.** In the CSS version each row is its own grid whose value cell is `auto`, so a row with a shorter count got a wider track and drew a longer bar for the same reading - `702` of `1,086` measured 69.6% of the longest bar where it is 64.6% of it. Here they share a scale, which is what a bar chart means.","- **The keyboard works.** The engine draws one `<svg>` where the original drew a button per row, so arrow keys walk the rows, Enter opens one and Escape lets go. Each step says the same words the hover does.","","The hover is unchanged: one pill, the caller's own `tip` string, and the whole row washed - label, bar, count and share - exactly as `.mdt-chart-bar:hover` does it."].join(`
`)}}},decorators:[e=>i.jsx("div",{className:"mdt-w-[436px]",children:i.jsx(e,{})})]},a={args:{rows:d}},t={args:{rows:M,track:!0}},o={args:{rows:[]}},s={args:{rows:d},decorators:[e=>i.jsx("div",{className:"mdt-w-[260px]",children:i.jsx(e,{})})]},n={args:{rows:d},play:async({canvasElement:e})=>{const r=q(e).getByRole("application");await W.hover(r),await U(r).toHaveAttribute("aria-roledescription","chart")}},c={args:{rows:d},play:async({canvasElement:e})=>{const r=q(e).getByRole("application");r.focus(),await U(r).toHaveFocus(),await W.keyboard("{ArrowDown}{ArrowDown}")}};var h,w,l,m,u;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    rows: VERSIONS
  }
}`,...(l=(w=a.parameters)==null?void 0:w.docs)==null?void 0:l.source},description:{story:"The versions running, the current one in green.",...(u=(m=a.parameters)==null?void 0:m.docs)==null?void 0:u.description}}};var g,y,v,b,S;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    rows: SILENT,
    track: true
  }
}`,...(v=(y=t.parameters)==null?void 0:y.docs)==null?void 0:v.source},description:{story:"`track`: a pale rail under every bar, 12px bars with round ends; the tones grey and red.",...(S=(b=t.parameters)==null?void 0:b.docs)==null?void 0:S.description}}};var E,N,k,x,f;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    rows: []
  }
}`,...(k=(N=o.parameters)==null?void 0:N.docs)==null?void 0:k.source},description:{story:'No rows reads "Nothing in this scope."',...(f=(x=o.parameters)==null?void 0:x.docs)==null?void 0:f.description}}};var O,T,R,A,B;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    rows: VERSIONS
  },
  decorators: [Story => <div className="mdt-w-[260px]">
        <Story />
      </div>]
}`,...(R=(T=s.parameters)==null?void 0:T.docs)==null?void 0:R.source},description:{story:"Every column holds its own edge whatever the card is: a third of it goes to the labels.",...(B=(A=s.parameters)==null?void 0:A.docs)==null?void 0:B.description}}};var D,I,_,j,H;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    rows: VERSIONS
  },
  play: async ({
    canvasElement
  }) => {
    const chart = within(canvasElement).getByRole('application');
    await userEvent.hover(chart);
    await expect(chart).toHaveAttribute('aria-roledescription', 'chart');
  }
}`,...(_=(I=n.parameters)==null?void 0:I.docs)==null?void 0:_.source},description:{story:'The hover: one line, the row and its count - "7.3.2 · 702 agents" - and the whole row washed.',...(H=(j=n.parameters)==null?void 0:j.docs)==null?void 0:H.description}}};var $,L,V,C,K;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    rows: VERSIONS
  },
  play: async ({
    canvasElement
  }) => {
    const chart = within(canvasElement).getByRole('application');
    chart.focus();
    await expect(chart).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
  }
}`,...(V=(L=c.parameters)==null?void 0:L.docs)==null?void 0:V.source},description:{story:"Arrow keys walk the rows; Enter opens one. What the engine would otherwise have cost.",...(K=(C=c.parameters)==null?void 0:C.docs)==null?void 0:K.description}}};const te=["Default","WithTrack","Empty","Narrow","Hover","Keyboard"];export{a as Default,o as Empty,n as Hover,c as Keyboard,s as Narrow,t as WithTrack,te as __namedExportsOrder,ae as default};
//# sourceMappingURL=BarList.stories-Bb77GGDI.js.map
