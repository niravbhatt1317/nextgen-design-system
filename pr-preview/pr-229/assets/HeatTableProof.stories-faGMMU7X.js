import{j as s}from"./iframe-DmzOCkeP.js";import{E as Z}from"./EChart-DHAqhnFu.js";import{P as G,V as U}from"./likenessParts-Bxjkn4sd.js";import{H as I}from"./HeatTable-p8EdS5Ed.js";import{f as v,s as K}from"./chartFormat-BOSPnXVm.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./weight-Gladly2-.js";/* empty css              */import"./Tooltip-DJ1XzvRt.js";import"./index-xyej2I64.js";import"./index-C8cOWhNF.js";import"./index-CvnY7eOz.js";import"./index-L0A1pmFK.js";import"./index-OCGlYRRa.js";import"./index-Bm3NklZc.js";import"./index-BM360_Cl.js";import"./index-DsdZrRk4.js";import"./index-DmdedzKZ.js";import"./index-C3EHPElv.js";import"./index-C4lv04Lu.js";import"./index-C8uN48af.js";import"./index-ChctgI7m.js";import"./index-C9p59owv.js";const Te={title:"New Components/Chart/The move onto ECharts/The heat table",parameters:{layout:"padded",docs:{description:{component:["The one chart that stayed hand-drawn, beside the engine drawing the same thing.","","The heat table is a real `<table>` and it stays one: its job is lookup, and table markup","is what gives a screen reader the row and column headers, and everyone else text","selection and find-in-page. An `<svg>` gives one label for the whole picture. The ruling","is in `DECISIONS.md` under 2026-12-13; this page is the evidence behind it.","","Everything below the pair is what the move would have cost, measured rather than guessed."].join(`
`)}}}},y=["Silent","With a problem","Crashing module","Over budget","Behind 7.4.0"],A=[32,50,125,24,1048].map(e=>e/2134),C=[{label:"Retail stores",n:1075,counts:[16,27,66,15,528]},{label:"Retail core",n:1059,counts:[16,23,59,9,520]}],J=(e,t,a)=>{if(e===0)return 0;const r=e/t/(a||1);return r<.5?1:r<.9?2:r<1.2?3:r<2?4:5},u={w:14,h:10,gap:2,radius:4},M=28,D=40,V=D+2,w=56,H=210,S=H-10,q=e=>w+e*V+M,O=(e,t)=>{const a=document.createElement("canvas").getContext("2d");return a===null?e.length*6.3:(a.font=t,a.measureText(e).width)},Q=(e,t,a,r)=>{const d="500 12px "+r.font,p="13px "+r.font,o=(i,l,n,h,c)=>({type:"text",left:l,top:n,style:{text:i,fill:c,font:h}});return[o(t,8,w-22,d,r.mutedText),o(a,S-O(a,d),w-22,d,r.mutedText),...e.map((i,l)=>{const n=v(i.n);return o(n,S-O(n,p),w+l*V+(D-20)/2,p,r.mutedText)})]},X=e=>{const t="12px "+e.font,a="Worse than the fleet",r="Better than the fleet",d=u.w*5+u.gap*4,p=O(a,t),o=(i,l)=>({type:"text",right:l,bottom:0,style:{text:i,fill:e.mutedText,font:t}});return[o(a,0),...e.scaleA.map((i,l)=>({type:"rect",right:p+4+(4-l)*(u.w+u.gap),bottom:3,shape:{width:u.w,height:u.h,r:u.radius},style:{fill:i}})),o(r,p+4+d+4)]},B=(e,t,a,r,d,p)=>o=>{const i=[o.muted,...o.scaleA],l=e.flatMap((n,h)=>n.counts.map((c,m)=>[m,h,J(c,n.n,a[m]??0),c]));return{grid:{left:H,right:10,top:w,bottom:M},graphic:{elements:[...Q(e,d,p,o),...X(o)]},visualMap:{type:"piecewise",show:!1,dimension:2,pieces:i.map((n,h)=>({value:h,color:n}))},xAxis:[{type:"category",data:t,position:"top",axisTick:{show:!1},axisLine:{show:!1},axisLabel:{show:!1}},{type:"value",position:"top",min:0,max:t.length,interval:1,axisTick:{show:!1},axisLine:{show:!1},splitLine:{show:!1},axisLabel:{color:o.mutedText,fontSize:12,lineHeight:16,fontWeight:500,align:"right",showMaxLabel:!0,hideOverlap:!1,formatter:n=>t[n-1]??"",padding:[0,8,0,0],width:76,overflow:"break"}}],yAxis:{type:"category",inverse:!0,data:e.map(n=>n.label),axisTick:{show:!1},axisLine:{show:!1},axisLabel:{color:o.text,fontSize:13,fontWeight:500,align:"left",margin:H-8}},series:[{type:"heatmap",data:l,label:{show:!0,silent:!0,position:"insideRight",align:"right",padding:[0,6,0,0],formatter:({value:n})=>{var g;const[,h,c,m]=n,x=((g=e[h??0])==null?void 0:g.n)??1;return`{n|${String(m)}}
{${(c??0)>=4?"dark":"pale"}|${String(K(m??0,x))}%}`},rich:{n:{fontSize:13,color:o.text,lineHeight:18},pale:{fontSize:12,color:o.mutedText,lineHeight:16},dark:{fontSize:12,color:o.text,lineHeight:16}}},itemStyle:{borderColor:o.ground,borderWidth:1,borderRadius:4},emphasis:{disabled:!1,itemStyle:{color:"inherit",borderColor:o.text}},tooltip:{formatter:n=>{const[h,c,,m]=n.value??[],x=e[c??0],g=t[h??0];return x===void 0||g===void 0?"":`${x.label} · ${g} · ${v(m??0)} ${r}`}}}]}},b={name:"6 · Heat table",render:()=>s.jsx(G,{width:560,original:s.jsx(I,{head:"Zone",countLabel:"Agents",cols:y,rows:C.map(e=>({label:e.label,n:e.n,cells:e.counts.map((t,a)=>({n:t,of:e.n,fleetRate:A[a]??0,tip:`${e.label} · ${y[a]??""} · ${v(t)} agents`,onPick:()=>{}}))}))}),engine:s.jsx(Z,{spoken:"Two zones by five problems, each cell shaded against the whole fleet's rate",height:q(C.length),option:B(C,y,A,"agents","Zone","Agents")}),loses:s.jsxs(s.Fragment,{children:[s.jsx("b",{children:"Ruled against, and this pair is why (Nirav, 2026-12-13)."})," Every other chart on these pages moved onto the engine. This one did not, and the reason is structural:"," ",s.jsxs("b",{children:["the original is a ",s.jsx("code",{children:"<table>"})]})," ","— real headers, a count column, a row a screen reader can walk. A heat map series is a grid of coloured squares with no semantics at all. The table is read by looking DOWN a row and ACROSS a column, and that is what a table is for: its markup gives a screen reader"," ",s.jsx("i",{children:"“Retail stores, Silent, 16”"})," from the headers alone, and gives everyone text selection and find-in-page. An ",s.jsx("code",{children:"<svg>"})," gives one label for the whole picture.",s.jsx("br",{}),s.jsx("br",{}),"The engine CAN draw it — that is what the right-hand side is for, and it is kept so that nobody has to re-derive it. It also shades in six fixed steps where ECharts' heat map wants a continuous range, so the levels are computed per cell as they are here. The rule this settled on:"," ",s.jsx("b",{children:"every chart on the engine, and the thing that is not a chart stays what it is."})," If you would reach for Cmd-F in it, it is a table."]})})},T=["Not reporting","Module fault","At capacity","Unverified build","Behind 4.9.0"],k=[1,1,2,2,14].map(e=>e/14),E=[{label:"zone-fra-eu-1",n:2,counts:[1,1,0,0,2]},{label:"zone-iad-east-1",n:2,counts:[0,0,0,0,2]},{label:"zone-sfo-west",n:2,counts:[0,0,1,0,2]},{label:"No zone",n:1,counts:[0,0,0,0,1]}],f={name:"6b · Heat table — every variant",render:()=>s.jsx("div",{style:{width:560},children:s.jsx(U,{title:"Collectors by network zone — most cells none or all",original:s.jsx(I,{head:"Network zone",countLabel:"Collectors",cols:T,rows:E.map(e=>({label:e.label,n:e.n,cells:e.counts.map((t,a)=>({n:t,of:e.n,fleetRate:k[a]??0,tip:`${e.label} · ${T[a]??""} · ${v(t)} collectors`,onPick:()=>{}}))}))}),engine:s.jsx(Z,{spoken:"Four network zones by five problems",height:q(E.length),option:B(E,T,k,"collectors","Network zone","Collectors")})})})};var _,L,R,F,N;b.parameters={...b.parameters,docs:{...(_=b.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
  }))} />} engine={<EChart spoken="Two zones by five problems, each cell shaded against the whole fleet's rate" height={heatHeight(HEAT_ROWS.length)} option={heatOptionFor(HEAT_ROWS, HEAT_COLS, WHOLE_RATE, 'agents', 'Zone', 'Agents')} />} loses={<>
          <b>Ruled against, and this pair is why (Nirav, 2026-12-13).</b> Every other chart on these
          pages moved onto the engine. This one did not, and the reason is structural:{' '}
          <b>
            the original is a <code>&lt;table&gt;</code>
          </b>{' '}
          — real headers, a count column, a row a screen reader can walk. A heat map series is a
          grid of coloured squares with no semantics at all. The table is read by looking DOWN a row
          and ACROSS a column, and that is what a table is for: its markup gives a screen reader{' '}
          <i>&ldquo;Retail stores, Silent, 16&rdquo;</i> from the headers alone, and gives everyone
          text selection and find-in-page. An <code>&lt;svg&gt;</code> gives one label for the whole
          picture.
          <br />
          <br />
          The engine CAN draw it — that is what the right-hand side is for, and it is kept so that
          nobody has to re-derive it. It also shades in six fixed steps where ECharts&apos; heat map
          wants a continuous range, so the levels are computed per cell as they are here. The rule
          this settled on:{' '}
          <b>every chart on the engine, and the thing that is not a chart stays what it is.</b> If
          you would reach for Cmd-F in it, it is a table.
        </>} />
}`,...(R=(L=b.parameters)==null?void 0:L.docs)==null?void 0:R.source},description:{story:"Groups by problem, each cell shaded against the whole's rate.",...(N=(F=b.parameters)==null?void 0:F.docs)==null?void 0:N.description}}};var j,z,W,$,P;f.parameters={...f.parameters,docs:{...(j=f.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
    }))} />} engine={<EChart spoken="Four network zones by five problems" height={heatHeight(CF_ZONES.length)} option={heatOptionFor(CF_ZONES, CF_COLS, CF_WHOLE, 'collectors', 'Network zone', 'Collectors')} />} />
    </div>
}`,...(W=(z=f.parameters)==null?void 0:z.docs)==null?void 0:W.source},description:{story:"Collectors by network zone: a handful each, so most cells are none or all.",...(P=($=f.parameters)==null?void 0:$.docs)==null?void 0:P.description}}};const Ee=["HeatTableLikeness","HeatTableVariants"];export{b as HeatTableLikeness,f as HeatTableVariants,Ee as __namedExportsOrder,Te as default};
//# sourceMappingURL=HeatTableProof.stories-faGMMU7X.js.map
