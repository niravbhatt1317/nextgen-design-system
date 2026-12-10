import{j as e}from"./iframe-BUL3DYCG.js";import{p as k,T as x,N as h,m as a,r as V,d as Z,C as v,h as u,c as j}from"./colorLab-bUkoL-RH.js";import"./preload-helper-Dp1pzeXC.js";import"./Tooltip-eCBhv5a3.js";import"./index-CF4XVKvj.js";import"./index-CLEaju6Y.js";import"./index-BC5oZebS.js";import"./index-DoZiJ53x.js";import"./index-t9pfmpgf.js";import"./index-CbsGHjIi.js";import"./index-DTgo7Uho.js";import"./index-WWb2YXbG.js";import"./index-CYGyjROc.js";import"./index-B27GTmol.js";import"./index-Bk4qYRYO.js";import"./index-BC-RP49h.js";import"./index-Cb08I6CW.js";import"./index-BaTqbwXi.js";import"./index-CcRgbaMz.js";const g=["Bar list","Columns","Heat table","Histogram","Stacked bars","Status blocks","Trend line"],ee=[{token:"chart-good",job:"the mark is healthy",charts:["Bar list","Stacked bars","Status blocks","Trend line"]},{token:"chart-warn",job:"the mark needs attention",charts:["Stacked bars","Status blocks"]},{token:"chart-crit",job:"the mark is in trouble",charts:["Bar list","Columns","Histogram","Stacked bars","Status blocks"]}],te=[{token:"chart-info",job:"a neutral line",charts:["Trend line"]},{token:"chart-bar",job:"a count bar",charts:["Bar list","Columns","Histogram"]}],ae=[1,2,3,4,5].map(t=>({token:`chart-s${String(t)}`,job:t===1?"the lightest cell — nearly nothing":`level ${String(t)} of five`,charts:["Heat table"]})),se=[...ee,...te,...ae],ne=[{token:"chart-categorical-1",job:"series one — indigo-60, a step we already ship",charts:[]},{token:"chart-categorical-2",job:"series two — magenta-50, a step we already ship",charts:[]},{token:"chart-categorical-3",job:"series three — lime-60, a step we already ship",charts:[]},{token:"chart-categorical-4",job:"series four — rust, new",charts:[]},{token:"chart-categorical-5",job:"series five — violet, new",charts:[]},{token:"chart-categorical-6",job:"series six — teal, new, only past five series",charts:[]},{token:"chart-categorical-7",job:"series seven — cyan, new, only past five series",charts:[]},{token:"chart-categorical-8",job:"series eight — plum, new, only past five series",charts:[]}],oe=[{token:"chart-quiet",job:"a de-emphasised mark on the card — a column, a bar",charts:["Bar list","Columns"]},{token:"chart-neutral",job:"the same intent against other marks — a stacked segment, a legend key",charts:["Stacked bars"]}],ie=[1,2,3,4,5].map(t=>({token:`chart-seq-b-${String(t)}`,job:t===1?"the lightest step — nearly nothing":`level ${String(t)} of five`,charts:[]})),re=[{token:"border",job:"the axis rule and every gridline",where:"border-bottom, stroke",charts:["Columns","Histogram","Stacked bars","Trend line"]},{token:"muted",job:"a cell with no data at all",where:"background on [data-level='0']",charts:["Heat table"]},{token:"muted-foreground",job:"axis numbers, captions, the footnote under a chart",where:"color",charts:["Columns","Heat table","Histogram","Stacked bars","Status blocks","Trend line"]},{token:"foreground",job:"a figure beside a mark, and the focus outline",where:"color, outline",charts:["Bar list","Columns","Heat table","Histogram","Stacked bars","Status blocks"]},{token:"background",job:"the 2px ring that keeps a dot off the line behind it",where:"box-shadow, color",charts:["Stacked bars","Trend line"]},{token:"accent",job:"the row or bin under the pointer",where:"background on :hover",charts:["Bar list","Histogram"]},{token:"secondary",job:"the row under the pointer",where:"background on :hover",charts:["Stacked bars"]},{token:"ring",job:"the focus ring on a cell, a row, a legend button",where:"outline on :focus-visible",charts:["Heat table","Stacked bars"]},{token:"neutral-20",job:"the empty part of a bar track, and a legend button hovered",where:"background",charts:["Bar list","Stacked bars"]},{token:"neutral-30",job:"the edge of a legend button hovered",where:"border-color",charts:["Stacked bars"]},{token:"neutral-90",job:"the second line of a row name, and the side figures",where:"color",charts:["Stacked bars"]}],c={textAlign:"left",padding:"8px 10px",borderBottom:"1px solid hsl(var(--mdt-border))",fontSize:11.5,fontWeight:600,letterSpacing:"0.02em",textTransform:"uppercase",color:"hsl(var(--mdt-muted-foreground))",whiteSpace:"nowrap"},s={padding:"9px 10px",borderBottom:"1px solid hsl(var(--mdt-border))",fontSize:13,verticalAlign:"middle"},S={mark:3,fill:4.5,quiet:0},he={mark:["On light card","On dark card"],fill:["Text on it, light","Text on it, dark"],quiet:["On light card","On dark card"]},T=(t,r,o)=>t==="fill"?j(u(r,"--mdt-foreground"),o):j(o,u(r,"--mdt-card")),A=({value:t,floor:r})=>{const o=t<r;return e.jsx("span",{style:{...a,fontSize:12,fontWeight:o?700:400,color:o?"hsl(var(--mdt-red-70))":"hsl(var(--mdt-muted-foreground))"},children:t===0?"—":`${t.toFixed(2)}:1`})},le=({mark:t,light:r,dark:o,measure:n})=>{const l=`--mdt-${t.token}`,d=u(r,l),i=u(o,l,r);return e.jsxs("tr",{children:[e.jsx("td",{style:{...s,...a,whiteSpace:"nowrap"},children:l}),e.jsx("td",{style:s,children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("div",{style:{width:54},children:e.jsx(v,{hex:d,token:`${l} (light)`,height:26})}),e.jsx("span",{style:{...a,fontSize:12},children:d===""?"missing":d})]})}),e.jsx("td",{style:s,children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("div",{style:{width:54},children:e.jsx(v,{hex:i,token:`${l} (dark)`,height:26})}),e.jsx("span",{style:{...a,fontSize:12},children:i===""?"missing":i})]})}),e.jsx("td",{style:s,children:e.jsx(A,{value:T(n,r,d),floor:S[n]})}),e.jsx("td",{style:s,children:e.jsx(A,{value:T(n,o,i),floor:S[n]})}),e.jsx("td",{style:{...s,color:"hsl(var(--mdt-muted-foreground))"},children:t.job})]})},m=({heading:t,lead:r,marks:o,measure:n})=>{const l=V(),d=Z();return e.jsxs("section",{style:{marginBottom:34},children:[e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:t}),e.jsx("p",{style:{margin:"0 0 12px",fontSize:13,maxWidth:"72ch",lineHeight:1.6,color:"hsl(var(--mdt-muted-foreground))"},children:r}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:760},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","Light","Dark",...he[n],"What it means"].map(i=>e.jsx("th",{style:c,children:i},i))})}),e.jsx("tbody",{children:o.map(i=>e.jsx(le,{mark:i,light:l,dark:d,measure:n},i.token))})]})})]})},Ee={title:"Foundation/Colors/Charts",parameters:{layout:"fullscreen",docs:{description:{component:["Every `--mdt-chart-*` colour — the only tokens in the system that paint a data mark —","and the general tokens the charts borrow for everything that is not data.","","**Light and dark are side by side on every row**, both read live from the stylesheet, so","a pair cannot go stale and dark is never a guess. Click any swatch to copy its hex.","","Two sets, ruled two months apart. The **status, magnitude and scale** tokens landed","2026-10-28, from the ten Pranjal picked for the console’s Health charts on 2026-10-15.","The **series palette** — eight colours for identity, two greys, and a second magnitude","scale — was ruled by Nirav on 2026-12-10 as the first of three chart themes.","","See [Palette](?path=/docs/foundation-colors-palette--docs) for the twelve families every","other colour in the system comes from."].join(`
`)}}}},p={render:()=>e.jsxs("div",{style:k,children:[e.jsx(x,{lead:"The ten that answer “how good” and “how much”. The eight that answer “which one” are on the Series page. Every hex is read from the running stylesheet; click a swatch to copy it.",children:"Chart colours"}),e.jsx(m,{heading:"Status — reserved",lead:"A verdict about the thing being measured. These are reserved: a chart never reaches for one of them because it has run out of series colours, and they always ship with a legend or a label, never colour alone.",marks:ee,measure:"mark"}),e.jsx(m,{heading:"Magnitude — no verdict",lead:"How much, not how bad. A count bar and a neutral line, for the charts that measure something without judging it.",marks:te,measure:"mark"}),e.jsx(m,{heading:"Scale A — one hue, five steps",lead:"A ramp, and the one place a chart colour means a quantity rather than a state. Lighter is less. Addressable as chart-seq-a-1…5 as well, which is how Scale B is addressed; the s1…s5 names stay because a published name never leaves.",marks:ae,measure:"fill"}),e.jsxs(h,{children:[e.jsx("b",{children:"The amber is the one to watch."})," Its ratio against the light card is measured above and sits well under 3:1, so a chart that uses it carries a legend or a one-line note — colour alone would not be readable. That was known when the ten landed and is recorded in"," ",e.jsx("code",{style:a,children:"TOKENS.md"}),"."]})]})},b={render:()=>e.jsxs("div",{style:k,children:[e.jsx(x,{lead:"Eight colours that answer “which one”, and nothing else. Ruled 2026-12-10; the first of three chart themes.",children:"The series palette"}),e.jsxs(h,{children:[e.jsx("b",{children:"Two rules, and they are the whole of it."}),e.jsx("br",{}),e.jsx("b",{children:"1 · Assign in order, never cycle."})," The first series in a chart is"," ",e.jsx("code",{style:a,children:"categorical-1"}),", the second ",e.jsx("code",{style:a,children:"categorical-2"}),". A ninth series is never a generated hue — it folds into “Other”, or the chart becomes small multiples. Colour follows the entity, never its rank, so a filter that removes a series must not repaint the ones that survive.",e.jsx("br",{}),e.jsx("b",{children:"2 · Never mix these with status."})," ",e.jsx("code",{style:a,children:"chart-good"}),","," ",e.jsx("code",{style:a,children:"warn"})," and ",e.jsx("code",{style:a,children:"crit"})," answer “how bad”. These answer “which one”. A chart that shows both in the same plot teaches people that a colour means two different things, and the reserved set stops meaning anything."]}),e.jsx(m,{heading:"Series — identity, no verdict",lead:"All 28 pairs measure ΔE 15.1 or better in OKLab, in both themes, and every value clears 3:1 against its own surface. Past five series separation falls off — 6, 7 and 8 are for the charts that genuinely need them, and they still carry a legend.",marks:ne,measure:"mark"}),e.jsx(m,{heading:"Grey — no story to tell",lead:"Not one token, because it is not one job. A column on a card only has to recede from the card. A stacked segment sits against its neighbours, where the lighter grey would disappear instead of reading as a deliberate choice. Both point at ramp steps the charts were already naming directly.",marks:oe,measure:"quiet"}),e.jsxs(h,{children:[e.jsx("b",{children:"The faintness is the point, so these two carry no floor."})," ",e.jsx("code",{style:a,children:"chart-quiet"})," measures about 1.5:1 against the light card — well under what a mark wants — and that is the design, not a defect: it is the mark you are being asked not to look at. Every chart that uses it prints the figure as text beside it (",e.jsx("code",{style:a,children:"mdt-chart-col__n"}),", ",e.jsx("code",{style:a,children:"mdt-chart-bar__v"}),"), so colour is never the only thing carrying the value."]}),e.jsx(m,{heading:"Scale B — magnitude, second hue",lead:"Generated on the exact lightness and chroma curve of the blue scale above, at the rust hue, so the two behave identically and differ only in hue. Two is this theme's cap: a third drops the worst pair from ΔE 18.3 to 13.3 at the two steps where hue still does any work.",marks:ie,measure:"fill"}),e.jsxs(h,{children:[e.jsx("b",{children:"Where the dark values come from."})," Not from the Category ramps. Their dark generation collapses eleven steps onto four near-white pastels that sit ΔE 2.1 apart, which cannot carry eight series. Dark here is the light set lifted by a constant +0.08 in OKLab lightness — holding the lift constant is what keeps the two themes reading as one family — except 6 and 7, hand-picked because the plain lift put dark teal and dark cyan at a colour-blind ΔE of 4.3."]})]})},y={render:()=>e.jsxs("div",{style:k,children:[e.jsx(x,{lead:"Data rows first — the colour is the information. Chrome rows after — the colour is the furniture. Seven charts, and no chart uses more than five of the ten.",children:"Which chart uses which"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:820},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:c,children:"Token"}),g.map(t=>e.jsx("th",{style:{...c,textAlign:"center"},children:t},t))]})}),e.jsxs("tbody",{children:[e.jsx("tr",{children:e.jsx("td",{colSpan:g.length+1,style:{...s,...c,borderBottom:"none",paddingTop:16},children:"Data — the colour is the value"})}),se.map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{...s,...a,whiteSpace:"nowrap"},children:`--mdt-${t.token}`}),g.map(r=>e.jsx("td",{style:{...s,textAlign:"center"},children:t.charts.includes(r)?e.jsx("span",{"aria-label":`${t.token} is used by ${r}`,style:{display:"inline-block",width:9,height:9,borderRadius:999,background:`hsl(var(--mdt-${t.token}))`,boxShadow:"0 0 0 1px hsl(var(--mdt-border))"}}):e.jsx("span",{style:{color:"hsl(var(--mdt-neutral-40))"},"aria-hidden":"true",children:"·"})},r))]},t.token)),e.jsx("tr",{children:e.jsx("td",{colSpan:g.length+1,style:{...s,...c,borderBottom:"none",paddingTop:20},children:"Chrome — the colour is the furniture"})}),re.map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{...s,...a,whiteSpace:"nowrap"},children:`--mdt-${t.token}`}),g.map(r=>e.jsx("td",{style:{...s,textAlign:"center"},children:e.jsx("span",{style:{color:t.charts.includes(r)?"hsl(var(--mdt-foreground))":"hsl(var(--mdt-neutral-40))"},children:t.charts.includes(r)?"•":"·"})},r))]},t.token))]})]})}),e.jsxs(h,{children:[e.jsx("b",{children:"Read the two halves differently."})," A data row answers “what does this colour say”. A chrome row answers “what is this part of the chart made of” — an axis rule, an empty track, a hover ground — and would mean nothing as a series colour. The heat table is the only chart that uses the five-step scale, and the trend line the only one that uses ",e.jsx("code",{style:a,children:"--mdt-chart-info"}),"."]})]})},f={render:()=>e.jsxs("div",{style:k,children:[e.jsx(x,{lead:"Eleven general tokens, none of which carries a data value. This is why a chart has no colours of its own for a grid, a hover or a label — it uses the system's.",children:"The furniture"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:760},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","Light","Dark","Its job here","What it sets"].map(t=>e.jsx("th",{style:c,children:t},t))})}),e.jsx("tbody",{children:re.map(t=>{const r=V(),o=Z(),n=`--mdt-${t.token}`;return e.jsxs("tr",{children:[e.jsx("td",{style:{...s,...a,whiteSpace:"nowrap"},children:n}),e.jsx("td",{style:s,children:e.jsx("div",{style:{width:54},children:e.jsx(v,{hex:u(r,n),token:`${n} (light)`,height:22})})}),e.jsx("td",{style:s,children:e.jsx("div",{style:{width:54},children:e.jsx(v,{hex:u(o,n),token:`${n} (dark)`,height:22})})}),e.jsx("td",{style:s,children:t.job}),e.jsx("td",{style:{...s,...a,fontSize:11.5},children:t.where})]},t.token)})})]})}),e.jsxs(h,{children:[e.jsx("b",{children:"Three of these are raw ramp steps, not semantic names"})," —"," ",e.jsx("code",{style:a,children:"neutral-20"}),", ",e.jsx("code",{style:a,children:"neutral-30"})," and"," ",e.jsx("code",{style:a,children:"neutral-90"}),". Every one of them is a token, so no rule is broken, but the rest of the library reaches for ",e.jsx("code",{style:a,children:"border"}),","," ",e.jsx("code",{style:a,children:"muted"})," and ",e.jsx("code",{style:a,children:"muted-foreground"})," for the same three jobs. Worth settling before the charts grow."]})]})},w={render:()=>e.jsxs("div",{style:k,children:[e.jsx(x,{lead:"Two of the three gaps this page carried were closed by the 2026-12-10 ruling. What is left, and what the ruling opened, is below — none of it is a colour to invent.",children:"What is missing"}),e.jsxs(h,{children:[e.jsx("b",{children:"Closed 2026-12-10."}),e.jsx("br",{}),e.jsx("b",{children:"The quiet tone had no token."})," It reached straight into the neutral ramp, at two different steps depending on the chart. It now has two:"," ",e.jsx("code",{style:a,children:"chart-quiet"})," for a mark on the card and"," ",e.jsx("code",{style:a,children:"chart-neutral"})," for a mark against other marks. Same two ramp steps, so nothing moved a pixel — the role is what is named now.",e.jsx("br",{}),e.jsx("b",{children:"There was no series palette."})," There is one:"," ",e.jsx("code",{style:a,children:"chart-categorical-1…8"})," on the"," ",e.jsx("a",{href:"?path=/docs/foundation-colors-charts--the-series",children:"Series"})," page, with its own dark values rather than the Category ramps’, because those collapse onto four near-white pastels in dark."]}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"26px 0 4px"},children:"1 — the amber is under 3:1 against the light card"}),e.jsx("p",{style:{margin:"0 0 22px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},children:"Measured on the Marks page above, not asserted here. It ships with that known, and the mitigation is a legend or a label on every chart that uses it. It is not a colour to quietly brighten."}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"2 — there is no divergent scale"}),e.jsx("p",{style:{margin:"0 0 22px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},children:"Nothing here answers “above or below a baseline” — faster and slower than target, over and under budget, a change that can go either way. A sequential scale cannot do it: it has one hue and one direction. That needs two poles and a neutral midpoint, and the only pair that holds in both themes is magenta ↔ cyan; red ↔ blue breaks in dark, where the lightness stops climbing. Ruled but not built."}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"3 — two of the three chart themes are not built"}),e.jsxs("p",{style:{margin:"0 0 8px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},children:["The 2026-12-10 ruling set three: ",e.jsx("b",{children:"Default"})," (this one), ",e.jsx("b",{children:"Calm"})," for dense operational dashboards, and ",e.jsx("b",{children:"Lively"})," for surfaces people read rather than operate. Only Default exists. A chart asking for either of the others today has nothing to reach for."]}),e.jsxs(h,{children:[e.jsx("b",{children:"Lively is blocked on a capability, not on a decision."})," Three of its sixteen values sit under 3:1 on their own surface, which is legal for a large fill carrying a legend, a label and a table view, and illegal for a 2px line or an 8px marker. Something has to enforce that split before the tokens ship, or the tokens are a trap. Calm is blocked on nothing but sequence, and is the next one."]})]})};var C,W,E,H,N;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="The ten that answer “how good” and “how much”. The eight that answer “which one” are on the Series page. Every hex is read from the running stylesheet; click a swatch to copy it.">
        Chart colours
      </Title>
      <Group heading="Status — reserved" lead="A verdict about the thing being measured. These are reserved: a chart never reaches for one of them because it has run out of series colours, and they always ship with a legend or a label, never colour alone." marks={STATUS} measure="mark" />
      <Group heading="Magnitude — no verdict" lead="How much, not how bad. A count bar and a neutral line, for the charts that measure something without judging it." marks={MAGNITUDE} measure="mark" />
      <Group heading="Scale A — one hue, five steps" lead="A ramp, and the one place a chart colour means a quantity rather than a state. Lighter is less. Addressable as chart-seq-a-1…5 as well, which is how Scale B is addressed; the s1…s5 names stay because a published name never leaves." marks={SCALE} measure="fill" />
      <Note>
        <b>The amber is the one to watch.</b> Its ratio against the light card is measured above and
        sits well under 3:1, so a chart that uses it carries a legend or a one-line note — colour
        alone would not be readable. That was known when the ten landed and is recorded in{' '}
        <code style={mono}>TOKENS.md</code>.
      </Note>
    </div>
}`,...(E=(W=p.parameters)==null?void 0:W.docs)==null?void 0:E.source},description:{story:`The ten colours a chart may paint a mark with, in the three jobs they do. Nothing
else in the system is allowed to carry a value, and nothing here is allowed to
carry anything else.`,...(N=(H=p.parameters)==null?void 0:H.docs)==null?void 0:N.description}}};var R,q,$,B,I;b.parameters={...b.parameters,docs:{...(R=b.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Eight colours that answer “which one”, and nothing else. Ruled 2026-12-10; the first of three chart themes.">
        The series palette
      </Title>
      <Note>
        <b>Two rules, and they are the whole of it.</b>
        <br />
        <b>1 · Assign in order, never cycle.</b> The first series in a chart is{' '}
        <code style={mono}>categorical-1</code>, the second <code style={mono}>categorical-2</code>.
        A ninth series is never a generated hue — it folds into “Other”, or the chart becomes small
        multiples. Colour follows the entity, never its rank, so a filter that removes a series must
        not repaint the ones that survive.
        <br />
        <b>2 · Never mix these with status.</b> <code style={mono}>chart-good</code>,{' '}
        <code style={mono}>warn</code> and <code style={mono}>crit</code> answer “how bad”. These
        answer “which one”. A chart that shows both in the same plot teaches people that a colour
        means two different things, and the reserved set stops meaning anything.
      </Note>
      <Group heading="Series — identity, no verdict" lead="All 28 pairs measure ΔE 15.1 or better in OKLab, in both themes, and every value clears 3:1 against its own surface. Past five series separation falls off — 6, 7 and 8 are for the charts that genuinely need them, and they still carry a legend." marks={SERIES} measure="mark" />
      <Group heading="Grey — no story to tell" lead="Not one token, because it is not one job. A column on a card only has to recede from the card. A stacked segment sits against its neighbours, where the lighter grey would disappear instead of reading as a deliberate choice. Both point at ramp steps the charts were already naming directly." marks={GREYS} measure="quiet" />
      <Note>
        <b>The faintness is the point, so these two carry no floor.</b>{' '}
        <code style={mono}>chart-quiet</code> measures about 1.5:1 against the light card — well
        under what a mark wants — and that is the design, not a defect: it is the mark you are being
        asked not to look at. Every chart that uses it prints the figure as text beside it (
        <code style={mono}>mdt-chart-col__n</code>, <code style={mono}>mdt-chart-bar__v</code>), so
        colour is never the only thing carrying the value.
      </Note>
      <Group heading="Scale B — magnitude, second hue" lead="Generated on the exact lightness and chroma curve of the blue scale above, at the rust hue, so the two behave identically and differ only in hue. Two is this theme's cap: a third drops the worst pair from ΔE 18.3 to 13.3 at the two steps where hue still does any work." marks={SEQ_B} measure="fill" />
      <Note>
        <b>Where the dark values come from.</b> Not from the Category ramps. Their dark generation
        collapses eleven steps onto four near-white pastels that sit ΔE 2.1 apart, which cannot
        carry eight series. Dark here is the light set lifted by a constant +0.08 in OKLab lightness
        — holding the lift constant is what keeps the two themes reading as one family — except 6
        and 7, hand-picked because the plain lift put dark teal and dark cyan at a colour-blind ΔE
        of 4.3.
      </Note>
    </div>
}`,...($=(q=b.parameters)==null?void 0:q.docs)==null?void 0:$.source},description:{story:`The Default chart theme: eight colours for identity, two greys for de-emphasis, and a
second magnitude scale beside the blue one. Every hex is read live, light and dark.`,...(I=(B=b.parameters)==null?void 0:B.docs)==null?void 0:I.description}}};var z,O,D,L,M;y.parameters={...y.parameters,docs:{...(z=y.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Data rows first — the colour is the information. Chrome rows after — the colour is the furniture. Seven charts, and no chart uses more than five of the ten.">
        Which chart uses which
      </Title>
      <div style={{
      overflowX: 'auto'
    }}>
        <table style={{
        borderCollapse: 'collapse',
        width: '100%',
        minWidth: 820
      }}>
          <thead>
            <tr>
              <th style={th}>Token</th>
              {CHARTS.map(name => <th key={name} style={{
              ...th,
              textAlign: 'center'
            }}>
                  {name}
                </th>)}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={CHARTS.length + 1} style={{
              ...td,
              ...th,
              borderBottom: 'none',
              paddingTop: 16
            }}>
                Data — the colour is the value
              </td>
            </tr>
            {DATA_MARKS.map(mark => <tr key={mark.token}>
                <td style={{
              ...td,
              ...mono,
              whiteSpace: 'nowrap'
            }}>{\`--mdt-\${mark.token}\`}</td>
                {CHARTS.map(name => <td key={name} style={{
              ...td,
              textAlign: 'center'
            }}>
                    {mark.charts.includes(name) ? <span aria-label={\`\${mark.token} is used by \${name}\`} style={{
                display: 'inline-block',
                width: 9,
                height: 9,
                borderRadius: 999,
                background: \`hsl(var(--mdt-\${mark.token}))\`,
                boxShadow: '0 0 0 1px hsl(var(--mdt-border))'
              }} /> : <span style={{
                color: 'hsl(var(--mdt-neutral-40))'
              }} aria-hidden="true">
                        ·
                      </span>}
                  </td>)}
              </tr>)}
            <tr>
              <td colSpan={CHARTS.length + 1} style={{
              ...td,
              ...th,
              borderBottom: 'none',
              paddingTop: 20
            }}>
                Chrome — the colour is the furniture
              </td>
            </tr>
            {CHROME.map(row => <tr key={row.token}>
                <td style={{
              ...td,
              ...mono,
              whiteSpace: 'nowrap'
            }}>{\`--mdt-\${row.token}\`}</td>
                {CHARTS.map(name => <td key={name} style={{
              ...td,
              textAlign: 'center'
            }}>
                    <span style={{
                color: row.charts.includes(name) ? 'hsl(var(--mdt-foreground))' : 'hsl(var(--mdt-neutral-40))'
              }}>
                      {row.charts.includes(name) ? '•' : '·'}
                    </span>
                  </td>)}
              </tr>)}
          </tbody>
        </table>
      </div>
      <Note>
        <b>Read the two halves differently.</b> A data row answers &ldquo;what does this colour
        say&rdquo;. A chrome row answers &ldquo;what is this part of the chart made of&rdquo; — an
        axis rule, an empty track, a hover ground — and would mean nothing as a series colour. The
        heat table is the only chart that uses the five-step scale, and the trend line the only one
        that uses <code style={mono}>--mdt-chart-info</code>.
      </Note>
    </div>
}`,...(D=(O=y.parameters)==null?void 0:O.docs)==null?void 0:D.source},description:{story:"Which chart paints with which. Taken off `chart.css` by walking its rules, so this\ngrid is a measurement of the stylesheet rather than a description of it.",...(M=(L=y.parameters)==null?void 0:L.docs)==null?void 0:M.description}}};var G,_,K,F,U;f.parameters={...f.parameters,docs:{...(G=f.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Eleven general tokens, none of which carries a data value. This is why a chart has no colours of its own for a grid, a hover or a label — it uses the system's.">
        The furniture
      </Title>
      <div style={{
      overflowX: 'auto'
    }}>
        <table style={{
        borderCollapse: 'collapse',
        width: '100%',
        minWidth: 760
      }}>
          <thead>
            <tr>
              {['Token', 'Light', 'Dark', 'Its job here', 'What it sets'].map(h => <th key={h} style={th}>
                  {h}
                </th>)}
            </tr>
          </thead>
          <tbody>
            {CHROME.map(row => {
            const light = rootRules();
            const dark = darkRules();
            const name = \`--mdt-\${row.token}\`;
            return <tr key={row.token}>
                  <td style={{
                ...td,
                ...mono,
                whiteSpace: 'nowrap'
              }}>{name}</td>
                  <td style={td}>
                    <div style={{
                  width: 54
                }}>
                      <CopySwatch hex={hexIn(light, name)} token={\`\${name} (light)\`} height={22} />
                    </div>
                  </td>
                  <td style={td}>
                    <div style={{
                  width: 54
                }}>
                      <CopySwatch hex={hexIn(dark, name)} token={\`\${name} (dark)\`} height={22} />
                    </div>
                  </td>
                  <td style={td}>{row.job}</td>
                  <td style={{
                ...td,
                ...mono,
                fontSize: 11.5
              }}>{row.where}</td>
                </tr>;
          })}
          </tbody>
        </table>
      </div>
      <Note>
        <b>Three of these are raw ramp steps, not semantic names</b> —{' '}
        <code style={mono}>neutral-20</code>, <code style={mono}>neutral-30</code> and{' '}
        <code style={mono}>neutral-90</code>. Every one of them is a token, so no rule is broken,
        but the rest of the library reaches for <code style={mono}>border</code>,{' '}
        <code style={mono}>muted</code> and <code style={mono}>muted-foreground</code> for the same
        three jobs. Worth settling before the charts grow.
      </Note>
    </div>
}`,...(K=(_=f.parameters)==null?void 0:_.docs)==null?void 0:K.source},description:{story:`The general tokens a chart borrows, with the property each one actually sets. A
chart is mostly furniture, and all of it comes from the same tokens every other
component uses.`,...(U=(F=f.parameters)==null?void 0:F.docs)==null?void 0:U.description}}};var P,X,Q,Y,J;w.parameters={...w.parameters,docs:{...(P=w.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Two of the three gaps this page carried were closed by the 2026-12-10 ruling. What is left, and what the ruling opened, is below — none of it is a colour to invent.">
        What is missing
      </Title>

      <Note>
        <b>Closed 2026-12-10.</b>
        <br />
        <b>The quiet tone had no token.</b> It reached straight into the neutral ramp, at two
        different steps depending on the chart. It now has two:{' '}
        <code style={mono}>chart-quiet</code> for a mark on the card and{' '}
        <code style={mono}>chart-neutral</code> for a mark against other marks. Same two ramp steps,
        so nothing moved a pixel — the role is what is named now.
        <br />
        <b>There was no series palette.</b> There is one:{' '}
        <code style={mono}>chart-categorical-1…8</code> on the{' '}
        <a href="?path=/docs/foundation-colors-charts--the-series">Series</a> page, with its own
        dark values rather than the Category ramps&rsquo;, because those collapse onto four
        near-white pastels in dark.
      </Note>

      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '26px 0 4px'
    }}>
        1 — the amber is under 3:1 against the light card
      </h2>
      <p style={{
      margin: '0 0 22px',
      fontSize: 13,
      maxWidth: '72ch',
      lineHeight: 1.65,
      color: 'hsl(var(--mdt-muted-foreground))'
    }}>
        Measured on the Marks page above, not asserted here. It ships with that known, and the
        mitigation is a legend or a label on every chart that uses it. It is not a colour to quietly
        brighten.
      </p>

      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '0 0 4px'
    }}>
        2 — there is no divergent scale
      </h2>
      <p style={{
      margin: '0 0 22px',
      fontSize: 13,
      maxWidth: '72ch',
      lineHeight: 1.65,
      color: 'hsl(var(--mdt-muted-foreground))'
    }}>
        Nothing here answers &ldquo;above or below a baseline&rdquo; — faster and slower than
        target, over and under budget, a change that can go either way. A sequential scale cannot do
        it: it has one hue and one direction. That needs two poles and a neutral midpoint, and the
        only pair that holds in both themes is magenta ↔ cyan; red ↔ blue breaks in dark, where the
        lightness stops climbing. Ruled but not built.
      </p>

      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '0 0 4px'
    }}>
        3 — two of the three chart themes are not built
      </h2>
      <p style={{
      margin: '0 0 8px',
      fontSize: 13,
      maxWidth: '72ch',
      lineHeight: 1.65,
      color: 'hsl(var(--mdt-muted-foreground))'
    }}>
        The 2026-12-10 ruling set three: <b>Default</b> (this one), <b>Calm</b> for dense
        operational dashboards, and <b>Lively</b> for surfaces people read rather than operate. Only
        Default exists. A chart asking for either of the others today has nothing to reach for.
      </p>
      <Note>
        <b>Lively is blocked on a capability, not on a decision.</b> Three of its sixteen values sit
        under 3:1 on their own surface, which is legal for a large fill carrying a legend, a label
        and a table view, and illegal for a 2px line or an 8px marker. Something has to enforce that
        split before the tokens ship, or the tokens are a trap. Calm is blocked on nothing but
        sequence, and is the next one.
      </Note>
    </div>
}`,...(Q=(X=w.parameters)==null?void 0:X.docs)==null?void 0:Q.source},description:{story:`What this palette does not answer. A foundation page that only lists what exists
teaches people to improvise the rest, which is how colours get invented.`,...(J=(Y=w.parameters)==null?void 0:Y.docs)==null?void 0:J.description}}};const He=["TheMarks","TheSeries","WhichChartUsesWhich","TheFurniture","WhatIsMissing"];export{f as TheFurniture,p as TheMarks,b as TheSeries,w as WhatIsMissing,y as WhichChartUsesWhich,He as __namedExportsOrder,Ee as default};
//# sourceMappingURL=ChartColors.stories-26N7qHQQ.js.map
