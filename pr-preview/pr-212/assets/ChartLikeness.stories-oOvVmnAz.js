import{j as a}from"./iframe-C9CjytR2.js";import{E as i}from"./EChart-CsQBD7vQ.js";import{P as S,N as L,I as k,V as c,C as Ee,h as Oe,f as Ne}from"./likenessParts-Deq6tEbU.js";import{B as E}from"./BarList-BjyKI2FM.js";import{C as w}from"./ColumnChart-BTg4acuR.js";import{S as Se}from"./StatusBlocks-B82K24Xl.js";import{T as Le}from"./TrendLine-DuIXZqo4.js";import{f as T,s as Te}from"./chartFormat-BOSPnXVm.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./Card-DtV6Rjib.js";import"./index-ChEho857.js";import"./Icon-FcA0vkEx.js";import"./ChartTip-D0M1Wksp.js";import"./Tooltip-B5I68KOd.js";import"./index-wp_tAB6a.js";import"./index-NtonKOl4.js";import"./index-C-zWwK96.js";import"./index-DOrXohmE.js";import"./index-COghccIH.js";import"./index-k-V3A_3g.js";import"./index-DDwLI0KR.js";import"./index-D6Id1tub.js";import"./index-ByQpIsvU.js";import"./index-CX-CwUG5.js";import"./index-BGXHTf2h.js";import"./index-CTo30BVc.js";import"./index-Ch5CPepd.js";import"./index-OqMQj4Le.js";const ut={title:"New Components/Chart/EChart likeness",parameters:{layout:"padded",docs:{description:{component:["Bar list, columns, status blocks and the trend line, each rebuilt on ECharts and shown","directly under the original, with every variant the component ships. The paint matches","in every case. What does not carry over is listed under each pair — and it is the same","thing nearly every time, because it has one cause: the hand-rolled charts are **DOM**,","and the engine draws **one SVG**."].join(`
`)}}}},l=[{label:"7.4.0",n:1086,current:!0},{label:"7.3.2",n:702,current:!1},{label:"7.2.9",n:287,current:!1},{label:"7.1.4",n:58,current:!1},{label:"6.9.0",n:1,current:!1}],$e=l.reduce((e,t)=>e+t.n,0),j=e=>l[e]??{label:"",n:0,current:!1},Ie=e=>`${String(Te(e,$e))}%`,Be=e=>({grid:{left:163,right:106,top:0,bottom:0},xAxis:{type:"value",max:Math.max(...l.map(t=>t.n)),show:!1},yAxis:[{type:"category",inverse:!0,data:l.map(t=>t.label),axisLine:{show:!1},axisTick:{show:!1},axisLabel:{color:e.text,fontSize:13,align:"left",margin:155,formatter:(t,n)=>j(n).current?`${t} {q|current}`:t,rich:{q:{color:e.mutedText,fontSize:12}}}},{type:"category",inverse:!0,position:"right",data:l.map(t=>t.label),axisLine:{show:!1},axisTick:{show:!1},axisLabel:{color:e.text,fontSize:13,align:"right",margin:98,formatter:(t,n)=>`${T(j(n).n)} {s|${Ie(j(n).n)}}`,rich:{s:{color:e.mutedText,fontSize:12,padding:[0,0,0,6]}}}}],series:[{type:"bar",barWidth:8,barMinHeight:2,itemStyle:{borderRadius:[0,4,4,0]},data:l.map(t=>({value:t.n,itemStyle:{color:t.current?e.good:e.bar}}))}]}),g={name:"1 · Bar list",render:()=>a.jsx(S,{original:a.jsx(E,{rows:l.map(e=>({label:e.label,n:e.n,current:e.current,tip:`${e.label} · ${T(e.n)} agents`}))}),engine:a.jsx(i,{spoken:"Agents by version: 7.4.0 current with 1,086, then 702, 287, 58 and 1",height:l.length*30,option:Be}),loses:a.jsxs(a.Fragment,{children:[L," The row hover goes too — CSS lights the whole 436px band, the engine can only emphasise the bar. And the three columns stop being fluid:"," ",a.jsx("code",{children:"minmax(64px, 34%) | 1fr | auto"})," becomes pixels derived for one card width."]})})},d=[{label:"Under 1h",n:0,crit:!1},{label:"1–6h",n:4,crit:!1},{label:"6–24h",n:10,crit:!1},{label:"1–2 days",n:18,crit:!0},{label:"Over 2 days",n:0,crit:!0}],B=[{label:"Under 60%",n:9,crit:!1},{label:"60 to 85%",n:1,crit:!1},{label:"85% and over",n:2,crit:!0}],v=(e,t)=>n=>({grid:{left:0,right:0,top:t.fill?26:20,bottom:24},xAxis:[{type:"category",data:e.map(r=>r.label),axisTick:{show:!1},axisLine:{lineStyle:{color:n.line}},axisLabel:{color:n.mutedText,fontSize:12,margin:6,interval:0}},{type:"value",min:0,max:e.length,show:!1,axisPointer:{show:!1}}],yAxis:{type:"value",show:!1,max:Math.max(...e.map(r=>r.n))},series:[{type:"bar",barCategoryGap:t.fill?"28%":"12%",...t.fill?{barMaxWidth:64}:{},barMinHeight:2,itemStyle:{borderRadius:t.fill?[6,6,0,0]:[4,4,0,0]},label:{show:!0,position:"top",distance:4,fontSize:t.fill?14:12,fontWeight:600,color:n.text},data:e.map(r=>({value:r.n,itemStyle:{color:t.allTone===void 0?r.crit?n.crit:n.quiet:t.allTone==="crit"?n.crit:n.bar},label:{color:r.n===0?n.mutedText:n.text,fontWeight:r.n===0?500:600}}))},...t.markAt===void 0?[]:[{type:"line",xAxisIndex:1,data:[],markLine:{silent:!0,symbol:"none",data:[{xAxis:t.markAt}],lineStyle:{color:n.mutedText,type:"dashed",width:1},label:{formatter:t.markLabel??"",color:n.mutedText,fontSize:11,position:"end",align:"left",padding:[0,0,0,10]}}}]]}),p={name:"2 · Columns",render:()=>a.jsx(S,{original:a.jsx(k,{title:"Silent for how long",children:a.jsx(w,{fill:!0,marker:{at:3,label:"1 day"},cols:d.map(e=>({label:e.label,n:e.n,tone:e.crit?"crit":"quiet",tip:`${e.label} silent · ${String(e.n)} agents`}))})}),engine:a.jsx(k,{title:"Silent for how long",children:a.jsx(i,{spoken:"Agents by how long they have been silent: 0, 4, 10, 18 and 0, with a day marked",height:210,option:v(d,{fill:!0,markAt:3,markLabel:"1 day"})})}),loses:a.jsxs(a.Fragment,{children:[L," A zero column is ",a.jsx("code",{children:"disabled"})," in the CSS version so it cannot be clicked or focused at all; the engine has no disabled mark, only one with no height.",a.jsx("br",{}),a.jsx("br",{}),"The marker took a second axis to get right. A ",a.jsx("code",{children:"markLine"})," on a category axis cannot sit ",a.jsx("i",{children:"between"})," two columns — asked for index 2.5 it snaps to the nearest category and draws straight through the bar (measured: x 277, where the boundary is 237). It needs an invisible ",a.jsx("code",{children:"value"})," axis spanning 0…n alongside the category one, and a series of its own declared after the bars so the rule draws over them."]})})},m={name:"2b · Columns — every variant",render:()=>a.jsxs("div",{style:{display:"grid",gap:30,width:560},children:[a.jsx(c,{title:"Collectors — fill, three columns, “At capacity” marked",original:a.jsx(k,{title:"How full they are",children:a.jsx(w,{fill:!0,marker:{at:2,label:"At capacity"},cols:B.map(e=>({label:e.label,n:e.n,tone:e.crit?"crit":"quiet",tip:`${e.label} · ${String(e.n)} collectors`}))})}),engine:a.jsx(k,{title:"How full they are",children:a.jsx(i,{spoken:"Collectors by how full they are: 9, 1 and 2, with at-capacity marked",height:210,option:v(B,{fill:!0,markAt:2,markLabel:"At capacity"})})})}),a.jsx(c,{title:"Plain — 132 tall, no marker, every column the chart blue",original:a.jsx(w,{cols:d.map(e=>({label:e.label,n:e.n,tip:`${e.label} silent · ${String(e.n)} agents`}))}),engine:a.jsx(i,{spoken:"Agents by how long they have been silent, plain",height:156,option:v(d,{fill:!1,allTone:"bar"})})}),a.jsx(c,{title:'Plain, tone="crit" — every column red',original:a.jsx(w,{tone:"crit",cols:d.map(e=>({label:e.label,n:e.n,tip:`${e.label} silent · ${String(e.n)} agents`}))}),engine:a.jsx(i,{spoken:"Agents by how long they have been silent, all in the danger red",height:156,option:v(d,{fill:!1,allTone:"crit"})})})]})},O=Array.from({length:24},(e,t)=>{const n={14:97.2,15:96.4,16:95.7,17:97.6};return{label:t===23?"Now":`${String(t).padStart(2,"0")}:00`,value:t===23?98.2:n[t]??98.9+t*37%7/10}}),Ae=(e,t)=>e>=98?t.good:e>=96?t.warn:t.crit,De=e=>({grid:{left:0,right:0,top:0,bottom:0},xAxis:{type:"category",data:O.map(t=>t.label),show:!1},yAxis:{type:"value",show:!1,max:1},series:[{type:"bar",barCategoryGap:"11%",itemStyle:{borderRadius:4},data:O.map(t=>({value:1,itemStyle:{color:Ae(t.value,e)}}))}]}),b={name:"3 · Status blocks",render:()=>a.jsx(S,{original:a.jsx(Se,{blocks:O,axis:["24h ago","12h ago","Now"],label:"Agents sending data, the last 24 hours",what:"sending data"}),engine:a.jsx(i,{spoken:"Agents sending data over 24 hours: steady near 99% with a dip to 95.7% mid-afternoon",height:36,option:De}),loses:a.jsxs(a.Fragment,{children:[L," The legend, the axis words and the quiet note naming the worst period are"," ",a.jsx("b",{children:"not part of the chart at all"})," in the original — they are siblings in the component. Rebuilding the block row on the engine leaves all three to be rebuilt in DOM anyway, which is most of what the component is."]})})},D=Array.from({length:48},(e,t)=>({t,v:Math.min(57,Math.round(2+t*1.25+Math.sin(t/3)*2))})),R=Array.from({length:48},(e,t)=>({t,v:98.6+Math.sin(t/4)*.5-(t>28&&t<34?2.4:0)})),Re=.12,_e=e=>`${String(e)}:00`,Ce=(e,t,n,r,A,je="%")=>h=>{const C=r==="good"?h.good:h.info,$=Math.floor((e.length-1)/2);return{grid:{left:40,right:0,top:8,bottom:22},xAxis:{type:"category",data:e.map(o=>String(o.t)),boundaryGap:!1,axisTick:{show:!1},axisLine:{show:!1},axisLabel:{color:h.mutedText,fontSize:12,interval:o=>o===0||o===$||o===e.length-1,formatter:(o,I)=>I===0?A[0]:I===$?A[1]:A[2]}},yAxis:{type:"value",min:t,max:n,interval:(n-t)/2,axisLine:{show:!1},axisLabel:{color:h.mutedText,fontSize:12,formatter:o=>`${String(o)}${je}`},splitLine:{lineStyle:{color:h.line}}},series:[{type:"line",symbol:"circle",symbolSize:10,showSymbol:!1,lineStyle:{width:2,color:C},itemStyle:{color:C,borderColor:h.ground,borderWidth:2},areaStyle:{color:C,opacity:Re},data:e.map(o=>o.v)}],tooltip:{trigger:"axis",axisPointer:{type:"line"}}}},u={name:"4 · Trend line",render:()=>a.jsx(S,{width:720,original:a.jsx(Le,{points:D,lo:0,hi:60,tone:"good",axis:["17:00","05:00","Now"],tip:(e,t)=>`${t===47?"Now":_e(e.t)} · ${e.v.toFixed(1)}%`}),engine:a.jsx(i,{spoken:"Agents on the current version over twelve hours, rising from 2 to 57 percent",height:180,option:Ce(D,0,60,"good",["17:00","05:00","Now"])}),loses:a.jsxs(a.Fragment,{children:[L," In exchange this is the one that ",a.jsx("b",{children:"gains"})," the most: the original draws its hover with a full-height strip per point and a hand-placed dot, while the engine gives a crosshair and a tooltip that reads every series at the hovered time — which is what makes a second or third line possible at all."]})})},y={name:"4b · Trend line — every variant",render:()=>a.jsx("div",{style:{width:720},children:a.jsx(c,{title:"Info — the neutral blue on a 95–100 scale",original:a.jsx(Le,{points:R,lo:95,hi:100,tone:"info",axis:["17:00","05:00","Now"],tip:e=>`${String(e.t)}:00 · ${e.v.toFixed(1)}%`}),engine:a.jsx(i,{spoken:"Agents sending data over twelve hours, between 95 and 100 percent",height:180,option:Ce(R,95,100,"info",["17:00","05:00","Now"])})})})},s=[{label:"Under 1h",n:0,crit:!1},{label:"1–6h",n:4,crit:!1},{label:"6–24h",n:10,crit:!1},{label:"1–2 days",n:18,crit:!0},{label:"Over 2 days",n:0,crit:!0}],Me=s.reduce((e,t)=>e+t.n,0),Fe=e=>({grid:{left:163,right:106,top:0,bottom:0},xAxis:{type:"value",max:Math.max(...s.map(t=>t.n)),show:!1},yAxis:[{type:"category",inverse:!0,data:s.map(t=>t.label),axisLine:{show:!1},axisTick:{show:!1},axisLabel:{color:e.text,fontSize:13,align:"left",margin:155}},{type:"category",inverse:!0,position:"right",data:s.map(t=>t.label),axisLine:{show:!1},axisTick:{show:!1},axisLabel:{color:e.text,fontSize:13,align:"right",margin:98,formatter:(t,n)=>{const r=s[n];return r===void 0?"":`${T(r.n)} {s|${String(Te(r.n,Me))}%}`},rich:{s:{color:e.mutedText,fontSize:12,padding:[0,0,0,6]}}}}],series:[{type:"bar",barWidth:12,showBackground:!0,backgroundStyle:{color:e.track,borderRadius:4},itemStyle:{borderRadius:4},data:s.map(t=>({value:t.n,itemStyle:{color:t.crit?e.crit:e.quiet}}))}]}),x={name:"1b · Bar list — every variant",render:()=>a.jsxs("div",{style:{display:"grid",gap:30,width:Ee},children:[a.jsx(c,{title:"With a track — 12px bars with round ends, on a pale rail",original:a.jsx(E,{track:!0,rows:s.map(e=>({label:e.label,n:e.n,tone:e.crit?"crit":"quiet",tip:`${e.label} silent · ${T(e.n)} agents`}))}),engine:a.jsx(i,{spoken:"Agents by how long they have been silent, on a track",height:s.length*34,option:Fe})}),a.jsxs("section",{children:[a.jsx("h3",{style:Oe,children:"Empty — the original says so; the engine cannot"}),a.jsx(E,{rows:[]}),a.jsxs("p",{style:{...Ne,marginTop:12},children:["No rows reads ",a.jsx("b",{children:"“Nothing in this scope.”"})," An ECharts option with no data draws an empty plot — axes and all — and has no notion of a sentence to show instead. The caller would have to branch before reaching the chart, which is the component's job and not the engine's."]})]})]})},N=Array.from({length:90},(e,t)=>({label:`Day ${String(t+1)}`,value:[22,23,70,71].includes(t)?96.1+t%2:99.2})),Ve=e=>({grid:{left:0,right:0,top:0,bottom:0},xAxis:{type:"category",data:N.map(t=>t.label),show:!1},yAxis:{type:"value",show:!1,max:1},series:[{type:"bar",barCategoryGap:"18%",itemStyle:{borderRadius:2},data:N.map(t=>({value:1,itemStyle:{color:Ae(t.value,e)}}))}]}),f={name:"3b · Status blocks — every variant",render:()=>a.jsx("div",{style:{width:720},children:a.jsx(c,{title:"Dense — 90 days, the gaps closed to 2",original:a.jsx(Se,{blocks:N,axis:["90 days ago","45 days ago","Now"],label:"Agents sending data, the last 90 days"}),engine:a.jsx(i,{spoken:"Agents sending data over 90 days, with two short dips",height:36,option:Ve})})})};var _,M,F,V,q;g.parameters={...g.parameters,docs:{...(_=g.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
}`,...(F=(M=g.parameters)==null?void 0:M.docs)==null?void 0:F.source},description:{story:"One row per group, its bar scaled to the biggest, the count and share beside it.",...(q=(V=g.parameters)==null?void 0:V.docs)==null?void 0:q.description}}};var z,P,U,W,G;p.parameters={...p.parameters,docs:{...(z=p.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(U=(P=p.parameters)==null?void 0:P.docs)==null?void 0:U.source},description:{story:"One column per group, its count above it. The default fills its card and carries a marker.",...(G=(W=p.parameters)==null?void 0:W.docs)==null?void 0:G.description}}};var H,J,K,Q,X;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(K=(J=m.parameters)==null?void 0:J.docs)==null?void 0:K.source},description:{story:"The other three column variants: `fill` with three columns, and plain in both tones.",...(X=(Q=m.parameters)==null?void 0:Q.docs)==null?void 0:X.description}}};var Y,Z,ee,te,ae;b.parameters={...b.parameters,docs:{...(Y=b.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: '3 · Status blocks',
  render: () => <Pair original={<StatusBlocks blocks={PERIODS} axis={['24h ago', '12h ago', 'Now']} label="Agents sending data, the last 24 hours" what="sending data" />} engine={<EChart spoken="Agents sending data over 24 hours: steady near 99% with a dip to 95.7% mid-afternoon" height={36} option={blocksOption} />} loses={<>
          {NOT_DOM} The legend, the axis words and the quiet note naming the worst period are{' '}
          <b>not part of the chart at all</b> in the original — they are siblings in the component.
          Rebuilding the block row on the engine leaves all three to be rebuilt in DOM anyway, which
          is most of what the component is.
        </>} />
}`,...(ee=(Z=b.parameters)==null?void 0:Z.docs)==null?void 0:ee.source},description:{story:"A status history: one block per period, coloured by its share.",...(ae=(te=b.parameters)==null?void 0:te.docs)==null?void 0:ae.description}}};var ne,re,oe,ie,se;u.parameters={...u.parameters,docs:{...(ne=u.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: '4 · Trend line',
  render: () => <Pair width={720} original={<TrendLine points={ROLLOUT} lo={0} hi={60} tone="good" axis={['17:00', '05:00', 'Now']} tip={(pt, i) => \`\${i === 47 ? 'Now' : hourOf(pt.t)} · \${pt.v.toFixed(1)}%\`} />} engine={<EChart spoken="Agents on the current version over twelve hours, rising from 2 to 57 percent" height={180} option={trendOption(ROLLOUT, 0, 60, 'good', ['17:00', '05:00', 'Now'])} />} loses={<>
          {NOT_DOM} In exchange this is the one that <b>gains</b> the most: the original draws its
          hover with a full-height strip per point and a hand-placed dot, while the engine gives a
          crosshair and a tooltip that reads every series at the hovered time — which is what makes
          a second or third line possible at all.
        </>} />
}`,...(oe=(re=u.parameters)==null?void 0:re.docs)==null?void 0:oe.source},description:{story:"A reading over time: a line, a pale wash under it and a three-step side scale.",...(se=(ie=u.parameters)==null?void 0:ie.docs)==null?void 0:se.description}}};var le,he,de,ce,ge;y.parameters={...y.parameters,docs:{...(le=y.parameters)==null?void 0:le.docs,source:{originalSource:`{
  name: '4b · Trend line — every variant',
  render: () => <div style={{
    width: 720
  }}>
      <Variant title={'Info — the neutral blue on a 95–100 scale'} original={<TrendLine points={SENDING} lo={95} hi={100} tone="info" axis={['17:00', '05:00', 'Now']} tip={pt => \`\${String(pt.t)}:00 · \${pt.v.toFixed(1)}%\`} />} engine={<EChart spoken="Agents sending data over twelve hours, between 95 and 100 percent" height={180} option={trendOption(SENDING, 95, 100, 'info', ['17:00', '05:00', 'Now'])} />} />
    </div>
}`,...(de=(he=y.parameters)==null?void 0:he.docs)==null?void 0:de.source},description:{story:"The other tone: the neutral blue, on a zoomed scale.",...(ge=(ce=y.parameters)==null?void 0:ce.docs)==null?void 0:ge.description}}};var pe,me,be,ue,ye;x.parameters={...x.parameters,docs:{...(pe=x.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
}`,...(be=(me=x.parameters)==null?void 0:me.docs)==null?void 0:be.source},description:{story:"Everything the bar list can be beyond its default.",...(ye=(ue=x.parameters)==null?void 0:ue.docs)==null?void 0:ye.description}}};var xe,fe,we,ve,ke;f.parameters={...f.parameters,docs:{...(xe=f.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  name: '3b · Status blocks — every variant',
  render: () => <div style={{
    width: 720
  }}>
      <Variant title="Dense — 90 days, the gaps closed to 2" original={<StatusBlocks blocks={DENSE} axis={['90 days ago', '45 days ago', 'Now']} label="Agents sending data, the last 90 days" />} engine={<EChart spoken="Agents sending data over 90 days, with two short dips" height={36} option={denseOption} />} />
    </div>
}`,...(we=(fe=f.parameters)==null?void 0:fe.docs)==null?void 0:we.source},description:{story:"Past 60 blocks the gaps close.",...(ke=(ve=f.parameters)==null?void 0:ve.docs)==null?void 0:ke.description}}};const yt=["BarListLikeness","ColumnsLikeness","ColumnsVariants","StatusBlocksLikeness","TrendLineLikeness","TrendLineVariants","BarListVariants","StatusBlocksVariants"];export{g as BarListLikeness,x as BarListVariants,p as ColumnsLikeness,m as ColumnsVariants,b as StatusBlocksLikeness,f as StatusBlocksVariants,u as TrendLineLikeness,y as TrendLineVariants,yt as __namedExportsOrder,ut as default};
//# sourceMappingURL=ChartLikeness.stories-oOvVmnAz.js.map
