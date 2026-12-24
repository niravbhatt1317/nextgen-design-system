import{j as e}from"./iframe-DDTUdGha.js";import{B as v}from"./BarList-Bxr6DhKG.js";import{C as b}from"./ColumnChart-Df55e4yE.js";import{H as f}from"./Histogram-_MR-JYBR.js";import{K as s,a as w}from"./KpiCharts-uTdtzK2T.js";import{L as S,B as k}from"./SeriesChart-C9sGB7y6.js";import{S as j}from"./StackedBars-Ch2eLWp0.js";import{S as i}from"./SegmentGauge-DDcHNjr6.js";import{S as l}from"./Sparkline-DLg-WQYM.js";import{S as P}from"./StatusBlocks-DMmIcjSE.js";import{T as C}from"./TrendLine-Du78wZ2h.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-CZxV476P.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";import"./likenessParts-C-_kUIcl.js";/* empty css              */import"./histogramBins-OHNSSTtg.js";import"./kpiOptions-BD_3rz-g.js";/* empty css                */import"./stackedScale-BNhN7J5K.js";import"./Card-iCymFS1O.js";import"./index-DXAUsCas.js";import"./index-C6xV686X.js";import"./Text-C8zVa48f.js";import"./Icon-BnwOhrHh.js";const ee={title:"New Components/Chart/Renderer",parameters:{layout:"padded",docs:{description:{component:['Every chart takes `renderer: "svg" | "canvas"` and hands it to ECharts.',"","- **`svg`** (the default) draws a node per mark: crisp at any zoom and in print, and","  inspectable in the browser.","- **`canvas`** draws one bitmap: much faster once a chart holds thousands of marks,","  and what a PNG export wants. It goes soft if the page is scaled after it draws.","","`LineChart` and `BarChart` choose for themselves when left alone — SVG up to `LARGE`","readings, canvas past it. Naming a renderer overrides that."].join(`
`)}}},args:{renderer:"svg"},argTypes:{renderer:{control:"inline-radio",options:["svg","canvas"]}}},d=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],m=[{name:"Ticketing",points:d.map((a,t)=>({x:a,y:120+t*37%90}))},{name:"Assets",points:d.map((a,t)=>({x:a,y:80+t*53%70}))}],y=Array.from({length:12},(a,t)=>({t,v:96+t*7%4})),p=Array.from({length:48},(a,t)=>Math.round(30+9*Math.sin(t/4))),r=({name:a,children:t})=>e.jsxs("section",{className:"mdt-flex mdt-flex-col mdt-gap-space-200 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-400",children:[e.jsx("h3",{className:"mdt-text-size-body-large mdt-font-medium mdt-text-foreground",children:a}),t]}),n={render:({renderer:a})=>e.jsxs("div",{className:"mdt-grid mdt-grid-cols-2 mdt-gap-space-400",children:[e.jsx(r,{name:"LineChart",children:e.jsx(S,{series:m,spoken:"Response time, two services",unit:"ms",renderer:a})}),e.jsx(r,{name:"BarChart",children:e.jsx(k,{series:m,spoken:"Open tickets, two services",renderer:a})}),e.jsx(r,{name:"TrendLine",children:e.jsx(C,{points:y,lo:90,hi:100,tip:t=>`${String(t.t)}:00 · ${String(t.v)}%`,axis:["12h ago","6h ago","Now"],renderer:a})}),e.jsx(r,{name:"ColumnChart",children:e.jsx(b,{cols:[{label:"<1h",n:12,tip:"<1h · 12 agents"},{label:"1–6h",n:4,tip:"1–6h · 4 agents"},{label:"6–24h",n:2,tip:"6–24h · 2 agents",tone:"crit"}],renderer:a})}),e.jsx(r,{name:"BarList",children:e.jsx(v,{rows:[{label:"Linux",n:412,tip:"Linux · 412 agents"},{label:"Windows",n:230,tip:"Windows · 230 agents"},{label:"macOS",n:41,tip:"macOS · 41 agents"}],renderer:a})}),e.jsx(r,{name:"StatusBlocks",children:e.jsx(P,{blocks:Array.from({length:24},(t,o)=>({label:`${String(o)}:00`,value:95+o%5})),axis:["24h ago","12h ago","Now"],label:"Agents sending data, the last 24 hours",renderer:a})}),e.jsx(r,{name:"Histogram",children:e.jsx(f,{vals:[1,2,2,3,4,4,4,5,6,8,9,11],budget:10,unit:"%",renderer:a})}),e.jsx(r,{name:"KpiGauge and KpiBars",children:e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-600",children:[e.jsx(s,{percent:72,caption:"capacity",target:80,renderer:a}),e.jsx(s,{percent:96,shape:"ring",renderer:a}),e.jsx(s,{percent:98.5,shape:"zones",min:90,zones:[{from:90,to:96,tone:"crit",word:"Low"},{from:96,to:98,tone:"warn",word:"Below target"},{from:98,to:100,tone:"good",word:"On target"}],renderer:a}),e.jsx(w,{values:[56,44,32,38,26,34],base:22,threshold:40,renderer:a})]})}),e.jsx(r,{name:"Sparkline",children:e.jsxs("div",{className:"mdt-flex mdt-items-end mdt-gap-space-600",children:[e.jsx("div",{className:"mdt-w-32",children:e.jsx(l,{label:"CPU",unit:"%",points:p,tone:"warn",renderer:a})}),e.jsx(l,{size:"kpi",label:"Queue",points:p,threshold:40,dot:!0,renderer:a})]})}),e.jsx(r,{name:"SegmentGauge",children:e.jsxs("div",{className:"mdt-flex mdt-items-end mdt-gap-space-600",children:[e.jsx(i,{label:"Space",limit:85,ends:["Empty","Full"],figure:"Fits",figureTone:"good",parts:[{value:52,label:"In use now",tone:"quiet"},{value:14,label:"Its work",tone:"good",stand:!0}],renderer:a}),e.jsx(i,{label:"Troubleshooting budget",size:"panel",max:2048,figure:"332",caption:"of 2,048 MB",parts:[{value:230,label:"Log slice"},{value:102,label:"Flare"}],renderer:a})]})}),e.jsx("div",{className:"mdt-col-span-2",children:e.jsx(j,{title:"Module health",series:[{key:"ok",label:"Running",tone:"good"},{key:"crash",label:"Crashing",tone:"crit"}],rows:[{id:"metrics",name:"Metrics",total:2114,values:{ok:2074,crash:40}},{id:"logs",name:"Logs",total:1980,values:{ok:1968,crash:12}}],unit:{one:"agent",many:"agents"},onPick:()=>{},renderer:a})})]})};var c,g,h,u,x;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: ({
    renderer
  }) => <div className="mdt-grid mdt-grid-cols-2 mdt-gap-space-400">
      <Panel name="LineChart">
        <LineChart series={SERIES} spoken="Response time, two services" unit="ms" renderer={renderer} />
      </Panel>
      <Panel name="BarChart">
        <BarChart series={SERIES} spoken="Open tickets, two services" renderer={renderer} />
      </Panel>
      <Panel name="TrendLine">
        <TrendLine points={TREND} lo={90} hi={100} tip={p => \`\${String(p.t)}:00 · \${String(p.v)}%\`} axis={['12h ago', '6h ago', 'Now']} renderer={renderer} />
      </Panel>
      <Panel name="ColumnChart">
        <ColumnChart cols={[{
        label: '<1h',
        n: 12,
        tip: '<1h · 12 agents'
      }, {
        label: '1–6h',
        n: 4,
        tip: '1–6h · 4 agents'
      }, {
        label: '6–24h',
        n: 2,
        tip: '6–24h · 2 agents',
        tone: 'crit'
      }]} renderer={renderer} />
      </Panel>
      <Panel name="BarList">
        <BarList rows={[{
        label: 'Linux',
        n: 412,
        tip: 'Linux · 412 agents'
      }, {
        label: 'Windows',
        n: 230,
        tip: 'Windows · 230 agents'
      }, {
        label: 'macOS',
        n: 41,
        tip: 'macOS · 41 agents'
      }]} renderer={renderer} />
      </Panel>
      <Panel name="StatusBlocks">
        <StatusBlocks blocks={Array.from({
        length: 24
      }, (_, i) => ({
        label: \`\${String(i)}:00\`,
        value: 95 + i % 5
      }))} axis={['24h ago', '12h ago', 'Now']} label="Agents sending data, the last 24 hours" renderer={renderer} />
      </Panel>
      <Panel name="Histogram">
        <Histogram vals={[1, 2, 2, 3, 4, 4, 4, 5, 6, 8, 9, 11]} budget={10} unit="%" renderer={renderer} />
      </Panel>
      <Panel name="KpiGauge and KpiBars">
        <div className="mdt-flex mdt-items-center mdt-gap-space-600">
          <KpiGauge percent={72} caption="capacity" target={80} renderer={renderer} />
          <KpiGauge percent={96} shape="ring" renderer={renderer} />
          <KpiGauge percent={98.5} shape="zones" min={90} zones={[{
          from: 90,
          to: 96,
          tone: 'crit',
          word: 'Low'
        }, {
          from: 96,
          to: 98,
          tone: 'warn',
          word: 'Below target'
        }, {
          from: 98,
          to: 100,
          tone: 'good',
          word: 'On target'
        }]} renderer={renderer} />
          <KpiBars values={[56, 44, 32, 38, 26, 34]} base={22} threshold={40} renderer={renderer} />
        </div>
      </Panel>
      <Panel name="Sparkline">
        <div className="mdt-flex mdt-items-end mdt-gap-space-600">
          <div className="mdt-w-32">
            <Sparkline label="CPU" unit="%" points={SPARK} tone="warn" renderer={renderer} />
          </div>
          <Sparkline size="kpi" label="Queue" points={SPARK} threshold={40} dot renderer={renderer} />
        </div>
      </Panel>
      <Panel name="SegmentGauge">
        <div className="mdt-flex mdt-items-end mdt-gap-space-600">
          <SegmentGauge label="Space" limit={85} ends={['Empty', 'Full']} figure="Fits" figureTone="good" parts={[{
          value: 52,
          label: 'In use now',
          tone: 'quiet'
        }, {
          value: 14,
          label: 'Its work',
          tone: 'good',
          stand: true
        }]} renderer={renderer} />
          <SegmentGauge label="Troubleshooting budget" size="panel" max={2048} figure="332" caption="of 2,048 MB" parts={[{
          value: 230,
          label: 'Log slice'
        }, {
          value: 102,
          label: 'Flare'
        }]} renderer={renderer} />
        </div>
      </Panel>
      <div className="mdt-col-span-2">
        <StackedBars title="Module health" series={[{
        key: 'ok',
        label: 'Running',
        tone: 'good'
      }, {
        key: 'crash',
        label: 'Crashing',
        tone: 'crit'
      }]} rows={[{
        id: 'metrics',
        name: 'Metrics',
        total: 2114,
        values: {
          ok: 2074,
          crash: 40
        }
      }, {
        id: 'logs',
        name: 'Logs',
        total: 1980,
        values: {
          ok: 1968,
          crash: 12
        }
      }]} unit={{
        one: 'agent',
        many: 'agents'
      }} onPick={() => undefined} renderer={renderer} />
      </div>
    </div>
}`,...(h=(g=n.parameters)==null?void 0:g.docs)==null?void 0:h.source},description:{story:"All twelve charts, each drawn by the renderer the control names.",...(x=(u=n.parameters)==null?void 0:u.docs)==null?void 0:x.description}}};const ae=["EveryChart"];export{n as EveryChart,ae as __namedExportsOrder,ee as default};
//# sourceMappingURL=ChartRenderer.stories-e745tty7.js.map
