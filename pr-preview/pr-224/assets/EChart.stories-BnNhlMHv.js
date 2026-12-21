import{j as o}from"./iframe-C4pD6ylq.js";import{E as c}from"./EChart-C0UrO3a1.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./chartFormat-BOSPnXVm.js";const z={title:"New Components/Chart/EChart",component:c,parameters:{layout:"padded",docs:{description:{component:["An ECharts chart wearing the design system’s colours.","","Pass a plain ECharts option. The series colours, the recessive grid and axes, the","tooltip surface and the mark specs all come from the tokens — so a chart repaints","itself when the page switches between light and dark, or between chart themes,","without the caller passing anything.","","Leave `color` out of your option. Anything you set there overrides the theme."].join(`
`)}}}},p=Array.from({length:13},(e,t)=>`${String((8+t)%24).padStart(2,"0")}:00`),_=(e,t)=>p.map((j,a)=>Math.round(e+Math.sin(a*.9+t)*e*.22+a%3*4)),F=[{name:"Ticketing",base:180,seed:0},{name:"Asset discovery",base:320,seed:1.4},{name:"Identity",base:95,seed:2.6},{name:"Reporting",base:420,seed:3.9}],h={grid:{left:48,right:16,top:28,bottom:48},tooltip:{trigger:"axis"},legend:{bottom:0},xAxis:{type:"category",data:p,boundaryGap:!1},yAxis:{type:"value",name:"ms",nameTextStyle:{align:"right"}},series:F.map(e=>({name:e.name,type:"line",smooth:!0,data:_(e.base,e.seed)}))},r={args:{spoken:"Response time in milliseconds for four services over twelve hours",option:h,height:320}},H=["Ticketing","Asset discovery","Identity","Reporting","Patching","Backup","Monitoring","Automation"],s={args:{spoken:"Open tickets by service across three periods, for eight services",height:340,option:{grid:{left:56,right:16,top:16,bottom:72},tooltip:{trigger:"item"},legend:{bottom:0,type:"scroll"},xAxis:{type:"category",data:["Last week","This week","Forecast"]},yAxis:{type:"value"},series:H.map((e,t)=>({name:e,type:"bar",data:[40+t*11,52+t*9,48+t*10]}))}}},n={args:{spoken:"placeholder",option:h},render:()=>o.jsxs("div",{style:{display:"grid",gap:24},children:[o.jsxs("div",{children:[o.jsx("h3",{style:{font:"600 13px/1.4 inherit",margin:"0 0 6px"},children:"Default theme"}),o.jsx(c,{spoken:"Response time, default theme",option:h,height:260})]}),o.jsxs("div",{"data-chart-theme":"calm",children:[o.jsx("h3",{style:{font:"600 13px/1.4 inherit",margin:"0 0 6px"},children:"Calm theme — one attribute on the wrapper"}),o.jsx(c,{spoken:"Response time, calm theme",option:h,height:260})]})]})},i={args:{spoken:"Tickets raised by hour and weekday",height:300,option:{grid:{left:64,right:16,top:16,bottom:86},tooltip:{position:"top"},xAxis:{type:"category",data:p.slice(0,8),splitArea:{show:!0}},yAxis:{type:"category",data:["Mon","Tue","Wed","Thu","Fri"],splitArea:{show:!0}},visualMap:{min:0,max:40,calculable:!0,orient:"horizontal",left:"center",bottom:0},series:[{type:"heatmap",data:Array.from({length:5},(e,t)=>p.slice(0,8).map((j,a)=>[a,t,Math.round(2+(a*7+t*11)%38)])).flat(),label:{show:!1}}]}}};var l,d,m,g,u;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    spoken: 'Response time in milliseconds for four services over twelve hours',
    option: lineOption,
    height: 320
  }
}`,...(m=(d=r.parameters)==null?void 0:d.docs)==null?void 0:m.source},description:{story:`Four services over twelve hours. The shape the hand-rolled charts could not do — a shared
axis, several series, and a hover that reads every one of them at the hovered time.`,...(u=(g=r.parameters)==null?void 0:g.docs)==null?void 0:u.description}}};var y,f,x,v,w;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    spoken: 'Open tickets by service across three periods, for eight services',
    height: 340,
    option: {
      grid: {
        left: 56,
        right: 16,
        top: 16,
        bottom: 72
      },
      tooltip: {
        trigger: 'item'
      },
      legend: {
        bottom: 0,
        type: 'scroll'
      },
      xAxis: {
        type: 'category',
        data: ['Last week', 'This week', 'Forecast']
      },
      yAxis: {
        type: 'value'
      },
      series: EIGHT.map((name, i) => ({
        name,
        type: 'bar' as const,
        data: [40 + i * 11, 52 + i * 9, 48 + i * 10]
      }))
    }
  }
}`,...(x=(f=s.parameters)==null?void 0:f.docs)==null?void 0:x.source},description:{story:`All eight series colours at once — the palette's whole vocabulary on one chart, which is the
only way to see whether the eight really do stay apart from each other.

Eight is the ceiling, not a target. Most charts want three or four.`,...(w=(v=s.parameters)==null?void 0:v.docs)==null?void 0:w.description}}};var b,k,A,T,E;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    spoken: 'placeholder',
    option: lineOption
  },
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>
      <div>
        <h3 style={{
        font: '600 13px/1.4 inherit',
        margin: '0 0 6px'
      }}>Default theme</h3>
        <EChart spoken="Response time, default theme" option={lineOption} height={260} />
      </div>
      <div data-chart-theme="calm">
        <h3 style={{
        font: '600 13px/1.4 inherit',
        margin: '0 0 6px'
      }}>
          Calm theme — one attribute on the wrapper
        </h3>
        <EChart spoken="Response time, calm theme" option={lineOption} height={260} />
      </div>
    </div>
}`,...(A=(k=n.parameters)==null?void 0:k.docs)==null?void 0:A.source},description:{story:'The same chart twice: once as the page gives it, once inside a `data-chart-theme="calm"`\nwrapper. Nothing about the chart changes — the attribute above it re-points the tokens, and\nthe chart re-reads them.',...(E=(T=n.parameters)==null?void 0:T.docs)==null?void 0:E.description}}};var S,C,R,M,O;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    spoken: 'Tickets raised by hour and weekday',
    height: 300,
    option: {
      grid: {
        left: 64,
        right: 16,
        top: 16,
        bottom: 86
      },
      tooltip: {
        position: 'top'
      },
      xAxis: {
        type: 'category',
        data: HOURS.slice(0, 8),
        splitArea: {
          show: true
        }
      },
      yAxis: {
        type: 'category',
        data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        splitArea: {
          show: true
        }
      },
      visualMap: {
        min: 0,
        max: 40,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: 0
      },
      series: [{
        type: 'heatmap',
        data: Array.from({
          length: 5
        }, (_, y) => HOURS.slice(0, 8).map((_, x) => [x, y, Math.round(2 + (x * 7 + y * 11) % 38)])).flat(),
        label: {
          show: false
        }
      }]
    }
  }
}`,...(R=(C=i.parameters)==null?void 0:C.docs)==null?void 0:R.source},description:{story:"A magnitude scale rather than series colours: one measure, shaded light to dark. The colours\ncome from `chart-seq-a-1…5`, which is what a heat map is supposed to reach for.",...(O=(M=i.parameters)==null?void 0:M.docs)==null?void 0:O.description}}};const N=["Default","AllEightColours","ThemeSwitch","MagnitudeScale"];export{s as AllEightColours,r as Default,i as MagnitudeScale,n as ThemeSwitch,N as __namedExportsOrder,z as default};
//# sourceMappingURL=EChart.stories-BnNhlMHv.js.map
