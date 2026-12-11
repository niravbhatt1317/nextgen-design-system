import{j as a}from"./iframe-DjVkw2P5.js";import{E as i}from"./EChart-Bq6o6yaK.js";import{P as T,N as A,I as L,V as c,C as Oe,h as Ne,f as $e}from"./likenessParts-BXIDk_Iy.js";import{B as O}from"./BarList-1oupc5Fq.js";import{C as k}from"./ColumnChart-tNsO6rnj.js";import{S as Le}from"./StatusBlocks-wC58ZgE0.js";import{T as Te}from"./TrendLine-D3iZSAzm.js";import{f as C,s as Ae}from"./chartFormat-BOSPnXVm.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./Card-DTYGlEsM.js";import"./index-ChEho857.js";import"./Icon-Dhu3TFly.js";import"./ChartTip-Usq8NvdS.js";import"./Tooltip-UFJpZou5.js";import"./index-CInXHehO.js";import"./index-CU0vTH1G.js";import"./index-C4HTu2AF.js";import"./index-D0LqB2m8.js";import"./index-Qjl89jel.js";import"./index-DB9nMF7d.js";import"./index-Dmf3IjWr.js";import"./index-D_P3KtRf.js";import"./index-BC2BEHCq.js";import"./index-Bm90MCqN.js";import"./index-6AuZOAjK.js";import"./index-DoviKTv2.js";import"./index-D10_XW4m.js";import"./index-DVgPGn4X.js";const ft={title:"New Components/Chart/EChart likeness",parameters:{layout:"padded",docs:{description:{component:["Bar list, columns, status blocks and the trend line, each rebuilt on ECharts and shown","directly under the original, with every variant the component ships. The paint matches","in every case. What does not carry over is listed under each pair — and it is the same","thing nearly every time, because it has one cause: the hand-rolled charts are **DOM**,","and the engine draws **one SVG**."].join(`
`)}}}},l=[{label:"7.4.0",n:1086,current:!0},{label:"7.3.2",n:702,current:!1},{label:"7.2.9",n:287,current:!1},{label:"7.1.4",n:58,current:!1},{label:"6.9.0",n:1,current:!1}],Ie=l.reduce((e,t)=>e+t.n,0),E=e=>l[e]??{label:"",n:0,current:!1},Be=e=>`${String(Ae(e,Ie))}%`,De=52,Re=58,Ce=(e,t,n,r)=>[{type:"category",inverse:!0,position:"right",data:e,axisLine:{show:!1},axisTick:{show:!1},axisLabel:{color:r.text,fontSize:13,align:"right",margin:De,formatter:(g,p)=>t(p)}},{type:"category",inverse:!0,position:"right",data:e,axisLine:{show:!1},axisTick:{show:!1},axisLabel:{color:r.mutedText,fontSize:12,align:"left",margin:Re,formatter:(g,p)=>n(p)}}],_e=e=>({grid:{left:163,right:106,top:0,bottom:0},xAxis:{type:"value",max:Math.max(...l.map(t=>t.n)),show:!1},yAxis:[{type:"category",inverse:!0,data:l.map(t=>t.label),axisLine:{show:!1},axisTick:{show:!1},axisLabel:{color:e.text,fontSize:13,align:"left",margin:155,formatter:(t,n)=>E(n).current?`${t} {q|current}`:t,rich:{q:{color:e.mutedText,fontSize:12}}}},...Ce(l.map(t=>t.label),t=>C(E(t).n),t=>Be(E(t).n),e)],series:[{type:"bar",barWidth:8,barMinHeight:2,itemStyle:{borderRadius:[0,4,4,0]},data:l.map(t=>({value:t.n,itemStyle:{color:t.current?e.good:e.bar}}))}]}),m={name:"1 · Bar list",render:()=>a.jsx(T,{original:a.jsx(O,{rows:l.map(e=>({label:e.label,n:e.n,current:e.current,tip:`${e.label} · ${C(e.n)} agents`}))}),engine:a.jsx(i,{spoken:"Agents by version: 7.4.0 current with 1,086, then 702, 287, 58 and 1",height:l.length*30,option:_e}),loses:a.jsxs(a.Fragment,{children:[A," The row hover goes too — CSS lights the whole 436px band, the engine can only emphasise the bar. And the three columns stop being fluid:"," ",a.jsx("code",{children:"minmax(64px, 34%) | 1fr | auto"})," becomes pixels derived for one card width."]})})},d=[{label:"Under 1h",n:0,crit:!1},{label:"1–6h",n:4,crit:!1},{label:"6–24h",n:10,crit:!1},{label:"1–2 days",n:18,crit:!0},{label:"Over 2 days",n:0,crit:!0}],D=[{label:"Under 60%",n:9,crit:!1},{label:"60 to 85%",n:1,crit:!1},{label:"85% and over",n:2,crit:!0}],S=(e,t)=>n=>({grid:{left:0,right:0,top:t.fill?26:20,bottom:24},xAxis:[{type:"category",data:e.map(r=>r.label),axisTick:{show:!1},axisLine:{lineStyle:{color:n.line}},axisLabel:{color:n.mutedText,fontSize:12,margin:6,interval:0}},{type:"value",min:0,max:e.length,show:!1,axisPointer:{show:!1}}],yAxis:{type:"value",show:!1},series:[{type:"bar",barCategoryGap:t.fill?"28%":"12%",...t.fill?{barMaxWidth:64}:{},barMinHeight:2,itemStyle:{borderRadius:t.fill?[6,6,0,0]:[4,4,0,0]},label:{show:!0,position:"top",distance:4,fontSize:t.fill?14:12,fontWeight:600,color:n.text},data:e.map(r=>({value:r.n,itemStyle:{color:t.allTone===void 0?r.crit?n.crit:n.quiet:t.allTone==="crit"?n.crit:n.bar},label:{color:r.n===0?n.mutedText:n.text,fontWeight:r.n===0?500:600}}))},...t.markAt===void 0?[]:[{type:"line",xAxisIndex:1,data:[],markLine:{silent:!0,symbol:"none",data:[{xAxis:t.markAt}],lineStyle:{color:n.mutedText,type:"dashed",width:1},label:{formatter:t.markLabel??"",color:n.mutedText,fontSize:11,position:"end",align:"left",padding:[0,0,0,10]}}}]]}),b={name:"2 · Columns",render:()=>a.jsx(T,{original:a.jsx(L,{title:"Silent for how long",children:a.jsx(k,{fill:!0,marker:{at:3,label:"1 day"},cols:d.map(e=>({label:e.label,n:e.n,tone:e.crit?"crit":"quiet",tip:`${e.label} silent · ${String(e.n)} agents`}))})}),engine:a.jsx(L,{title:"Silent for how long",children:a.jsx(i,{spoken:"Agents by how long they have been silent: 0, 4, 10, 18 and 0, with a day marked",height:210,option:S(d,{fill:!0,markAt:3,markLabel:"1 day"})})}),loses:a.jsxs(a.Fragment,{children:[A," A zero column is ",a.jsx("code",{children:"disabled"})," in the CSS version so it cannot be clicked or focused at all; the engine has no disabled mark, only one with no height.",a.jsx("br",{}),a.jsx("br",{}),"The marker took a second axis to get right. A ",a.jsx("code",{children:"markLine"})," on a category axis cannot sit ",a.jsx("i",{children:"between"})," two columns — asked for index 2.5 it snaps to the nearest category and draws straight through the bar (measured: x 277, where the boundary is 237). It needs an invisible ",a.jsx("code",{children:"value"})," axis spanning 0…n alongside the category one, and a series of its own declared after the bars so the rule draws over them."]})})},u={name:"2b · Columns — every variant",render:()=>a.jsxs("div",{style:{display:"grid",gap:30,width:560},children:[a.jsx(c,{title:"Collectors — fill, three columns, “At capacity” marked",original:a.jsx(L,{title:"How full they are",children:a.jsx(k,{fill:!0,marker:{at:2,label:"At capacity"},cols:D.map(e=>({label:e.label,n:e.n,tone:e.crit?"crit":"quiet",tip:`${e.label} · ${String(e.n)} collectors`}))})}),engine:a.jsx(L,{title:"How full they are",children:a.jsx(i,{spoken:"Collectors by how full they are: 9, 1 and 2, with at-capacity marked",height:210,option:S(D,{fill:!0,markAt:2,markLabel:"At capacity"})})})}),a.jsx(c,{title:"Plain — 132 tall, no marker, every column the chart blue",original:a.jsx(k,{cols:d.map(e=>({label:e.label,n:e.n,tip:`${e.label} silent · ${String(e.n)} agents`}))}),engine:a.jsx(i,{spoken:"Agents by how long they have been silent, plain",height:156,option:S(d,{fill:!1,allTone:"bar"})})}),a.jsx(c,{title:'Plain, tone="crit" — every column red',original:a.jsx(k,{tone:"crit",cols:d.map(e=>({label:e.label,n:e.n,tip:`${e.label} silent · ${String(e.n)} agents`}))}),engine:a.jsx(i,{spoken:"Agents by how long they have been silent, all in the danger red",height:156,option:S(d,{fill:!1,allTone:"crit"})})})]})},N=Array.from({length:24},(e,t)=>{const n={14:97.2,15:96.4,16:95.7,17:97.6};return{label:t===23?"Now":`${String(t).padStart(2,"0")}:00`,value:t===23?98.2:n[t]??98.9+t*37%7/10}}),je=(e,t)=>e>=98?t.good:e>=96?t.warn:t.crit,Me=e=>({grid:{left:0,right:0,top:0,bottom:0},xAxis:{type:"category",data:N.map(t=>t.label),show:!1},yAxis:{type:"value",show:!1,max:1},series:[{type:"bar",barCategoryGap:"11%",itemStyle:{borderRadius:4},data:N.map(t=>({value:1,itemStyle:{color:je(t.value,e)}}))}]}),y={name:"3 · Status blocks",render:()=>a.jsx(T,{original:a.jsx(Le,{blocks:N,axis:["24h ago","12h ago","Now"],label:"Agents sending data, the last 24 hours",what:"sending data"}),engine:a.jsx(i,{spoken:"Agents sending data over 24 hours: steady near 99% with a dip to 95.7% mid-afternoon",height:36,option:Me}),loses:a.jsxs(a.Fragment,{children:[A," The legend, the axis words and the quiet note naming the worst period are"," ",a.jsx("b",{children:"not part of the chart at all"})," in the original — they are siblings in the component. Rebuilding the block row on the engine leaves all three to be rebuilt in DOM anyway, which is most of what the component is."]})})},R=Array.from({length:48},(e,t)=>({t,v:Math.min(57,Math.round(2+t*1.25+Math.sin(t/3)*2))})),_=Array.from({length:48},(e,t)=>({t,v:98.6+Math.sin(t/4)*.5-(t>28&&t<34?2.4:0)})),Fe=.12,Ve=e=>`${String(e)}:00`,Ee=(e,t,n,r,g,p="%")=>h=>{const j=r==="good"?h.good:h.info,I=Math.floor((e.length-1)/2);return{grid:{left:40,right:0,top:8,bottom:22},xAxis:{type:"category",data:e.map(o=>String(o.t)),boundaryGap:!1,axisTick:{show:!1},axisLine:{show:!1},axisLabel:{color:h.mutedText,fontSize:12,interval:o=>o===0||o===I||o===e.length-1,formatter:(o,B)=>B===0?g[0]:B===I?g[1]:g[2]}},yAxis:{type:"value",min:t,max:n,interval:(n-t)/2,axisLine:{show:!1},axisLabel:{color:h.mutedText,fontSize:12,formatter:o=>`${String(o)}${p}`},splitLine:{lineStyle:{color:h.line}}},series:[{type:"line",symbol:"circle",symbolSize:10,showSymbol:!1,lineStyle:{width:2,color:j},itemStyle:{color:j,borderColor:h.ground,borderWidth:2},areaStyle:{color:j,opacity:Fe},data:e.map(o=>o.v)}],tooltip:{trigger:"axis",axisPointer:{type:"line"}}}},x={name:"4 · Trend line",render:()=>a.jsx(T,{width:720,original:a.jsx(Te,{points:R,lo:0,hi:60,tone:"good",axis:["17:00","05:00","Now"],tip:(e,t)=>`${t===47?"Now":Ve(e.t)} · ${e.v.toFixed(1)}%`}),engine:a.jsx(i,{spoken:"Agents on the current version over twelve hours, rising from 2 to 57 percent",height:180,option:Ee(R,0,60,"good",["17:00","05:00","Now"])}),loses:a.jsxs(a.Fragment,{children:[A," In exchange this is the one that ",a.jsx("b",{children:"gains"})," the most: the original draws its hover with a full-height strip per point and a hand-placed dot, while the engine gives a crosshair and a tooltip that reads every series at the hovered time — which is what makes a second or third line possible at all."]})})},f={name:"4b · Trend line — every variant",render:()=>a.jsx("div",{style:{width:720},children:a.jsx(c,{title:"Info — the neutral blue on a 95–100 scale",original:a.jsx(Te,{points:_,lo:95,hi:100,tone:"info",axis:["17:00","05:00","Now"],tip:e=>`${String(e.t)}:00 · ${e.v.toFixed(1)}%`}),engine:a.jsx(i,{spoken:"Agents sending data over twelve hours, between 95 and 100 percent",height:180,option:Ee(_,95,100,"info",["17:00","05:00","Now"])})})})},s=[{label:"Under 1h",n:0,crit:!1},{label:"1–6h",n:4,crit:!1},{label:"6–24h",n:10,crit:!1},{label:"1–2 days",n:18,crit:!0},{label:"Over 2 days",n:0,crit:!0}],qe=s.reduce((e,t)=>e+t.n,0),Pe=e=>({grid:{left:163,right:106,top:0,bottom:0},xAxis:{type:"value",max:Math.max(...s.map(t=>t.n)),show:!1},yAxis:[{type:"category",inverse:!0,data:s.map(t=>t.label),axisLine:{show:!1},axisTick:{show:!1},axisLabel:{color:e.text,fontSize:13,align:"left",margin:155}},...Ce(s.map(t=>t.label),t=>{var n;return C(((n=s[t])==null?void 0:n.n)??0)},t=>{var n;return`${String(Ae(((n=s[t])==null?void 0:n.n)??0,qe))}%`},e)],series:[{type:"bar",barWidth:12,showBackground:!0,backgroundStyle:{color:e.track,borderRadius:4},itemStyle:{borderRadius:4},data:s.map(t=>({value:t.n,itemStyle:{color:t.crit?e.crit:e.quiet}}))}]}),w={name:"1b · Bar list — every variant",render:()=>a.jsxs("div",{style:{display:"grid",gap:30,width:Oe},children:[a.jsx(c,{title:"With a track — 12px bars with round ends, on a pale rail",original:a.jsx(O,{track:!0,rows:s.map(e=>({label:e.label,n:e.n,tone:e.crit?"crit":"quiet",tip:`${e.label} silent · ${C(e.n)} agents`}))}),engine:a.jsx(i,{spoken:"Agents by how long they have been silent, on a track",height:s.length*34,option:Pe})}),a.jsxs("section",{children:[a.jsx("h3",{style:Ne,children:"Empty — the original says so; the engine cannot"}),a.jsx(O,{rows:[]}),a.jsxs("p",{style:{...$e,marginTop:12},children:["No rows reads ",a.jsx("b",{children:"“Nothing in this scope.”"})," An ECharts option with no data draws an empty plot — axes and all — and has no notion of a sentence to show instead. The caller would have to branch before reaching the chart, which is the component's job and not the engine's."]})]})]})},$=Array.from({length:90},(e,t)=>({label:`Day ${String(t+1)}`,value:[22,23,70,71].includes(t)?96.1+t%2:99.2})),ze=e=>({grid:{left:0,right:0,top:0,bottom:0},xAxis:{type:"category",data:$.map(t=>t.label),show:!1},yAxis:{type:"value",show:!1,max:1},series:[{type:"bar",barCategoryGap:"18%",itemStyle:{borderRadius:2},data:$.map(t=>({value:1,itemStyle:{color:je(t.value,e)}}))}]}),v={name:"3b · Status blocks — every variant",render:()=>a.jsx("div",{style:{width:720},children:a.jsx(c,{title:"Dense — 90 days, the gaps closed to 2",original:a.jsx(Le,{blocks:$,axis:["90 days ago","45 days ago","Now"],label:"Agents sending data, the last 90 days"}),engine:a.jsx(i,{spoken:"Agents sending data over 90 days, with two short dips",height:36,option:ze})})})};var M,F,V,q,P;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: '1 · Bar list',
  render: () => <Pair original={<BarList rows={FLEET.map(r => ({
    label: r.label,
    n: r.n,
    current: r.current,
    tip: \`\${r.label} · \${formatCount(r.n)} agents\`
  }))} />} engine={<EChart spoken="Agents by version: 7.4.0 current with 1,086, then 702, 287, 58 and 1" height={FLEET.length * 30} option={barListOption} />} loses={<>
          {NOT_DOM} The row hover goes too — CSS lights the whole 436px band, the engine can only
          emphasise the bar. And the three columns stop being fluid:{' '}
          <code>minmax(64px, 34%) | 1fr | auto</code> becomes pixels derived for one card width.
        </>} />
}`,...(V=(F=m.parameters)==null?void 0:F.docs)==null?void 0:V.source},description:{story:"One row per group, its bar scaled to the biggest, the count and share beside it.",...(P=(q=m.parameters)==null?void 0:q.docs)==null?void 0:P.description}}};var z,U,W,G,H;b.parameters={...b.parameters,docs:{...(z=b.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: '2 · Columns',
  render: () => <Pair original={<InCard title="Silent for how long">
          <ColumnChart fill marker={{
      at: 3,
      label: '1 day'
    }} cols={SILENT.map(c => ({
      label: c.label,
      n: c.n,
      tone: c.crit ? 'crit' : 'quiet',
      tip: \`\${c.label} silent · \${String(c.n)} agents\`
    }))} />
        </InCard>} engine={<InCard title="Silent for how long">
          <EChart spoken="Agents by how long they have been silent: 0, 4, 10, 18 and 0, with a day marked" height={210} option={columnsOption(SILENT, {
      fill: true,
      markAt: 3,
      markLabel: '1 day'
    })} />
        </InCard>} loses={<>
          {NOT_DOM} A zero column is <code>disabled</code> in the CSS version so it cannot be
          clicked or focused at all; the engine has no disabled mark, only one with no height.
          <br />
          <br />
          The marker took a second axis to get right. A <code>markLine</code> on a category axis
          cannot sit <i>between</i> two columns — asked for index 2.5 it snaps to the nearest
          category and draws straight through the bar (measured: x 277, where the boundary is 237).
          It needs an invisible <code>value</code> axis spanning 0…n alongside the category one, and
          a series of its own declared after the bars so the rule draws over them.
        </>} />
}`,...(W=(U=b.parameters)==null?void 0:U.docs)==null?void 0:W.source},description:{story:"One column per group, its count above it. The default fills its card and carries a marker.",...(H=(G=b.parameters)==null?void 0:G.docs)==null?void 0:H.description}}};var J,K,Q,X,Y;u.parameters={...u.parameters,docs:{...(J=u.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: '2b · Columns — every variant',
  render: () => <div style={{
    display: 'grid',
    gap: 30,
    width: 560
  }}>
      <Variant title="Collectors — fill, three columns, &ldquo;At capacity&rdquo; marked" original={<InCard title="How full they are">
            <ColumnChart fill marker={{
        at: 2,
        label: 'At capacity'
      }} cols={FULL.map(c => ({
        label: c.label,
        n: c.n,
        tone: c.crit ? 'crit' : 'quiet',
        tip: \`\${c.label} · \${String(c.n)} collectors\`
      }))} />
          </InCard>} engine={<InCard title="How full they are">
            <EChart spoken="Collectors by how full they are: 9, 1 and 2, with at-capacity marked" height={210} option={columnsOption(FULL, {
        fill: true,
        markAt: 2,
        markLabel: 'At capacity'
      })} />
          </InCard>} />
      <Variant title="Plain — 132 tall, no marker, every column the chart blue" original={<ColumnChart cols={SILENT.map(c => ({
      label: c.label,
      n: c.n,
      tip: \`\${c.label} silent · \${String(c.n)} agents\`
    }))} />} engine={<EChart spoken="Agents by how long they have been silent, plain" height={132 + 24} option={columnsOption(SILENT, {
      fill: false,
      allTone: 'bar'
    })} />} />
      <Variant title={'Plain, tone="crit" — every column red'} original={<ColumnChart tone="crit" cols={SILENT.map(c => ({
      label: c.label,
      n: c.n,
      tip: \`\${c.label} silent · \${String(c.n)} agents\`
    }))} />} engine={<EChart spoken="Agents by how long they have been silent, all in the danger red" height={132 + 24} option={columnsOption(SILENT, {
      fill: false,
      allTone: 'crit'
    })} />} />
    </div>
}`,...(Q=(K=u.parameters)==null?void 0:K.docs)==null?void 0:Q.source},description:{story:"The other three column variants: `fill` with three columns, and plain in both tones.",...(Y=(X=u.parameters)==null?void 0:X.docs)==null?void 0:Y.description}}};var Z,ee,te,ae,ne;y.parameters={...y.parameters,docs:{...(Z=y.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: '3 · Status blocks',
  render: () => <Pair original={<StatusBlocks blocks={PERIODS} axis={['24h ago', '12h ago', 'Now']} label="Agents sending data, the last 24 hours" what="sending data" />} engine={<EChart spoken="Agents sending data over 24 hours: steady near 99% with a dip to 95.7% mid-afternoon" height={36} option={blocksOption} />} loses={<>
          {NOT_DOM} The legend, the axis words and the quiet note naming the worst period are{' '}
          <b>not part of the chart at all</b> in the original — they are siblings in the component.
          Rebuilding the block row on the engine leaves all three to be rebuilt in DOM anyway, which
          is most of what the component is.
        </>} />
}`,...(te=(ee=y.parameters)==null?void 0:ee.docs)==null?void 0:te.source},description:{story:"A status history: one block per period, coloured by its share.",...(ne=(ae=y.parameters)==null?void 0:ae.docs)==null?void 0:ne.description}}};var re,oe,ie,se,le;x.parameters={...x.parameters,docs:{...(re=x.parameters)==null?void 0:re.docs,source:{originalSource:`{
  name: '4 · Trend line',
  render: () => <Pair width={720} original={<TrendLine points={ROLLOUT} lo={0} hi={60} tone="good" axis={['17:00', '05:00', 'Now']} tip={(pt, i) => \`\${i === 47 ? 'Now' : hourOf(pt.t)} · \${pt.v.toFixed(1)}%\`} />} engine={<EChart spoken="Agents on the current version over twelve hours, rising from 2 to 57 percent" height={180} option={trendOption(ROLLOUT, 0, 60, 'good', ['17:00', '05:00', 'Now'])} />} loses={<>
          {NOT_DOM} In exchange this is the one that <b>gains</b> the most: the original draws its
          hover with a full-height strip per point and a hand-placed dot, while the engine gives a
          crosshair and a tooltip that reads every series at the hovered time — which is what makes
          a second or third line possible at all.
        </>} />
}`,...(ie=(oe=x.parameters)==null?void 0:oe.docs)==null?void 0:ie.source},description:{story:"A reading over time: a line, a pale wash under it and a three-step side scale.",...(le=(se=x.parameters)==null?void 0:se.docs)==null?void 0:le.description}}};var he,de,ce,ge,pe;f.parameters={...f.parameters,docs:{...(he=f.parameters)==null?void 0:he.docs,source:{originalSource:`{
  name: '4b · Trend line — every variant',
  render: () => <div style={{
    width: 720
  }}>
      <Variant title={'Info — the neutral blue on a 95–100 scale'} original={<TrendLine points={SENDING} lo={95} hi={100} tone="info" axis={['17:00', '05:00', 'Now']} tip={pt => \`\${String(pt.t)}:00 · \${pt.v.toFixed(1)}%\`} />} engine={<EChart spoken="Agents sending data over twelve hours, between 95 and 100 percent" height={180} option={trendOption(SENDING, 95, 100, 'info', ['17:00', '05:00', 'Now'])} />} />
    </div>
}`,...(ce=(de=f.parameters)==null?void 0:de.docs)==null?void 0:ce.source},description:{story:"The other tone: the neutral blue, on a zoomed scale.",...(pe=(ge=f.parameters)==null?void 0:ge.docs)==null?void 0:pe.description}}};var me,be,ue,ye,xe;w.parameters={...w.parameters,docs:{...(me=w.parameters)==null?void 0:me.docs,source:{originalSource:`{
  name: '1b · Bar list — every variant',
  render: () => <div style={{
    display: 'grid',
    gap: 30,
    width: CARD
  }}>
      <Variant title="With a track — 12px bars with round ends, on a pale rail" original={<BarList track rows={SILENT_BARS.map(r => ({
      label: r.label,
      n: r.n,
      tone: r.crit ? 'crit' : 'quiet',
      tip: \`\${r.label} silent · \${formatCount(r.n)} agents\`
    }))} />} engine={<EChart spoken="Agents by how long they have been silent, on a track" height={SILENT_BARS.length * 34} option={trackBarsOption} />} />
      <section>
        <h3 style={head}>Empty — the original says so; the engine cannot</h3>
        <BarList rows={[]} />
        <p style={{
        ...foot,
        marginTop: 12
      }}>
          No rows reads <b>&ldquo;Nothing in this scope.&rdquo;</b> An ECharts option with no data
          draws an empty plot — axes and all — and has no notion of a sentence to show instead. The
          caller would have to branch before reaching the chart, which is the component&apos;s job
          and not the engine&apos;s.
        </p>
      </section>
    </div>
}`,...(ue=(be=w.parameters)==null?void 0:be.docs)==null?void 0:ue.source},description:{story:"Everything the bar list can be beyond its default.",...(xe=(ye=w.parameters)==null?void 0:ye.docs)==null?void 0:xe.description}}};var fe,we,ve,ke,Se;v.parameters={...v.parameters,docs:{...(fe=v.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  name: '3b · Status blocks — every variant',
  render: () => <div style={{
    width: 720
  }}>
      <Variant title="Dense — 90 days, the gaps closed to 2" original={<StatusBlocks blocks={DENSE} axis={['90 days ago', '45 days ago', 'Now']} label="Agents sending data, the last 90 days" />} engine={<EChart spoken="Agents sending data over 90 days, with two short dips" height={36} option={denseOption} />} />
    </div>
}`,...(ve=(we=v.parameters)==null?void 0:we.docs)==null?void 0:ve.source},description:{story:"Past 60 blocks the gaps close.",...(Se=(ke=v.parameters)==null?void 0:ke.docs)==null?void 0:Se.description}}};const wt=["BarListLikeness","ColumnsLikeness","ColumnsVariants","StatusBlocksLikeness","TrendLineLikeness","TrendLineVariants","BarListVariants","StatusBlocksVariants"];export{m as BarListLikeness,w as BarListVariants,b as ColumnsLikeness,u as ColumnsVariants,y as StatusBlocksLikeness,v as StatusBlocksVariants,x as TrendLineLikeness,f as TrendLineVariants,wt as __namedExportsOrder,ft as default};
//# sourceMappingURL=ChartLikeness.stories-aqQltmqa.js.map
