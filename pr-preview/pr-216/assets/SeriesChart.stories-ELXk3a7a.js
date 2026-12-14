import{j as i,r as A}from"./iframe-7wFnotyn.js";import{L as $e,B as T}from"./SeriesChart-D9ccRXpB.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./EChart-DiDmf6oD.js";import"./chartFormat-BOSPnXVm.js";const rs={title:"New Components/Chart/Series charts",component:$e,parameters:{layout:"padded",docs:{description:{component:["`LineChart` and `BarChart` take series of plain `{ x, y }` points and draw them in the","design system's colours, light and dark, with a legend, a hover and the right spacing.","","They are what `EChart` is **not**: `EChart` takes a raw ECharts option and expects you to","know ECharts. These take data.","","```tsx","<LineChart",'  spoken="Response time for three services over twelve hours"','  unit="ms"',"  series={rows.map((r) => ({ name: r.service, points: r.readings }))}","/>","```"].join(`
`)}}}},Qe=Array.from({length:13},(e,s)=>`${String((8+s)%24).padStart(2,"0")}:00`),S=(e,s)=>Qe.map((n,r)=>({x:n,y:Math.round(e+Math.sin(r*.9+s)*e*.22)})),qe=[{name:"Ticketing",points:S(180,0)},{name:"Asset discovery",points:S(320,1.4)},{name:"Identity",points:S(95,2.6)}],a={args:{spoken:"Response time in milliseconds for three services over twelve hours",unit:"ms",series:qe,height:320}},c={args:{...a.args,area:!0,smooth:!0}},p={args:{...a.args,zoom:!0,height:360}},d={args:{spoken:"Response time in milliseconds for ticketing",unit:"ms",series:[qe[0]??{name:"",points:[]}],area:!0}},m={args:{spoken:"Response time with an hour missing",unit:"ms",series:[{name:"Ticketing",points:S(180,0).map((e,s)=>s===6?{...e,y:null}:e)}]}},h={args:{spoken:"No services in this zone",series:[]}},Ze=["Ticketing","Assets","Identity","Reporting"],o=(e,s)=>({name:e,points:Ze.map((n,r)=>({x:n,y:s[r]??0}))}),u={args:{spoken:"see render",series:[]},render:()=>i.jsx(T,{spoken:"Open tickets by service, this week against last",height:300,series:[o("Last week",[40,52,18,31]),o("This week",[52,44,25,29])]})},g={args:{spoken:"see render",series:[]},render:()=>i.jsx(T,{spoken:"Open tickets by service, last week and this stacked",height:300,stacked:!0,series:[o("Last week",[40,52,18,31]),o("This week",[52,44,25,29])]})},l={args:{spoken:"see render",series:[]},render:()=>i.jsx(T,{spoken:"Open tickets by service",height:260,horizontal:!0,series:[o("Open",[40,52,18,31])]})},k={args:{spoken:"see render",series:[]},render:()=>i.jsx(T,{spoken:"Runs by outcome",height:260,series:[o("Succeeded",[40,52,18,31]),{...o("Failed",[4,2,9,1]),tone:"crit"}]})},Ue=()=>{const[e,s]=A.useState(()=>S(180,0));return A.useEffect(()=>{const n=setInterval(()=>{s(r=>{var b;const t=r.slice(1),x=((b=r[r.length-1])==null?void 0:b.y)??180;return[...t,{x:`t${String(Date.now()%1e3)}`,y:Math.round(140+Math.random()*90+(x-180)*.3)}]})},1200);return()=>{clearInterval(n)}},[]),i.jsx($e,{spoken:"Response time, updating as readings arrive",unit:"ms",area:!0,height:280,series:[{name:"Ticketing",points:e}]})},y={args:{spoken:"see render",series:[]},render:()=>i.jsx(Ue,{})},C=(e,s)=>{const n=new Set(Array.from({length:6},(r,t)=>Math.floor(e/7*(t+1))+s));return Array.from({length:e},(r,t)=>{const x=380+Math.sin(t/e*Math.PI*4+s/100)*160,b=Math.sin(t/900)*40,Ge=t*7919%11-5,Pe=n.has(t)?420:0;return{x:t,y:Math.round(Math.max(20,x+b+Ge+Pe))}})},w={args:{spoken:"Two thousand readings",unit:"ms",height:300,series:[{name:"Ingest latency",points:C(2e3,0)}]}},f={args:{spoken:"Fifty thousand readings each for five services",unit:"ms",height:340,zoom:!0,series:Array.from({length:5},(e,s)=>({name:`Service ${String(s+1)}`,points:C(5e4,s*300)}))}},v={args:{spoken:"Two hundred and fifty thousand readings",unit:"ms",height:340,zoom:!0,series:[{name:"Ingest latency",points:C(25e4,0)}]}};var E,R,B,z,I;a.parameters={...a.parameters,docs:{...(E=a.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    spoken: 'Response time in milliseconds for three services over twelve hours',
    unit: 'ms',
    series: SERVICES,
    height: 320
  }
}`,...(B=(R=a.parameters)==null?void 0:R.docs)==null?void 0:B.source},description:{story:"Three services over twelve hours. The shape nothing else in this library could draw.",...(I=(z=a.parameters)==null?void 0:z.docs)==null?void 0:I.description}}};var L,M,O,j,_;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    area: true,
    smooth: true
  }
}`,...(O=(M=c.parameters)==null?void 0:M.docs)==null?void 0:O.source},description:{story:"A wash under the line, and the corners rounded.",...(_=(j=c.parameters)==null?void 0:j.docs)==null?void 0:_.description}}};var F,V,D,H,N;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    zoom: true,
    height: 360
  }
}`,...(D=(V=p.parameters)==null?void 0:V.docs)==null?void 0:D.source},description:{story:"A brush under the chart for pulling into a range.",...(N=(H=p.parameters)==null?void 0:H.docs)==null?void 0:N.description}}};var W,$,q,G,P;d.parameters={...d.parameters,docs:{...(W=d.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    spoken: 'Response time in milliseconds for ticketing',
    unit: 'ms',
    series: [SERVICES[0] ?? {
      name: '',
      points: []
    }],
    area: true
  }
}`,...(q=($=d.parameters)==null?void 0:$.docs)==null?void 0:q.source},description:{story:"One series needs no legend — the card's title already names it.",...(P=(G=d.parameters)==null?void 0:G.docs)==null?void 0:P.description}}};var Q,Z,U,Y,J;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(U=(Z=m.parameters)==null?void 0:Z.docs)==null?void 0:U.source},description:{story:"A gap in the readings stays a gap: a quiet hour is not a zero.",...(J=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:J.description}}};var K,X,ee,se,re;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    spoken: 'No services in this zone',
    series: []
  }
}`,...(ee=(X=h.parameters)==null?void 0:X.docs)==null?void 0:ee.source},description:{story:"Nothing to draw says so, rather than showing an empty pair of axes.",...(re=(se=h.parameters)==null?void 0:se.docs)==null?void 0:re.description}}};var te,ne,ae,oe,ie;u.parameters={...u.parameters,docs:{...(te=u.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service, this week against last" height={300} series={[bars('Last week', [40, 52, 18, 31]), bars('This week', [52, 44, 25, 29])]} />
}`,...(ae=(ne=u.parameters)==null?void 0:ne.docs)==null?void 0:ae.source},description:{story:"Counts per group, two periods side by side.",...(ie=(oe=u.parameters)==null?void 0:oe.docs)==null?void 0:ie.description}}};var ce,pe,de,me,he;g.parameters={...g.parameters,docs:{...(ce=g.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service, last week and this stacked" height={300} stacked series={[bars('Last week', [40, 52, 18, 31]), bars('This week', [52, 44, 25, 29])]} />
}`,...(de=(pe=g.parameters)==null?void 0:pe.docs)==null?void 0:de.source},description:{story:"The same two, stacked.",...(he=(me=g.parameters)==null?void 0:me.docs)==null?void 0:he.description}}};var ue,ge,le,ke,ye;l.parameters={...l.parameters,docs:{...(ue=l.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Open tickets by service" height={260} horizontal series={[bars('Open', [40, 52, 18, 31])]} />
}`,...(le=(ge=l.parameters)==null?void 0:ge.docs)==null?void 0:le.source},description:{story:"Bars running left to right, names down the side.",...(ye=(ke=l.parameters)==null?void 0:ke.docs)==null?void 0:ye.description}}};var we,fe,ve,Se,be;k.parameters={...k.parameters,docs:{...(we=k.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <BarChart spoken="Runs by outcome" height={260} series={[bars('Succeeded', [40, 52, 18, 31]), {
    ...bars('Failed', [4, 2, 9, 1]),
    tone: 'crit'
  }]} />
}`,...(ve=(fe=k.parameters)==null?void 0:fe.docs)==null?void 0:ve.source},description:{story:"A series that carries a verdict wears a status colour; identity series never borrow one.",...(be=(Se=k.parameters)==null?void 0:Se.docs)==null?void 0:be.description}}};var Te,xe,Ce,Ae,Ee;y.parameters={...y.parameters,docs:{...(Te=y.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  args: {
    spoken: 'see render',
    series: []
  },
  render: () => <LiveFeed />
}`,...(Ce=(xe=y.parameters)==null?void 0:xe.docs)==null?void 0:Ce.source},description:{story:"New readings every 1.2 seconds. The chart updates through `setOption` rather than being rebuilt,\nso the line moves instead of the whole thing flashing.",...(Ee=(Ae=y.parameters)==null?void 0:Ae.docs)==null?void 0:Ee.description}}};var Re,Be,ze,Ie,Le;w.parameters={...w.parameters,docs:{...(Re=w.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  args: {
    spoken: 'Two thousand readings',
    unit: 'ms',
    height: 300,
    series: [{
      name: 'Ingest latency',
      points: noisy(2000, 0)
    }]
  }
}`,...(ze=(Be=w.parameters)==null?void 0:Be.docs)==null?void 0:ze.source},description:{story:"2,000 readings — the last size that still draws as separate shapes.",...(Le=(Ie=w.parameters)==null?void 0:Ie.docs)==null?void 0:Le.description}}};var Me,Oe,je,_e,Fe;f.parameters={...f.parameters,docs:{...(Me=f.parameters)==null?void 0:Me.docs,source:{originalSource:`{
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
}`,...(je=(Oe=f.parameters)==null?void 0:Oe.docs)==null?void 0:je.source},description:{story:"50,000 readings across five services — a quarter of a million points.",...(Fe=(_e=f.parameters)==null?void 0:_e.docs)==null?void 0:Fe.description}}};var Ve,De,He,Ne,We;v.parameters={...v.parameters,docs:{...(Ve=v.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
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
}`,...(He=(De=v.parameters)==null?void 0:De.docs)==null?void 0:He.source},description:{story:"A quarter of a million readings on one line, with a brush to pull into any part of it.",...(We=(Ne=v.parameters)==null?void 0:Ne.docs)==null?void 0:We.description}}};const ts=["Default","Area","Zoomable","Single","WithAGap","Empty","Bars","StackedBars","HorizontalBars","WithAVerdict","Live","TwoThousand","Huge","QuarterMillion"];export{c as Area,u as Bars,a as Default,h as Empty,l as HorizontalBars,f as Huge,y as Live,v as QuarterMillion,d as Single,g as StackedBars,w as TwoThousand,m as WithAGap,k as WithAVerdict,p as Zoomable,ts as __namedExportsOrder,rs as default};
//# sourceMappingURL=SeriesChart.stories-ELXk3a7a.js.map
