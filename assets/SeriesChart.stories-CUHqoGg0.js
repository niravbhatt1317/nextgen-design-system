import{j as a,r as T}from"./iframe-C9ZM6xPi.js";import{L as Je,B as x}from"./SeriesChart-mlQD9fFi.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./EChart-Bd9pFWGN.js";import"./chartFormat-BOSPnXVm.js";import"./kpiOptions-DnpfgUtn.js";import"./likenessParts-tOj8-L0N.js";const hs={title:"New Components/Chart/Series charts",component:Je,parameters:{layout:"padded",docs:{description:{component:["`LineChart` and `BarChart` take series of plain `{ x, y }` points and draw them in the","design system's colours, light and dark, with a legend, a hover and the right spacing.","","They are what `EChart` is **not**: `EChart` takes a raw ECharts option and expects you to","know ECharts. These take data.","","```tsx","<LineChart",'  spoken="Response time for three services over twelve hours"','  unit="ms"',"  series={rows.map((r) => ({ name: r.service, points: r.readings }))}","/>","```"].join(`
`)}}}},ss=Array.from({length:13},(s,e)=>`${String((8+e)%24).padStart(2,"0")}:00`),b=(s,e)=>ss.map((n,r)=>({x:n,y:Math.round(s+Math.sin(r*.9+e)*s*.22)})),Ke=[{name:"Ticketing",points:b(180,0)},{name:"Asset discovery",points:b(320,1.4)},{name:"Identity",points:b(95,2.6)}],o={args:{spoken:"Response time in milliseconds for three services over twelve hours",unit:"ms",series:Ke,height:320}},c={args:{...o.args,area:!0,smooth:!0}},d={args:{...o.args,zoom:!0,height:360}},p={args:{spoken:"Response time in milliseconds for ticketing",unit:"ms",series:[Ke[0]??{name:"",points:[]}],area:!0}},m={args:{spoken:"Response time with an hour missing",unit:"ms",series:[{name:"Ticketing",points:b(180,0).map((s,e)=>e===6?{...s,y:null}:s)}]}},h={args:{spoken:"No services in this zone",series:[]}},rs=["Ticketing","Assets","Identity","Reporting"],i=(s,e)=>({name:s,points:rs.map((n,r)=>({x:n,y:e[r]??0}))}),u={args:{spoken:"see render",series:[]},render:()=>a.jsx(x,{spoken:"Open tickets by service, this week against last",height:300,series:[i("Last week",[40,52,18,31]),i("This week",[52,44,25,29])]})},g={args:{spoken:"see render",series:[]},render:()=>a.jsx(x,{spoken:"Open tickets by service, last week and this stacked",height:300,stacked:!0,series:[i("Last week",[40,52,18,31]),i("This week",[52,44,25,29])]})},l={args:{spoken:"see render",series:[]},render:()=>a.jsx(x,{spoken:"Open tickets by service",height:260,horizontal:!0,series:[i("Open",[40,52,18,31])]})},k={args:{spoken:"see render",series:[]},render:()=>a.jsx(x,{spoken:"Runs by outcome",height:260,series:[i("Succeeded",[40,52,18,31]),{...i("Failed",[4,2,9,1]),tone:"crit"}]})},ts=()=>{const[s,e]=T.useState(()=>b(180,0));return T.useEffect(()=>{const n=setInterval(()=>{e(r=>{var E;const t=r.slice(1),R=((E=r[r.length-1])==null?void 0:E.y)??180;return[...t,{x:`t${String(Date.now()%1e3)}`,y:Math.round(140+Math.random()*90+(R-180)*.3)}]})},1200);return()=>{clearInterval(n)}},[]),a.jsx(Je,{spoken:"Response time, updating as readings arrive",unit:"ms",area:!0,height:280,series:[{name:"Ticketing",points:s}]})},y={args:{spoken:"see render",series:[]},render:()=>a.jsx(ts,{})},A=(s,e)=>{const n=new Set(Array.from({length:6},(r,t)=>Math.floor(s/7*(t+1))+e));return Array.from({length:s},(r,t)=>{const R=380+Math.sin(t/s*Math.PI*4+e/100)*160,E=Math.sin(t/900)*40,Xe=t*7919%11-5,es=n.has(t)?420:0;return{x:t,y:Math.round(Math.max(20,R+E+Xe+es))}})},f={args:{spoken:"Two thousand readings",unit:"ms",height:300,series:[{name:"Ingest latency",points:A(2e3,0)}]}},v={args:{spoken:"Fifty thousand readings each for five services",unit:"ms",height:340,zoom:!0,series:Array.from({length:5},(s,e)=>({name:`Service ${String(e+1)}`,points:A(5e4,e*300)}))}},w={args:{spoken:"Two hundred and fifty thousand readings",unit:"ms",height:340,zoom:!0,series:[{name:"Ingest latency",points:A(25e4,0)}]}},C=Array.from({length:48},(s,e)=>`${String(Math.floor(e/2)).padStart(2,"0")}:${e%2===0?"00":"30"}`),B=[{name:"Created an alert",points:C.map((s,e)=>({x:s,y:Math.round(18+14*Math.sin(e/5)+e%7)}))},{name:"Absorbed",points:C.map((s,e)=>({x:s,y:Math.round(40+22*Math.cos(e/6)+e%5*2)}))}],S={args:{spoken:"Events over the last day, by outcome",series:B},render:function(){const[e,n]=T.useState([30,37]);return a.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-2",children:[a.jsxs("span",{className:"mdt-text-sm mdt-text-muted-foreground","aria-live":"polite",children:[e===null?"No range picked: drag across the bars.":`Picked ${C[e[0]]??""} to ${C[e[1]]??""}`," ",e!==null&&a.jsx("button",{type:"button",className:"mdt-text-primary mdt-underline",onClick:()=>{n(null)},children:"Clear"})]}),a.jsx(x,{spoken:"Events over the last day, by outcome",series:B,stacked:!0,height:200,range:e,onRange:(r,t)=>{n([r,t])}})]})}};var N,M,I,j,z;o.parameters={...o.parameters,docs:{...(N=o.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    spoken: 'Response time in milliseconds for three services over twelve hours',
    unit: 'ms',
    series: SERVICES,
    height: 320
  }
}`,...(I=(M=o.parameters)==null?void 0:M.docs)==null?void 0:I.source},description:{story:"Three services over twelve hours. The shape nothing else in this library could draw.",...(z=(j=o.parameters)==null?void 0:j.docs)==null?void 0:z.description}}};var L,O,_,$,V;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    area: true,
    smooth: true
  }
}`,...(_=(O=c.parameters)==null?void 0:O.docs)==null?void 0:_.source},description:{story:"A wash under the line, and the corners rounded.",...(V=($=c.parameters)==null?void 0:$.docs)==null?void 0:V.description}}};var D,F,P,H,W;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    zoom: true,
    height: 360
  }
}`,...(P=(F=d.parameters)==null?void 0:F.docs)==null?void 0:P.source},description:{story:"A brush under the chart for pulling into a range.",...(W=(H=d.parameters)==null?void 0:H.docs)==null?void 0:W.description}}};var q,G,Q,Z,U;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    spoken: 'Response time in milliseconds for ticketing',
    unit: 'ms',
    series: [SERVICES[0] ?? {
      name: '',
      points: []
    }],
    area: true
  }
}`,...(Q=(G=p.parameters)==null?void 0:G.docs)==null?void 0:Q.source},description:{story:"One series needs no legend — the card's title already names it.",...(U=(Z=p.parameters)==null?void 0:Z.docs)==null?void 0:U.description}}};var Y,J,K,X,ee;m.parameters={...m.parameters,docs:{...(Y=m.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(K=(J=m.parameters)==null?void 0:J.docs)==null?void 0:K.source},description:{story:"A gap in the readings stays a gap: a quiet hour is not a zero.",...(ee=(X=m.parameters)==null?void 0:X.docs)==null?void 0:ee.description}}};var se,re,te,ne,ae;h.parameters={...h.parameters,docs:{...(se=h.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    spoken: 'No services in this zone',
    series: []
  }
}`,...(te=(re=h.parameters)==null?void 0:re.docs)==null?void 0:te.source},description:{story:"Nothing to draw says so, rather than showing an empty pair of axes.",...(ae=(ne=h.parameters)==null?void 0:ne.docs)==null?void 0:ae.description}}};var oe,ie,ce,de,pe;u.parameters={...u.parameters,docs:{...(oe=u.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service, this week against last" height={300} series={[bars('Last week', [40, 52, 18, 31]), bars('This week', [52, 44, 25, 29])]} />
}`,...(ce=(ie=u.parameters)==null?void 0:ie.docs)==null?void 0:ce.source},description:{story:"Counts per group, two periods side by side.",...(pe=(de=u.parameters)==null?void 0:de.docs)==null?void 0:pe.description}}};var me,he,ue,ge,le;g.parameters={...g.parameters,docs:{...(me=g.parameters)==null?void 0:me.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service, last week and this stacked" height={300} stacked series={[bars('Last week', [40, 52, 18, 31]), bars('This week', [52, 44, 25, 29])]} />
}`,...(ue=(he=g.parameters)==null?void 0:he.docs)==null?void 0:ue.source},description:{story:"The same two, stacked.",...(le=(ge=g.parameters)==null?void 0:ge.docs)==null?void 0:le.description}}};var ke,ye,fe,ve,we;l.parameters={...l.parameters,docs:{...(ke=l.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service" height={260} horizontal series={[bars('Open', [40, 52, 18, 31])]} />
}`,...(fe=(ye=l.parameters)==null?void 0:ye.docs)==null?void 0:fe.source},description:{story:"Bars running left to right, names down the side.",...(we=(ve=l.parameters)==null?void 0:ve.docs)==null?void 0:we.description}}};var Se,be,xe,Ee,Ce;k.parameters={...k.parameters,docs:{...(Se=k.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Runs by outcome" height={260} series={[bars('Succeeded', [40, 52, 18, 31]), {
    ...bars('Failed', [4, 2, 9, 1]),
    tone: 'crit'
  }]} />
}`,...(xe=(be=k.parameters)==null?void 0:be.docs)==null?void 0:xe.source},description:{story:"A series that carries a verdict wears a status colour; identity series never borrow one.",...(Ce=(Ee=k.parameters)==null?void 0:Ee.docs)==null?void 0:Ce.description}}};var Re,Te,Ae,Be,Ne;y.parameters={...y.parameters,docs:{...(Re=y.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <LiveFeed />
}`,...(Ae=(Te=y.parameters)==null?void 0:Te.docs)==null?void 0:Ae.source},description:{story:"New readings every 1.2 seconds. The chart updates through `setOption` rather than being rebuilt,\nso the line moves instead of the whole thing flashing.",...(Ne=(Be=y.parameters)==null?void 0:Be.docs)==null?void 0:Ne.description}}};var Me,Ie,je,ze,Le;f.parameters={...f.parameters,docs:{...(Me=f.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  args: {
    spoken: 'Two thousand readings',
    unit: 'ms',
    height: 300,
    series: [{
      name: 'Ingest latency',
      points: noisy(2000, 0)
    }]
  }
}`,...(je=(Ie=f.parameters)==null?void 0:Ie.docs)==null?void 0:je.source},description:{story:"2,000 readings — the last size that still draws as separate shapes.",...(Le=(ze=f.parameters)==null?void 0:ze.docs)==null?void 0:Le.description}}};var Oe,_e,$e,Ve,De;v.parameters={...v.parameters,docs:{...(Oe=v.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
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
}`,...($e=(_e=v.parameters)==null?void 0:_e.docs)==null?void 0:$e.source},description:{story:"50,000 readings across five services — a quarter of a million points.",...(De=(Ve=v.parameters)==null?void 0:Ve.docs)==null?void 0:De.description}}};var Fe,Pe,He,We,qe;w.parameters={...w.parameters,docs:{...(Fe=w.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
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
}`,...(He=(Pe=w.parameters)==null?void 0:Pe.docs)==null?void 0:He.source},description:{story:"A quarter of a million readings on one line, with a brush to pull into any part of it.",...(qe=(We=w.parameters)==null?void 0:We.docs)==null?void 0:qe.description}}};var Ge,Qe,Ze,Ue,Ye;S.parameters={...S.parameters,docs:{...(Ge=S.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  args: {
    spoken: 'Events over the last day, by outcome',
    series: EVENTS
  },
  render: function Render() {
    const [range, setRange] = useState<readonly [number, number] | null>([30, 37]);
    return <div className="mdt-flex mdt-flex-col mdt-gap-2">
        <span className="mdt-text-sm mdt-text-muted-foreground" aria-live="polite">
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
}`,...(Ze=(Qe=S.parameters)==null?void 0:Qe.docs)==null?void 0:Ze.source},description:{story:"Drag across the bars to pick a stretch of them — the Events timeline, which narrows the table\nunder it to the range drawn. `range` keeps the pick on screen; Clear hands back `null`.",...(Ye=(Ue=S.parameters)==null?void 0:Ue.docs)==null?void 0:Ye.description}}};const us=["Default","Area","Zoomable","Single","WithAGap","Empty","Bars","StackedBars","HorizontalBars","WithAVerdict","Live","TwoThousand","Huge","QuarterMillion","PickARange"];export{c as Area,u as Bars,o as Default,h as Empty,l as HorizontalBars,v as Huge,y as Live,S as PickARange,w as QuarterMillion,p as Single,g as StackedBars,f as TwoThousand,m as WithAGap,k as WithAVerdict,d as Zoomable,us as __namedExportsOrder,hs as default};
//# sourceMappingURL=SeriesChart.stories-CUHqoGg0.js.map
