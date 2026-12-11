import{j as t}from"./iframe-DjVkw2P5.js";import{E as g}from"./EChart-Bq6o6yaK.js";import{P as S,N as C,I as x,V as de,f as we}from"./likenessParts-BXIDk_Iy.js";import{H as he}from"./Histogram-CTsulGtk.js";import{H as ce}from"./HeatTable-DBRM9eSp.js";import{S as ge}from"./StackedBars-Balpa-gg.js";import{f as c,s as me}from"./chartFormat-BOSPnXVm.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./Card-DTYGlEsM.js";import"./index-ChEho857.js";import"./Icon-Dhu3TFly.js";import"./ChartTip-Usq8NvdS.js";import"./Tooltip-UFJpZou5.js";import"./index-CInXHehO.js";import"./index-CU0vTH1G.js";import"./index-C4HTu2AF.js";import"./index-D0LqB2m8.js";import"./index-Qjl89jel.js";import"./index-DB9nMF7d.js";import"./index-Dmf3IjWr.js";import"./index-D_P3KtRf.js";import"./index-BC2BEHCq.js";import"./index-Bm90MCqN.js";import"./index-6AuZOAjK.js";import"./index-DoviKTv2.js";import"./index-D10_XW4m.js";import"./index-DVgPGn4X.js";const Xe={title:"New Components/Chart/EChart likeness, 5 to 7",parameters:{layout:"padded",docs:{description:{component:["The histogram, the heat table and the stacked bars. These are the three where the","answer is least comfortable — the heat table because it is a real `<table>`, and the","stacked bars because their default carries a column of text that no chart option can","produce."].join(`
`)}}}},ue=(e,a)=>e.flatMap((s,n)=>Array.from({length:s},()=>(n+.5)*a)),H=ue([43,406,392,390,405,429,45,0,0,4,1,0,1,1,1,4,0,0,2,3,2,1,0,1,1,2],.5),L=ue([0,0,187,502,475,500,446,0,1,1,1,2,3,1,1,1,6,1,4,2],35),xe=(e,a)=>{const s=a/10,n=Math.max(...e),o=Math.floor(n/s+1e-9)+1;return Array.from({length:o},(l,i)=>({label:(i*s).toFixed(s<1?1:0),n:e.filter(r=>Math.floor(r/s+1e-9)===i).length,over:i>=10}))},pe=(e,a,s,n)=>o=>{const l=xe(e,a),i=l.length*a/10;return{grid:{left:44,right:8,top:20,bottom:22},xAxis:[{type:"category",data:l.map(r=>r.label),axisTick:{show:!1},axisLine:{lineStyle:{color:o.line}},axisLabel:{color:o.mutedText,fontSize:12,interval:r=>r===0||r===l.length-1,formatter:(r,h)=>h===0?"0":`${n(i)} ${s}`}},{type:"value",min:0,max:l.length,show:!1,axisPointer:{show:!1}}],yAxis:{type:"value",minInterval:1,splitNumber:2,axisLabel:{color:o.mutedText,fontSize:12,formatter:r=>n(r)},splitLine:{lineStyle:{color:o.line}}},series:[{type:"bar",barCategoryGap:"8%",itemStyle:{borderRadius:[4,4,0,0]},data:l.map(r=>({value:r.n,itemStyle:{color:r.over?o.crit:o.bar}}))},{type:"line",xAxisIndex:1,data:[],markLine:{silent:!0,symbol:"none",data:[{xAxis:10}],lineStyle:{color:o.crit,type:"dashed",width:1},label:{formatter:`Budget ${n(a)} ${s}`,color:o.crit,fontSize:12,fontWeight:500,position:"end",align:"left",padding:[0,0,0,10]}}}]}},u={name:"5 · Histogram",render:()=>t.jsx(S,{original:t.jsx(x,{title:"CPU",children:t.jsx(he,{vals:H,budget:5,unit:"%",onPick:()=>{}})}),engine:t.jsx(x,{title:"CPU",children:t.jsx(g,{spoken:"2,134 hosts by CPU use against a 5% budget, most under 3%",height:162,option:pe(H,5,"%",e=>String(Math.round(e*10)/10))})}),loses:t.jsxs(t.Fragment,{children:[C," With ",t.jsx("code",{children:"onPick"})," every bin is a button handing back which readings fall in it and its range (“0.5–1 %”); the engine gives a click event with a category index and the caller works the rest out again. The budget rule needs the same second value axis the columns marker does."]})})},p={name:"5b · Histogram — every variant",render:()=>t.jsxs("div",{style:{width:436},children:[t.jsx(x,{title:"Memory",children:t.jsx(he,{vals:L,budget:350,unit:"MB",format:e=>c(e)})}),t.jsx("div",{style:{height:14}}),t.jsx(x,{title:"Memory",children:t.jsx(g,{spoken:"Hosts by memory use against a 350 MB budget",height:162,option:pe(L,350,"MB",e=>c(e))})})]})},v=["Silent","With a problem","Crashing module","Over budget","Behind 7.4.0"],j=[32,50,125,24,1048].map(e=>e/2134),E=[{label:"Retail stores",n:1075,counts:[16,27,66,15,528]},{label:"Retail core",n:1059,counts:[16,23,59,9,520]}],ve=(e,a,s)=>{if(e===0)return 0;const n=e/a/(s||1);return n<.5?1:n<.9?2:n<1.2?3:n<2?4:5},be=(e,a,s)=>n=>{const o=[n.quiet,...n.scaleA],l=e.flatMap((i,r)=>i.counts.map((h,m)=>[m,r,ve(h,i.n,s[m]??0),h]));return{grid:{left:110,right:8,top:56,bottom:0},visualMap:{type:"piecewise",show:!1,dimension:2,pieces:o.map((i,r)=>({value:r,color:i}))},xAxis:{type:"category",data:a,position:"top",axisTick:{show:!1},axisLine:{show:!1},axisLabel:{color:n.mutedText,fontSize:11,interval:0,width:72,overflow:"break"}},yAxis:{type:"category",inverse:!0,data:e.map(i=>i.label),axisTick:{show:!1},axisLine:{show:!1},axisLabel:{color:n.text,fontSize:13,align:"left",margin:102}},series:[{type:"heatmap",data:l,label:{show:!0,formatter:({value:i})=>{var O;const[,r,h,m]=i,fe=((O=e[r??0])==null?void 0:O.n)??1;return`{n|${String(m)}}
{${(h??0)>=4?"dark":"pale"}|${String(me(m??0,fe))}%}`},rich:{n:{fontSize:12,color:n.text,lineHeight:15},pale:{fontSize:11,color:n.mutedText,lineHeight:14},dark:{fontSize:11,color:n.text,lineHeight:14}}},itemStyle:{borderColor:n.ground,borderWidth:2,borderRadius:4}}]}},b={name:"6 · Heat table",render:()=>t.jsx(S,{width:560,original:t.jsx(ce,{head:"Zone",countLabel:"Agents",cols:v,rows:E.map(e=>({label:e.label,n:e.n,cells:e.counts.map((a,s)=>({n:a,of:e.n,fleetRate:j[s]??0,tip:`${e.label} · ${v[s]??""} · ${c(a)} agents`,onPick:()=>{}}))}))}),engine:t.jsx(g,{spoken:"Two zones by five problems, each cell shaded against the whole fleet's rate",height:150,option:be(E,v,j)}),loses:t.jsxs(t.Fragment,{children:[C," This is the weakest of the six, and the reason is structural:"," ",t.jsxs("b",{children:["the original is a ",t.jsx("code",{children:"<table>"})]})," ","— real headers, a count column, a row a screen reader can walk. A heat map series is a grid of coloured squares with no semantics at all. It also shades in six fixed steps, where ECharts' heat map wants a continuous range, so the levels have to be computed per cell as they are here."]})})},T=[{key:"crashing",label:"Crashing",tone:"crit"},{key:"degraded",label:"Degraded",tone:"warn"},{key:"silent",label:"Silent",tone:"quiet"},{key:"healthy",label:"Healthy",tone:"good"}],d=[{name:"Metrics",crashing:40,degraded:63,silent:32,healthy:1979},{name:"Logs",crashing:30,degraded:61,silent:32,healthy:1992},{name:"Patch",crashing:19,degraded:24,silent:20,healthy:1103},{name:"Inventory",crashing:16,degraded:30,silent:20,healthy:1123}],ke=.08,Se={Metrics:184,Logs:136,Patch:71,Inventory:60},Ce=(e,a)=>e==="crit"?a.crit:e==="warn"?a.warn:e==="quiet"?a.neutral:a.good,ye=e=>({grid:{left:150,right:8,top:30,bottom:0},legend:{top:0,right:0,itemGap:16},xAxis:{type:"value",show:!1},yAxis:{type:"category",inverse:!0,data:d.map(a=>a.name),axisLine:{show:!1},axisTick:{show:!1},axisLabel:{align:"left",margin:142,lineHeight:16,formatter:(a,s)=>{const n=d[s],o=n?n.crashing+n.degraded+n.silent+n.healthy:0;return`{n|${a}}
{t|on ${c(o)} agents}`},rich:{n:{fontSize:13,color:e.text,lineHeight:18},t:{fontSize:12,color:e.mutedText,lineHeight:15}}}},series:T.map(a=>({name:a.label,type:"bar",stack:"all",barWidth:22,itemStyle:{color:Ce(a.tone,e),borderColor:e.ground,borderWidth:2},label:{show:!0,position:"inside",fontSize:12,fontWeight:600,color:e.ground,formatter:({value:s})=>c(s)},labelLayout:{hideOverlap:!0},data:d.map(s=>{const n=s[a.key],o=s.crashing+s.degraded+s.silent+s.healthy;return{value:n,label:{show:n/o>=ke}}})}))}),y={name:"7 · Stacked bars",render:()=>t.jsx(S,{width:560,original:t.jsx(ge,{title:"Module health",series:T,unit:{one:"agent",many:"agents"},rows:d.map(e=>({id:e.name,name:e.name,total:e.crashing+e.degraded+e.silent+e.healthy,values:{crashing:e.crashing,degraded:e.degraded,silent:e.silent,healthy:e.healthy}})),side:e=>({lead:`${String(e.values.crashing??0)} crashing · ${String(me(e.values.crashing??0,e.total))}%`,alert:(e.values.crashing??0)>0,rest:` · ${String(Se[e.name]??0)} restarts`}),sideLabel:"Crashing and restarts per module",onPick:()=>{}}),engine:t.jsx(g,{spoken:"Four modules split into crashing, degraded, silent and healthy agents",height:d.length*54+30,option:ye}),loses:t.jsxs(t.Fragment,{children:[C," Two specific things. The 2px of page between segments comes from"," ",t.jsx("code",{children:"background-clip: content-box"}),", which only pads the left — the engine's nearest equivalent is a border, and that insets the top and bottom as well, so the bar reads slightly thinner. And the original's legend is a row of ",t.jsx("b",{children:"switches"})," that strike through a hidden colour and tell a screen reader they are pressed; the engine's legend only fades.",t.jsx("br",{}),t.jsx("br",{}),"And the default carries a ",t.jsx("b",{children:"side column"})," — each row named again with “40 crashing · 1.9% · 184 restarts”, the lead red with a dot when there is any. That is a second grid of text beside the plot, and nothing in a chart option can produce it; it stays DOM whatever draws the bars. The ",t.jsx("code",{children:"ChartOnly"})," variant is the one the engine actually matches."]})})},k=["Not reporting","Module fault","At capacity","Unverified build","Behind 4.9.0"],M=[1,1,2,2,14].map(e=>e/14),A=[{label:"zone-fra-eu-1",n:2,counts:[1,1,0,0,2]},{label:"zone-iad-east-1",n:2,counts:[0,0,0,0,2]},{label:"zone-sfo-west",n:2,counts:[0,0,1,0,2]},{label:"No zone",n:1,counts:[0,0,0,0,1]}],f={name:"6b · Heat table — every variant",render:()=>t.jsx("div",{style:{width:560},children:t.jsx(de,{title:"Collectors by network zone — most cells none or all",original:t.jsx(ce,{head:"Network zone",countLabel:"Collectors",cols:k,rows:A.map(e=>({label:e.label,n:e.n,cells:e.counts.map((a,s)=>({n:a,of:e.n,fleetRate:M[s]??0,tip:`${e.label} · ${k[s]??""} · ${c(a)} collectors`,onPick:()=>{}}))}))}),engine:t.jsx(g,{spoken:"Four network zones by five problems",height:190,option:be(A,k,M)})})})},w={name:"7b · Stacked bars — every variant",render:()=>t.jsxs("div",{style:{width:560},children:[t.jsx(de,{title:"Chart only — no side column, so the chart takes the card's width",original:t.jsx(ge,{title:"Module health",series:T,unit:{one:"agent",many:"agents"},rows:d.map(e=>({id:e.name,name:e.name,total:e.crashing+e.degraded+e.silent+e.healthy,values:{crashing:e.crashing,degraded:e.degraded,silent:e.silent,healthy:e.healthy}})),onPick:()=>{}}),engine:t.jsx(g,{spoken:"Four modules split into crashing, degraded, silent and healthy agents",height:d.length*54+30,option:ye})}),t.jsxs("p",{style:{...we,marginTop:14},children:[t.jsx("b",{style:{color:"hsl(var(--mdt-foreground))"},children:"This is the fair comparison."})," The default carries a side column of text beside the plot, and no chart option can produce one — so judging the engine on the default judges it on something it was never going to do."]})]})};var P,_,$,z,F;u.parameters={...u.parameters,docs:{...(P=u.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: '5 · Histogram',
  render: () => <Pair original={<InCard title="CPU">
          <Histogram vals={CPU} budget={5} unit="%" onPick={() => undefined} />
        </InCard>} engine={<InCard title="CPU">
          <EChart spoken="2,134 hosts by CPU use against a 5% budget, most under 3%" height={162} option={histogramOption(CPU, 5, '%', n => String(Math.round(n * 10) / 10))} />
        </InCard>} loses={<>
          {NOT_DOM} With <code>onPick</code> every bin is a button handing back which readings fall
          in it and its range (&ldquo;0.5–1 %&rdquo;); the engine gives a click event with a
          category index and the caller works the rest out again. The budget rule needs the same
          second value axis the columns marker does.
        </>} />
}`,...($=(_=u.parameters)==null?void 0:_.docs)==null?void 0:$.source},description:{story:"How a group spreads for one reading against its budget, everything past it red.",...(F=(z=u.parameters)==null?void 0:z.docs)==null?void 0:F.description}}};var R,B,I,W,U;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: '5b · Histogram — every variant',
  render: () => <div style={{
    width: 436
  }}>
      <InCard title="Memory">
        <Histogram vals={MEMORY} budget={350} unit="MB" format={n => formatCount(n)} />
      </InCard>
      <div style={{
      height: 14
    }} />
      <InCard title="Memory">
        <EChart spoken="Hosts by memory use against a 350 MB budget" height={162} option={histogramOption(MEMORY, 350, 'MB', n => formatCount(n))} />
      </InCard>
    </div>
}`,...(I=(B=p.parameters)==null?void 0:B.docs)==null?void 0:I.source},description:{story:"The other unit: memory against 350 MB, whole numbers on the axis.",...(U=(W=p.parameters)==null?void 0:W.docs)==null?void 0:U.description}}};var N,D,q,V,Z;b.parameters={...b.parameters,docs:{...(N=b.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: '6 · Heat table',
  render: () => <Pair width={560} original={<HeatTable head="Zone" countLabel="Agents" cols={HEAT_COLS} rows={HEAT_ROWS.map(r => ({
    label: r.label,
    n: r.n,
    cells: r.counts.map((n, i) => ({
      n,
      of: r.n,
      fleetRate: WHOLE_RATE[i] ?? 0,
      tip: \`\${r.label} · \${HEAT_COLS[i] ?? ''} · \${formatCount(n)} agents\`,
      onPick: () => undefined
    }))
  }))} />} engine={<EChart spoken="Two zones by five problems, each cell shaded against the whole fleet's rate" height={150} option={heatOptionFor(HEAT_ROWS, HEAT_COLS, WHOLE_RATE)} />} loses={<>
          {NOT_DOM} This is the weakest of the six, and the reason is structural:{' '}
          <b>
            the original is a <code>&lt;table&gt;</code>
          </b>{' '}
          — real headers, a count column, a row a screen reader can walk. A heat map series is a
          grid of coloured squares with no semantics at all. It also shades in six fixed steps,
          where ECharts&apos; heat map wants a continuous range, so the levels have to be computed
          per cell as they are here.
        </>} />
}`,...(q=(D=b.parameters)==null?void 0:D.docs)==null?void 0:q.source},description:{story:"Groups by problem, each cell shaded against the whole's rate.",...(Z=(V=b.parameters)==null?void 0:V.docs)==null?void 0:Z.description}}};var G,Y,J,K,Q;y.parameters={...y.parameters,docs:{...(G=y.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: '7 · Stacked bars',
  render: () => <Pair width={560} original={<StackedBars title="Module health" series={STATES} unit={{
    one: 'agent',
    many: 'agents'
  }} rows={MODULES.map(m => ({
    id: m.name,
    name: m.name,
    total: m.crashing + m.degraded + m.silent + m.healthy,
    values: {
      crashing: m.crashing,
      degraded: m.degraded,
      silent: m.silent,
      healthy: m.healthy
    }
  }))} side={r => ({
    lead: \`\${String(r.values.crashing ?? 0)} crashing · \${String(shareOf(r.values.crashing ?? 0, r.total))}%\`,
    alert: (r.values.crashing ?? 0) > 0,
    rest: \` · \${String(RESTARTS[r.name] ?? 0)} restarts\`
  })} sideLabel="Crashing and restarts per module" onPick={() => undefined} />} engine={<EChart spoken="Four modules split into crashing, degraded, silent and healthy agents" height={MODULES.length * 54 + 30} option={stackedOption} />} loses={<>
          {NOT_DOM} Two specific things. The 2px of page between segments comes from{' '}
          <code>background-clip: content-box</code>, which only pads the left — the engine&apos;s
          nearest equivalent is a border, and that insets the top and bottom as well, so the bar
          reads slightly thinner. And the original&apos;s legend is a row of <b>switches</b> that
          strike through a hidden colour and tell a screen reader they are pressed; the
          engine&apos;s legend only fades.
          <br />
          <br />
          And the default carries a <b>side column</b> — each row named again with &ldquo;40
          crashing · 1.9% · 184 restarts&rdquo;, the lead red with a dot when there is any. That is
          a second grid of text beside the plot, and nothing in a chart option can produce it; it
          stays DOM whatever draws the bars. The <code>ChartOnly</code> variant is the one the
          engine actually matches.
        </>} />
}`,...(J=(Y=y.parameters)==null?void 0:Y.docs)==null?void 0:J.source},description:{story:"One stacked bar per row on a shared axis, with a legend that hides and shows colours.",...(Q=(K=y.parameters)==null?void 0:K.docs)==null?void 0:Q.description}}};var X,ee,te,ae,ne;f.parameters={...f.parameters,docs:{...(X=f.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: '6b · Heat table — every variant',
  render: () => <div style={{
    width: 560
  }}>
      <Variant title="Collectors by network zone — most cells none or all" original={<HeatTable head="Network zone" countLabel="Collectors" cols={CF_COLS} rows={CF_ZONES.map(r => ({
      label: r.label,
      n: r.n,
      cells: r.counts.map((n, i) => ({
        n,
        of: r.n,
        fleetRate: CF_WHOLE[i] ?? 0,
        tip: \`\${r.label} · \${CF_COLS[i] ?? ''} · \${formatCount(n)} collectors\`,
        onPick: () => undefined
      }))
    }))} />} engine={<EChart spoken="Four network zones by five problems" height={190} option={heatOptionFor(CF_ZONES, CF_COLS, CF_WHOLE)} />} />
    </div>
}`,...(te=(ee=f.parameters)==null?void 0:ee.docs)==null?void 0:te.source},description:{story:"Collectors by network zone: a handful each, so most cells are none or all.",...(ne=(ae=f.parameters)==null?void 0:ae.docs)==null?void 0:ne.description}}};var se,re,oe,ie,le;w.parameters={...w.parameters,docs:{...(se=w.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: '7b · Stacked bars — every variant',
  render: () => <div style={{
    width: 560
  }}>
      <Variant title="Chart only — no side column, so the chart takes the card's width" original={<StackedBars title="Module health" series={STATES} unit={{
      one: 'agent',
      many: 'agents'
    }} rows={MODULES.map(m => ({
      id: m.name,
      name: m.name,
      total: m.crashing + m.degraded + m.silent + m.healthy,
      values: {
        crashing: m.crashing,
        degraded: m.degraded,
        silent: m.silent,
        healthy: m.healthy
      }
    }))} onPick={() => undefined} />} engine={<EChart spoken="Four modules split into crashing, degraded, silent and healthy agents" height={MODULES.length * 54 + 30} option={stackedOption} />} />
      <p style={{
      ...foot,
      marginTop: 14
    }}>
        <b style={{
        color: 'hsl(var(--mdt-foreground))'
      }}>This is the fair comparison.</b> The
        default carries a side column of text beside the plot, and no chart option can produce one —
        so judging the engine on the default judges it on something it was never going to do.
      </p>
    </div>
}`,...(oe=(re=w.parameters)==null?void 0:re.docs)==null?void 0:oe.source},description:{story:"The stacked chart with no side column — the shape the engine actually matches.",...(le=(ie=w.parameters)==null?void 0:ie.docs)==null?void 0:le.description}}};const et=["HistogramLikeness","HistogramVariants","HeatTableLikeness","StackedBarsLikeness","HeatTableVariants","StackedBarsVariants"];export{b as HeatTableLikeness,f as HeatTableVariants,u as HistogramLikeness,p as HistogramVariants,y as StackedBarsLikeness,w as StackedBarsVariants,et as __namedExportsOrder,Xe as default};
//# sourceMappingURL=ChartLikenessMore.stories--yITUPsK.js.map
