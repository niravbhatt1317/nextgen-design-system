import{j as e}from"./iframe-D7xYNyqR.js";import{B as g}from"./BarList-CenMAjYa.js";import{C as u}from"./ColumnChart-B_A1ZER2.js";import{H as x}from"./Histogram-BU52iCR7.js";import{K as s,a as v}from"./KpiCharts-DYCbQdoa.js";import{L as w,B as f}from"./SeriesChart-Deu3xVYx.js";import{S as b}from"./StackedBars-Bjc4QUsJ.js";import{S as k}from"./StatusBlocks-DkjyWlPy.js";import{T as S}from"./TrendLine-DVaV20DI.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./EChart-CS8BukD8.js";import"./chartFormat-BOSPnXVm.js";import"./likenessParts-BjJllO8P.js";/* empty css              */import"./histogramBins-OHNSSTtg.js";/* empty css                */import"./stackedScale-BNhN7J5K.js";import"./Card-CJ5pQKv2.js";import"./index-ChEho857.js";import"./index-C6xV686X.js";import"./Icon-1d-rt_AS.js";const V={title:"New Components/Chart/Renderer",parameters:{layout:"padded",docs:{description:{component:['Every chart takes `renderer: "svg" | "canvas"` and hands it to ECharts.',"","- **`svg`** (the default) draws a node per mark: crisp at any zoom and in print, and","  inspectable in the browser.","- **`canvas`** draws one bitmap: much faster once a chart holds thousands of marks,","  and what a PNG export wants. It goes soft if the page is scaled after it draws.","","`LineChart` and `BarChart` choose for themselves when left alone — SVG up to `LARGE`","readings, canvas past it. Naming a renderer overrides that."].join(`
`)}}},args:{renderer:"svg"},argTypes:{renderer:{control:"inline-radio",options:["svg","canvas"]}}},i=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],d=[{name:"Ticketing",points:i.map((a,r)=>({x:a,y:120+r*37%90}))},{name:"Assets",points:i.map((a,r)=>({x:a,y:80+r*53%70}))}],j=Array.from({length:12},(a,r)=>({t:r,v:96+r*7%4})),t=({name:a,children:r})=>e.jsxs("section",{className:"mdt-flex mdt-flex-col mdt-gap-2 mdt-rounded-md mdt-border mdt-border-border mdt-p-4",children:[e.jsx("h3",{className:"mdt-text-sm mdt-font-medium mdt-text-foreground",children:a}),r]}),n={render:({renderer:a})=>e.jsxs("div",{className:"mdt-grid mdt-grid-cols-2 mdt-gap-4",children:[e.jsx(t,{name:"LineChart",children:e.jsx(w,{series:d,spoken:"Response time, two services",unit:"ms",renderer:a})}),e.jsx(t,{name:"BarChart",children:e.jsx(f,{series:d,spoken:"Open tickets, two services",renderer:a})}),e.jsx(t,{name:"TrendLine",children:e.jsx(S,{points:j,lo:90,hi:100,tip:r=>`${String(r.t)}:00 · ${String(r.v)}%`,axis:["12h ago","6h ago","Now"],renderer:a})}),e.jsx(t,{name:"ColumnChart",children:e.jsx(u,{cols:[{label:"<1h",n:12,tip:"<1h · 12 agents"},{label:"1–6h",n:4,tip:"1–6h · 4 agents"},{label:"6–24h",n:2,tip:"6–24h · 2 agents",tone:"crit"}],renderer:a})}),e.jsx(t,{name:"BarList",children:e.jsx(g,{rows:[{label:"Linux",n:412,tip:"Linux · 412 agents"},{label:"Windows",n:230,tip:"Windows · 230 agents"},{label:"macOS",n:41,tip:"macOS · 41 agents"}],renderer:a})}),e.jsx(t,{name:"StatusBlocks",children:e.jsx(k,{blocks:Array.from({length:24},(r,o)=>({label:`${String(o)}:00`,value:95+o%5})),axis:["24h ago","12h ago","Now"],label:"Agents sending data, the last 24 hours",renderer:a})}),e.jsx(t,{name:"Histogram",children:e.jsx(x,{vals:[1,2,2,3,4,4,4,5,6,8,9,11],budget:10,unit:"%",renderer:a})}),e.jsx(t,{name:"KpiGauge and KpiBars",children:e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-6",children:[e.jsx(s,{percent:72,caption:"capacity",target:80,renderer:a}),e.jsx(s,{percent:96,shape:"ring",renderer:a}),e.jsx(s,{percent:98.5,shape:"zones",min:90,zones:[{from:90,to:96,tone:"crit",word:"Low"},{from:96,to:98,tone:"warn",word:"Below target"},{from:98,to:100,tone:"good",word:"On target"}],renderer:a}),e.jsx(v,{values:[56,44,32,38,26,34],base:22,threshold:40,renderer:a})]})}),e.jsx("div",{className:"mdt-col-span-2",children:e.jsx(b,{title:"Module health",series:[{key:"ok",label:"Running",tone:"good"},{key:"crash",label:"Crashing",tone:"crit"}],rows:[{id:"metrics",name:"Metrics",total:2114,values:{ok:2074,crash:40}},{id:"logs",name:"Logs",total:1980,values:{ok:1968,crash:12}}],unit:{one:"agent",many:"agents"},onPick:()=>{},renderer:a})})]})};var l,m,c,p,h;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: ({
    renderer
  }) => <div className="mdt-grid mdt-grid-cols-2 mdt-gap-4">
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
        <div className="mdt-flex mdt-items-center mdt-gap-6">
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
}`,...(c=(m=n.parameters)==null?void 0:m.docs)==null?void 0:c.source},description:{story:"All ten charts, each drawn by the renderer the control names.",...(h=(p=n.parameters)==null?void 0:p.docs)==null?void 0:h.description}}};const Y=["EveryChart"];export{n as EveryChart,Y as __namedExportsOrder,V as default};
//# sourceMappingURL=ChartRenderer.stories-D6PRVfbi.js.map
