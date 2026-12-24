import{j as a,r as A}from"./iframe-DDTUdGha.js";import{L as ts,B as c}from"./SeriesChart-C9sGB7y6.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-CZxV476P.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";import"./kpiOptions-BD_3rz-g.js";import"./likenessParts-C-_kUIcl.js";const vs={title:"New Components/Chart/Series charts",component:ts,parameters:{layout:"padded",docs:{description:{component:["`LineChart` and `BarChart` take series of plain `{ x, y }` points and draw them in the","design system's colours, light and dark, with a legend, a hover and the right spacing.","","They are what `EChart` is **not**: `EChart` takes a raw ECharts option and expects you to","know ECharts. These take data.","","```tsx","<LineChart",'  spoken="Response time for three services over twelve hours"','  unit="ms"',"  series={rows.map((r) => ({ name: r.service, points: r.readings }))}","/>","```"].join(`
`)}}}},is=Array.from({length:13},(s,e)=>`${String((8+e)%24).padStart(2,"0")}:00`),E=(s,e)=>is.map((r,t)=>({x:r,y:Math.round(s+Math.sin(t*.9+e)*s*.22)})),ns=[{name:"Ticketing",points:E(180,0)},{name:"Asset discovery",points:E(320,1.4)},{name:"Identity",points:E(95,2.6)}],i={args:{spoken:"Response time in milliseconds for three services over twelve hours",unit:"ms",series:ns,height:320}},d={args:{...i.args,area:!0,smooth:!0}},p={args:{...i.args,zoom:!0,height:360}},m={args:{spoken:"Response time in milliseconds for ticketing",unit:"ms",series:[ns[0]??{name:"",points:[]}],area:!0}},h={args:{spoken:"Response time with an hour missing",unit:"ms",series:[{name:"Ticketing",points:E(180,0).map((s,e)=>e===6?{...s,y:null}:s)}]}},u={args:{spoken:"No services in this zone",series:[]}},cs=["Ticketing","Assets","Identity","Reporting"],o=(s,e)=>({name:s,points:cs.map((r,t)=>({x:r,y:e[t]??0}))}),g={args:{spoken:"see render",series:[]},render:()=>a.jsx(c,{spoken:"Open tickets by service, this week against last",height:300,series:[o("Last week",[40,52,18,31]),o("This week",[52,44,25,29])]})},l={args:{spoken:"see render",series:[]},render:()=>a.jsx(c,{spoken:"Open tickets by service, this week",height:300,series:[o("This week",[52,44,25,29])],tip:s=>{var e,r;return`${String(((e=s[0])==null?void 0:e.x)??"")}: ${String(((r=s[0])==null?void 0:r.y)??0)} open tickets this week`}})},k={args:{spoken:"see render",series:[]},render:()=>a.jsx(c,{spoken:"Open tickets by service, last week and this stacked",height:300,stacked:!0,series:[o("Last week",[40,52,18,31]),o("This week",[52,44,25,29])]})},y={args:{spoken:"see render",series:[]},render:()=>a.jsx(c,{spoken:"Open tickets by service",height:260,horizontal:!0,series:[o("Open",[40,52,18,31])]})},w={args:{spoken:"see render",series:[]},render:()=>a.jsx(c,{spoken:"Runs by outcome",height:260,series:[o("Succeeded",[40,52,18,31]),{...o("Failed",[4,2,9,1]),tone:"crit"}]})},ds=()=>{const[s,e]=A.useState(()=>E(180,0));return A.useEffect(()=>{const r=setInterval(()=>{e(t=>{var C;const n=t.slice(1),R=((C=t[t.length-1])==null?void 0:C.y)??180;return[...n,{x:`t${String(Date.now()%1e3)}`,y:Math.round(140+Math.random()*90+(R-180)*.3)}]})},1200);return()=>{clearInterval(r)}},[]),a.jsx(ts,{spoken:"Response time, updating as readings arrive",unit:"ms",area:!0,height:280,series:[{name:"Ticketing",points:s}]})},v={args:{spoken:"see render",series:[]},render:()=>a.jsx(ds,{})},B=(s,e)=>{const r=new Set(Array.from({length:6},(t,n)=>Math.floor(s/7*(n+1))+e));return Array.from({length:s},(t,n)=>{const R=380+Math.sin(n/s*Math.PI*4+e/100)*160,C=Math.sin(n/900)*40,as=n*7919%11-5,os=r.has(n)?420:0;return{x:n,y:Math.round(Math.max(20,R+C+as+os))}})},b={args:{spoken:"Two thousand readings",unit:"ms",height:300,series:[{name:"Ingest latency",points:B(2e3,0)}]}},f={args:{spoken:"Fifty thousand readings each for five services",unit:"ms",height:340,zoom:!0,series:Array.from({length:5},(s,e)=>({name:`Service ${String(e+1)}`,points:B(5e4,e*300)}))}},S={args:{spoken:"Two hundred and fifty thousand readings",unit:"ms",height:340,zoom:!0,series:[{name:"Ingest latency",points:B(25e4,0)}]}},T=Array.from({length:48},(s,e)=>`${String(Math.floor(e/2)).padStart(2,"0")}:${e%2===0?"00":"30"}`),N=[{name:"Created an alert",points:T.map((s,e)=>({x:s,y:Math.round(18+14*Math.sin(e/5)+e%7)}))},{name:"Absorbed",points:T.map((s,e)=>({x:s,y:Math.round(40+22*Math.cos(e/6)+e%5*2)}))}],x={args:{spoken:"Events over the last day, by outcome",series:N},render:function(){const[e,r]=A.useState([30,37]);return a.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-200",children:[a.jsxs("span",{className:"mdt-text-size-body-large mdt-text-muted-foreground","aria-live":"polite",children:[e===null?"No range picked: drag across the bars.":`Picked ${T[e[0]]??""} to ${T[e[1]]??""}`," ",e!==null&&a.jsx("button",{type:"button",className:"mdt-text-primary mdt-underline",onClick:()=>{r(null)},children:"Clear"})]}),a.jsx(c,{spoken:"Events over the last day, by outcome",series:N,stacked:!0,height:200,range:e,onRange:(t,n)=>{r([t,n])}})]})}};var M,z,I,O,j;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    spoken: 'Response time in milliseconds for three services over twelve hours',
    unit: 'ms',
    series: SERVICES,
    height: 320
  }
}`,...(I=(z=i.parameters)==null?void 0:z.docs)==null?void 0:I.source},description:{story:"Three services over twelve hours. The shape nothing else in this library could draw.",...(j=(O=i.parameters)==null?void 0:O.docs)==null?void 0:j.description}}};var $,L,_,V,H;d.parameters={...d.parameters,docs:{...($=d.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    area: true,
    smooth: true
  }
}`,...(_=(L=d.parameters)==null?void 0:L.docs)==null?void 0:_.source},description:{story:"A wash under the line, and the corners rounded.",...(H=(V=d.parameters)==null?void 0:V.docs)==null?void 0:H.description}}};var D,F,P,W,q;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    zoom: true,
    height: 360
  }
}`,...(P=(F=p.parameters)==null?void 0:F.docs)==null?void 0:P.source},description:{story:"A brush under the chart for pulling into a range.",...(q=(W=p.parameters)==null?void 0:W.docs)==null?void 0:q.description}}};var G,Q,Z,U,Y;m.parameters={...m.parameters,docs:{...(G=m.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    spoken: 'Response time in milliseconds for ticketing',
    unit: 'ms',
    series: [SERVICES[0] ?? {
      name: '',
      points: []
    }],
    area: true
  }
}`,...(Z=(Q=m.parameters)==null?void 0:Q.docs)==null?void 0:Z.source},description:{story:"One series needs no legend — the card's title already names it.",...(Y=(U=m.parameters)==null?void 0:U.docs)==null?void 0:Y.description}}};var J,K,X,ee,se;h.parameters={...h.parameters,docs:{...(J=h.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    spoken: 'Response time with an hour missing',
    unit: 'ms',
    series: [{
      name: 'Ticketing',
      points: wobble(180, 0).map((p, i) => i === 6 ? {
        ...p,
        y: null
      } : p)
    }]
  }
}`,...(X=(K=h.parameters)==null?void 0:K.docs)==null?void 0:X.source},description:{story:"A gap in the readings stays a gap: a quiet hour is not a zero.",...(se=(ee=h.parameters)==null?void 0:ee.docs)==null?void 0:se.description}}};var re,te,ne,ae,oe;u.parameters={...u.parameters,docs:{...(re=u.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    spoken: 'No services in this zone',
    series: []
  }
}`,...(ne=(te=u.parameters)==null?void 0:te.docs)==null?void 0:ne.source},description:{story:"Nothing to draw says so, rather than showing an empty pair of axes.",...(oe=(ae=u.parameters)==null?void 0:ae.docs)==null?void 0:oe.description}}};var ie,ce,de,pe,me;g.parameters={...g.parameters,docs:{...(ie=g.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service, this week against last" height={300} series={[bars('Last week', [40, 52, 18, 31]), bars('This week', [52, 44, 25, 29])]} />
}`,...(de=(ce=g.parameters)==null?void 0:ce.docs)==null?void 0:de.source},description:{story:"Counts per group, two periods side by side.",...(me=(pe=g.parameters)==null?void 0:pe.docs)==null?void 0:me.description}}};var he,ue,ge,le,ke;l.parameters={...l.parameters,docs:{...(he=l.parameters)==null?void 0:he.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service, this week" height={300} series={[bars('This week', [52, 44, 25, 29])]} tip={at => \`\${String(at[0]?.x ?? '')}: \${String(at[0]?.y ?? 0)} open tickets this week\`} />
}`,...(ge=(ue=l.parameters)==null?void 0:ue.docs)==null?void 0:ge.source},description:{story:"A hover in the caller's own words. `tip` writes it everywhere in a bar's band - on the bar and\nbeside it - so one chart reads one way (before 2.7.1 the space beside a bar kept the house line).",...(ke=(le=l.parameters)==null?void 0:le.docs)==null?void 0:ke.description}}};var ye,we,ve,be,fe;k.parameters={...k.parameters,docs:{...(ye=k.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service, last week and this stacked" height={300} stacked series={[bars('Last week', [40, 52, 18, 31]), bars('This week', [52, 44, 25, 29])]} />
}`,...(ve=(we=k.parameters)==null?void 0:we.docs)==null?void 0:ve.source},description:{story:"The same two, stacked.",...(fe=(be=k.parameters)==null?void 0:be.docs)==null?void 0:fe.description}}};var Se,xe,Ee,Ce,Te;y.parameters={...y.parameters,docs:{...(Se=y.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service" height={260} horizontal series={[bars('Open', [40, 52, 18, 31])]} />
}`,...(Ee=(xe=y.parameters)==null?void 0:xe.docs)==null?void 0:Ee.source},description:{story:"Bars running left to right, names down the side.",...(Te=(Ce=y.parameters)==null?void 0:Ce.docs)==null?void 0:Te.description}}};var Re,Ae,Be,Ne,Me;w.parameters={...w.parameters,docs:{...(Re=w.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Runs by outcome" height={260} series={[bars('Succeeded', [40, 52, 18, 31]), {
    ...bars('Failed', [4, 2, 9, 1]),
    tone: 'crit'
  }]} />
}`,...(Be=(Ae=w.parameters)==null?void 0:Ae.docs)==null?void 0:Be.source},description:{story:"A series that carries a verdict wears a status colour; identity series never borrow one.",...(Me=(Ne=w.parameters)==null?void 0:Ne.docs)==null?void 0:Me.description}}};var ze,Ie,Oe,je,$e;v.parameters={...v.parameters,docs:{...(ze=v.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <LiveFeed />
}`,...(Oe=(Ie=v.parameters)==null?void 0:Ie.docs)==null?void 0:Oe.source},description:{story:"New readings every 1.2 seconds. The chart updates through `setOption` rather than being rebuilt,\nso the line moves instead of the whole thing flashing.",...($e=(je=v.parameters)==null?void 0:je.docs)==null?void 0:$e.description}}};var Le,_e,Ve,He,De;b.parameters={...b.parameters,docs:{...(Le=b.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  args: {
    spoken: 'Two thousand readings',
    unit: 'ms',
    height: 300,
    series: [{
      name: 'Ingest latency',
      points: noisy(2000, 0)
    }]
  }
}`,...(Ve=(_e=b.parameters)==null?void 0:_e.docs)==null?void 0:Ve.source},description:{story:"2,000 readings — the last size that still draws as separate shapes.",...(De=(He=b.parameters)==null?void 0:He.docs)==null?void 0:De.description}}};var Fe,Pe,We,qe,Ge;f.parameters={...f.parameters,docs:{...(Fe=f.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  args: {
    spoken: 'Fifty thousand readings each for five services',
    unit: 'ms',
    height: 340,
    zoom: true,
    series: Array.from({
      length: 5
    }, (_, i) => ({
      name: \`Service \${String(i + 1)}\`,
      points: noisy(50_000, i * 300)
    }))
  }
}`,...(We=(Pe=f.parameters)==null?void 0:Pe.docs)==null?void 0:We.source},description:{story:"50,000 readings across five services — a quarter of a million points.",...(Ge=(qe=f.parameters)==null?void 0:qe.docs)==null?void 0:Ge.description}}};var Qe,Ze,Ue,Ye,Je;S.parameters={...S.parameters,docs:{...(Qe=S.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  args: {
    spoken: 'Two hundred and fifty thousand readings',
    unit: 'ms',
    height: 340,
    zoom: true,
    series: [{
      name: 'Ingest latency',
      points: noisy(250_000, 0)
    }]
  }
}`,...(Ue=(Ze=S.parameters)==null?void 0:Ze.docs)==null?void 0:Ue.source},description:{story:"A quarter of a million readings on one line, with a brush to pull into any part of it.",...(Je=(Ye=S.parameters)==null?void 0:Ye.docs)==null?void 0:Je.description}}};var Ke,Xe,es,ss,rs;x.parameters={...x.parameters,docs:{...(Ke=x.parameters)==null?void 0:Ke.docs,source:{originalSource:`{
  args: {
    spoken: 'Events over the last day, by outcome',
    series: EVENTS
  },
  render: function Render() {
    const [range, setRange] = useState<readonly [number, number] | null>([30, 37]);
    return <div className="mdt-flex mdt-flex-col mdt-gap-space-200">
        <span className="mdt-text-size-body-large mdt-text-muted-foreground" aria-live="polite">
          {range === null ? 'No range picked: drag across the bars.' : \`Picked \${BINS[range[0]] ?? ''} to \${BINS[range[1]] ?? ''}\`}{' '}
          {range !== null && <button type="button" className="mdt-text-primary mdt-underline" onClick={() => {
          setRange(null);
        }}>
              Clear
            </button>}
        </span>
        <BarChart spoken="Events over the last day, by outcome" series={EVENTS} stacked height={200} range={range} onRange={(from, to) => {
        setRange([from, to]);
      }} />
      </div>;
  }
}`,...(es=(Xe=x.parameters)==null?void 0:Xe.docs)==null?void 0:es.source},description:{story:"Drag across the bars to pick a stretch of them — the Events timeline, which narrows the table\nunder it to the range drawn. `range` keeps the pick on screen; Clear hands back `null`.",...(rs=(ss=x.parameters)==null?void 0:ss.docs)==null?void 0:rs.description}}};const bs=["Default","Area","Zoomable","Single","WithAGap","Empty","Bars","OwnHover","StackedBars","HorizontalBars","WithAVerdict","Live","TwoThousand","Huge","QuarterMillion","PickARange"];export{d as Area,g as Bars,i as Default,u as Empty,y as HorizontalBars,f as Huge,v as Live,l as OwnHover,x as PickARange,S as QuarterMillion,m as Single,k as StackedBars,b as TwoThousand,h as WithAGap,w as WithAVerdict,p as Zoomable,bs as __namedExportsOrder,vs as default};
//# sourceMappingURL=SeriesChart.stories-CdBDCL0r.js.map
