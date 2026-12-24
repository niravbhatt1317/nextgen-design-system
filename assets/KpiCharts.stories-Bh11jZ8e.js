import{j as e}from"./iframe-CqtIWw99.js";import{K as t,a as i}from"./KpiCharts-Br3a2SMl.js";import"./preload-helper-Dp1pzeXC.js";import"./EChart-60ZxY2M2.js";import"./index-BARkj9Z8.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";import"./kpiOptions-UElYMxuy.js";import"./likenessParts-CH4g1T2Q.js";/* empty css                */const{expect:z,userEvent:E,within:O}=__STORYBOOK_MODULE_TEST__,p=[{from:90,to:95,tone:"crit",word:"Low"},{from:95,to:98,tone:"warn",word:"Watch"},{from:98,to:100,tone:"good",word:"On target"}],G=[56,44,32,38,26,34],a=({title:c,children:s})=>e.jsxs("section",{className:"mdt-mb-space-600",children:[e.jsx("h3",{className:"mdt-mb-space-200 mdt-text-size-body-large mdt-font-semibold",children:c}),e.jsx("div",{className:"mdt-flex mdt-flex-wrap mdt-items-end mdt-gap-space-600",children:s})]}),Z={title:"New Components/Chart/KPI charts",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["The four charts a KpiCard's chart area holds: the half gauge, the half gauge split into status zones, the full health ring, and recent readings as bars against a base and a threshold.","","Prop for prop the charts they replace (`KpiGaugeOld` and `KpiBarsOld`), drawn by ECharts. The hand-drawn versions were four inline `<svg>` elements, which this library's own icon rule counts as a defect - a chart drawn by hand cannot be restyled, measured or themed by anything but the stylesheet that drew it.","","Held to the originals by a **pixel diff** rather than by eye: of the eleven cases below, the reading bars differ by **zero pixels**, and the worst of the rest is 1.4% - the antialiasing of a curved stroke and of 8px text. Both themes.","","**Hover is opt-in**, deliberately. Most of these sit on a card that is itself a button, and a pill opening inside something you are about to click is noise rather than help. Give a chart a `tip` and it answers the pointer; leave it out and it stays a picture. The reading bars gain the arrow keys with it too."].join(`
`)}}}},n={render:()=>e.jsxs("div",{children:[e.jsxs(a,{title:"The half gauge",children:[e.jsx(t,{percent:72,caption:"capacity"}),e.jsx(t,{percent:82,caption:"capacity",target:90}),e.jsx(t,{percent:0,caption:"done"}),e.jsx(t,{percent:100,caption:"done"})]}),e.jsxs(a,{title:"Toned — the console's status gauge, which keeps a decimal",children:[e.jsx(t,{percent:99.2,caption:"healthy",tone:"good"}),e.jsx(t,{percent:96.4,caption:"healthy",tone:"warn",target:98}),e.jsx(t,{percent:41.2,caption:"in budget",tone:"crit"}),e.jsx(t,{percent:58,caption:"on 7.4.0",tone:"info"})]}),e.jsxs(a,{title:"Zones — each faint in its status colour, a dot where the value sits",children:[e.jsx(t,{shape:"zones",percent:98.5,caption:"sending data",zones:p,min:90,max:100}),e.jsx(t,{shape:"zones",percent:96.1,caption:"sending data",zones:p,min:90,max:100}),e.jsx(t,{shape:"zones",percent:93.2,caption:"sending data",zones:p,min:90,max:100}),e.jsx(t,{shape:"zones",percent:50.9,caption:"on 7.4.0"})]}),e.jsxs(a,{title:"Readings against a base and a threshold",children:[e.jsx(i,{values:G,base:22,threshold:40}),e.jsx(i,{values:[0,0,3,0,1,0],base:2,threshold:4}),e.jsx(i,{values:[4,9,14,20,29,41],base:10,threshold:20,baseLabel:"Normal",thresholdLabel:"4x"})]})]})},o={render:()=>e.jsxs(a,{title:"The full ring",children:[e.jsx(t,{shape:"ring",percent:0}),e.jsx(t,{shape:"ring",percent:34,bad:!0}),e.jsx(t,{shape:"ring",percent:76}),e.jsx(t,{shape:"ring",percent:100})]})},r={render:()=>e.jsxs(a,{title:"Opt-in hover",children:[e.jsx(t,{percent:72,caption:"capacity",tip:"72% of 8,200 licences"}),e.jsx(i,{values:G,base:22,threshold:40,tip:"Scans this hour"})]}),play:async({canvasElement:c})=>{const s=O(c).getAllByRole("application")[0];s&&(s.focus(),await z(s).toHaveFocus(),await E.keyboard("{ArrowRight}"))}};var h,d,l,g,u;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <div>
      <Row title="The half gauge">
        <KpiGauge percent={72} caption="capacity" />
        <KpiGauge percent={82} caption="capacity" target={90} />
        <KpiGauge percent={0} caption="done" />
        <KpiGauge percent={100} caption="done" />
      </Row>
      <Row title="Toned — the console's status gauge, which keeps a decimal">
        <KpiGauge percent={99.2} caption="healthy" tone="good" />
        <KpiGauge percent={96.4} caption="healthy" tone="warn" target={98} />
        <KpiGauge percent={41.2} caption="in budget" tone="crit" />
        <KpiGauge percent={58.0} caption="on 7.4.0" tone="info" />
      </Row>
      <Row title="Zones — each faint in its status colour, a dot where the value sits">
        <KpiGauge shape="zones" percent={98.5} caption="sending data" zones={ZONES} min={90} max={100} />
        <KpiGauge shape="zones" percent={96.1} caption="sending data" zones={ZONES} min={90} max={100} />
        <KpiGauge shape="zones" percent={93.2} caption="sending data" zones={ZONES} min={90} max={100} />
        <KpiGauge shape="zones" percent={50.9} caption="on 7.4.0" />
      </Row>
      <Row title="Readings against a base and a threshold">
        <KpiBars values={READINGS} base={22} threshold={40} />
        <KpiBars values={[0, 0, 3, 0, 1, 0]} base={2} threshold={4} />
        <KpiBars values={[4, 9, 14, 20, 29, 41]} base={10} threshold={20} baseLabel="Normal" thresholdLabel="4x" />
      </Row>
    </div>
}`,...(l=(d=n.parameters)==null?void 0:d.docs)==null?void 0:l.source},description:{story:"Every shape, side by side.",...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.description}}};var m,x,w,b,f;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <Row title="The full ring">
      <KpiGauge shape="ring" percent={0} />
      <KpiGauge shape="ring" percent={34} bad />
      <KpiGauge shape="ring" percent={76} />
      <KpiGauge shape="ring" percent={100} />
    </Row>
}`,...(w=(x=o.parameters)==null?void 0:x.docs)==null?void 0:w.source},description:{story:"The console Overview's configuration-health ring: 150 square, and a halo once it is done.",...(f=(b=o.parameters)==null?void 0:b.docs)==null?void 0:f.description}}};var y,j,v,K,R;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <Row title="Opt-in hover">
      <KpiGauge percent={72} caption="capacity" tip="72% of 8,200 licences" />
      <KpiBars values={READINGS} base={22} threshold={40} tip="Scans this hour" />
    </Row>,
  play: async ({
    canvasElement
  }) => {
    const chart = within(canvasElement).getAllByRole('application')[0];
    if (chart) {
      chart.focus();
      await expect(chart).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}');
    }
  }
}`,...(v=(j=r.parameters)==null?void 0:j.docs)==null?void 0:v.source},description:{story:"With a `tip` the chart answers the pointer; without one it is a picture.",...(R=(K=r.parameters)==null?void 0:K.docs)==null?void 0:R.description}}};const C=["Default","Ring","Hover"];export{n as Default,r as Hover,o as Ring,C as __namedExportsOrder,Z as default};
//# sourceMappingURL=KpiCharts.stories-Bh11jZ8e.js.map
