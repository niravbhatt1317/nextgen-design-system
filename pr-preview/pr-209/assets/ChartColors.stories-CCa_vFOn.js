import{j as e}from"./iframe-DVl7tx0g.js";import{p as g,T as p,N as i,m as a,r as re,d as ne,C as j,h as u,c as S}from"./colorLab-BxyrfOd3.js";import"./preload-helper-Dp1pzeXC.js";import"./Tooltip-DwQyG3yZ.js";import"./index-CeGvhE9d.js";import"./index-uunO2EtD.js";import"./index-CUTH6WfO.js";import"./index-kQ58ep4T.js";import"./index-CVSNKlSx.js";import"./index-mVoRPqFt.js";import"./index-C7sPSHm3.js";import"./index-DggUgBTi.js";import"./index-GkcsZXus.js";import"./index-CsWi9WzR.js";import"./index-Dr59rHZ1.js";import"./index-Bkb8tnfF.js";import"./index-BvLYNAaW.js";import"./index-DChXYvd5.js";import"./index-CcRgbaMz.js";const b=["Bar list","Columns","Heat table","Histogram","Stacked bars","Status blocks","Trend line"],oe=[{token:"chart-good",job:"the mark is healthy",charts:["Bar list","Stacked bars","Status blocks","Trend line"]},{token:"chart-warn",job:"the mark needs attention",charts:["Stacked bars","Status blocks"]},{token:"chart-crit",job:"the mark is in trouble",charts:["Bar list","Columns","Histogram","Stacked bars","Status blocks"]}],ie=[{token:"chart-info",job:"a neutral line",charts:["Trend line"]},{token:"chart-bar",job:"a count bar",charts:["Bar list","Columns","Histogram"]}],he=[1,2,3,4,5].map(t=>({token:`chart-s${String(t)}`,job:t===1?"the lightest cell — nearly nothing":`level ${String(t)} of five`,charts:["Heat table"]})),ce=[...oe,...ie,...he],me=[{token:"chart-categorical-1",job:"series one — indigo-60, a step we already ship",charts:[]},{token:"chart-categorical-2",job:"series two — magenta-50, a step we already ship",charts:[]},{token:"chart-categorical-3",job:"series three — lime-60, a step we already ship",charts:[]},{token:"chart-categorical-4",job:"series four — rust, new",charts:[]},{token:"chart-categorical-5",job:"series five — violet, new",charts:[]},{token:"chart-categorical-6",job:"series six — teal, new, only past five series",charts:[]},{token:"chart-categorical-7",job:"series seven — cyan, new, only past five series",charts:[]},{token:"chart-categorical-8",job:"series eight — plum, new, only past five series",charts:[]}],ue=[{token:"chart-quiet",job:"a de-emphasised mark on the card — a column, a bar",charts:["Bar list","Columns"]},{token:"chart-neutral",job:"the same intent against other marks — a stacked segment, a legend key",charts:["Stacked bars"]}],ge=[1,2,3,4,5].map(t=>({token:`chart-seq-b-${String(t)}`,job:t===1?"the lightest step — nearly nothing":`level ${String(t)} of five`,charts:[]})),pe=["clay","fern","sand","steel","teal","mauve","olive","iris"],be=pe.map((t,s)=>({token:`chart-calm-${String(s+1)}`,job:`series ${String(s+1)} — ${t}`,charts:[]})),le=(t,s)=>[1,2,3,4,5].map(r=>({token:`chart-calm-seq-${t}-${String(r)}`,job:r===1?`the lightest ${s} — nearly nothing`:`level ${String(r)} of five`,charts:[]})),ye=le("a","clay"),fe=le("b","teal"),de=[{token:"border",job:"the axis rule and every gridline",where:"border-bottom, stroke",charts:["Columns","Histogram","Stacked bars","Trend line"]},{token:"muted",job:"a cell with no data at all",where:"background on [data-level='0']",charts:["Heat table"]},{token:"muted-foreground",job:"axis numbers, captions, the footnote under a chart",where:"color",charts:["Columns","Heat table","Histogram","Stacked bars","Status blocks","Trend line"]},{token:"foreground",job:"a figure beside a mark, and the focus outline",where:"color, outline",charts:["Bar list","Columns","Heat table","Histogram","Stacked bars","Status blocks"]},{token:"background",job:"the 2px ring that keeps a dot off the line behind it",where:"box-shadow, color",charts:["Stacked bars","Trend line"]},{token:"accent",job:"the row or bin under the pointer",where:"background on :hover",charts:["Bar list","Histogram"]},{token:"secondary",job:"the row under the pointer",where:"background on :hover",charts:["Stacked bars"]},{token:"ring",job:"the focus ring on a cell, a row, a legend button",where:"outline on :focus-visible",charts:["Heat table","Stacked bars"]},{token:"neutral-20",job:"the empty part of a bar track, and a legend button hovered",where:"background",charts:["Bar list","Stacked bars"]},{token:"neutral-30",job:"the edge of a legend button hovered",where:"border-color",charts:["Stacked bars"]},{token:"neutral-90",job:"the second line of a row name, and the side figures",where:"color",charts:["Stacked bars"]}],m={textAlign:"left",padding:"8px 10px",borderBottom:"1px solid hsl(var(--mdt-border))",fontSize:11.5,fontWeight:600,letterSpacing:"0.02em",textTransform:"uppercase",color:"hsl(var(--mdt-muted-foreground))",whiteSpace:"nowrap"},n={padding:"9px 10px",borderBottom:"1px solid hsl(var(--mdt-border))",fontSize:13,verticalAlign:"middle"},T={mark:3,fill:4.5,quiet:0},we={mark:["On light card","On dark card"],fill:["Text on it, light","Text on it, dark"],quiet:["On light card","On dark card"]},C=(t,s,r)=>t==="fill"?S(u(s,"--mdt-foreground"),r):S(r,u(s,"--mdt-card")),A=({value:t,floor:s})=>{const r=t<s;return e.jsx("span",{style:{...a,fontSize:12,fontWeight:r?700:400,color:r?"hsl(var(--mdt-red-70))":"hsl(var(--mdt-muted-foreground))"},children:t===0?"—":`${t.toFixed(2)}:1`})},xe=({mark:t,light:s,dark:r,measure:o})=>{const d=`--mdt-${t.token}`,c=u(s,d),h=u(r,d,s);return e.jsxs("tr",{children:[e.jsx("td",{style:{...n,...a,whiteSpace:"nowrap"},children:d}),e.jsx("td",{style:n,children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("div",{style:{width:54},children:e.jsx(j,{hex:c,token:`${d} (light)`,height:26})}),e.jsx("span",{style:{...a,fontSize:12},children:c===""?"missing":c})]})}),e.jsx("td",{style:n,children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("div",{style:{width:54},children:e.jsx(j,{hex:h,token:`${d} (dark)`,height:26})}),e.jsx("span",{style:{...a,fontSize:12},children:h===""?"missing":h})]})}),e.jsx("td",{style:n,children:e.jsx(A,{value:C(o,s,c),floor:T[o]})}),e.jsx("td",{style:n,children:e.jsx(A,{value:C(o,r,h),floor:T[o]})}),e.jsx("td",{style:{...n,color:"hsl(var(--mdt-muted-foreground))"},children:t.job})]})},l=({heading:t,lead:s,marks:r,measure:o})=>{const d=re(),c=ne();return e.jsxs("section",{style:{marginBottom:34},children:[e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:t}),e.jsx("p",{style:{margin:"0 0 12px",fontSize:13,maxWidth:"72ch",lineHeight:1.6,color:"hsl(var(--mdt-muted-foreground))"},children:s}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:760},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","Light","Dark",...we[o],"What it means"].map(h=>e.jsx("th",{style:m,children:h},h))})}),e.jsx("tbody",{children:r.map(h=>e.jsx(xe,{mark:h,light:d,dark:c,measure:o},h.token))})]})})]})},Oe={title:"Foundation/Colors/Charts",parameters:{layout:"fullscreen",docs:{description:{component:["Every `--mdt-chart-*` colour — the only tokens in the system that paint a data mark —","and the general tokens the charts borrow for everything that is not data.","","**Light and dark are side by side on every row**, both read live from the stylesheet, so","a pair cannot go stale and dark is never a guess. Click any swatch to copy its hex.","","Two sets, ruled two months apart. The **status, magnitude and scale** tokens landed","2026-10-28, from the ten Pranjal picked for the console’s Health charts on 2026-10-15.","The **series palette** — eight colours for identity, two greys, and a second magnitude","scale — was ruled by Nirav on 2026-12-10 as the first of three chart themes, and the","**Calm theme** the same day as the second. A theme is picked with a `data-chart-theme`","attribute on any ancestor; the Default theme needs no attribute, which is what makes it","the default. Lively, the third, is not here yet.","","See [Palette](?path=/docs/foundation-colors-palette--docs) for the twelve families every","other colour in the system comes from."].join(`
`)}}}},y={render:()=>e.jsxs("div",{style:g,children:[e.jsx(p,{lead:"The ten that answer “how good” and “how much”. The eight that answer “which one” are on the Series page. Every hex is read from the running stylesheet; click a swatch to copy it.",children:"Chart colours"}),e.jsx(l,{heading:"Status — reserved",lead:"A verdict about the thing being measured. These are reserved: a chart never reaches for one of them because it has run out of series colours, and they always ship with a legend or a label, never colour alone.",marks:oe,measure:"mark"}),e.jsx(l,{heading:"Magnitude — no verdict",lead:"How much, not how bad. A count bar and a neutral line, for the charts that measure something without judging it.",marks:ie,measure:"mark"}),e.jsx(l,{heading:"Scale A — one hue, five steps",lead:"A ramp, and the one place a chart colour means a quantity rather than a state. Lighter is less. Addressable as chart-seq-a-1…5 as well, which is how Scale B is addressed; the s1…s5 names stay because a published name never leaves.",marks:he,measure:"fill"}),e.jsxs(i,{children:[e.jsx("b",{children:"The amber is the one to watch."})," Its ratio against the light card is measured above and sits well under 3:1, so a chart that uses it carries a legend or a one-line note — colour alone would not be readable. That was known when the ten landed and is recorded in"," ",e.jsx("code",{style:a,children:"TOKENS.md"}),"."]})]})},f={render:()=>e.jsxs("div",{style:g,children:[e.jsx(p,{lead:"Eight colours that answer “which one”, and nothing else. Ruled 2026-12-10; the first of three chart themes.",children:"The series palette"}),e.jsxs(i,{children:[e.jsx("b",{children:"Two rules, and they are the whole of it."}),e.jsx("br",{}),e.jsx("b",{children:"1 · Assign in order, never cycle."})," The first series in a chart is"," ",e.jsx("code",{style:a,children:"categorical-1"}),", the second ",e.jsx("code",{style:a,children:"categorical-2"}),". A ninth series is never a generated hue — it folds into “Other”, or the chart becomes small multiples. Colour follows the entity, never its rank, so a filter that removes a series must not repaint the ones that survive.",e.jsx("br",{}),e.jsx("b",{children:"2 · Never mix these with status."})," ",e.jsx("code",{style:a,children:"chart-good"}),","," ",e.jsx("code",{style:a,children:"warn"})," and ",e.jsx("code",{style:a,children:"crit"})," answer “how bad”. These answer “which one”. A chart that shows both in the same plot teaches people that a colour means two different things, and the reserved set stops meaning anything."]}),e.jsx(l,{heading:"Series — identity, no verdict",lead:"All 28 pairs measure ΔE 15.1 or better in OKLab, in both themes, and every value clears 3:1 against its own surface. Past five series separation falls off — 6, 7 and 8 are for the charts that genuinely need them, and they still carry a legend.",marks:me,measure:"mark"}),e.jsx(l,{heading:"Grey — no story to tell",lead:"Not one token, because it is not one job. A column on a card only has to recede from the card. A stacked segment sits against its neighbours, where the lighter grey would disappear instead of reading as a deliberate choice. Both point at ramp steps the charts were already naming directly.",marks:ue,measure:"quiet"}),e.jsxs(i,{children:[e.jsx("b",{children:"The faintness is the point, so these two carry no floor."})," ",e.jsx("code",{style:a,children:"chart-quiet"})," measures about 1.5:1 against the light card — well under what a mark wants — and that is the design, not a defect: it is the mark you are being asked not to look at. Every chart that uses it prints the figure as text beside it (",e.jsx("code",{style:a,children:"mdt-chart-col__n"}),", ",e.jsx("code",{style:a,children:"mdt-chart-bar__v"}),"), so colour is never the only thing carrying the value."]}),e.jsx(l,{heading:"Scale B — magnitude, second hue",lead:"Generated on the exact lightness and chroma curve of the blue scale above, at the rust hue, so the two behave identically and differ only in hue. Two is this theme's cap: a third drops the worst pair from ΔE 18.3 to 13.3 at the two steps where hue still does any work.",marks:ge,measure:"fill"}),e.jsxs(i,{children:[e.jsx("b",{children:"Where the dark values come from."})," Not from the Category ramps. Their dark generation collapses eleven steps onto four near-white pastels that sit ΔE 2.1 apart, which cannot carry eight series. Dark here is the light set lifted by a constant +0.08 in OKLab lightness — holding the lift constant is what keeps the two themes reading as one family — except 6 and 7, hand-picked because the plain lift put dark teal and dark cyan at a colour-blind ΔE of 4.3."]})]})},ke=()=>{const t=(s,r)=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:8},children:[e.jsx("span",{style:{...a,fontSize:12,width:190,flexShrink:0},children:s}),e.jsx("div",{...r===void 0?{}:{"data-chart-theme":r},style:{display:"flex",gap:4,flex:1},children:[1,2,3,4,5,6,7,8].map(o=>e.jsx("div",{style:{flex:1,height:34,borderRadius:4,background:`hsl(var(--mdt-chart-categorical-${String(o)}))`}},o))})]});return e.jsxs("section",{style:{marginBottom:34},children:[e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"The switch, painted live"}),e.jsxs("p",{style:{margin:"0 0 12px",fontSize:13,maxWidth:"72ch",lineHeight:1.6,color:"hsl(var(--mdt-muted-foreground))"},children:["Both rows are the same eight ",e.jsx("code",{style:a,children:"div"}),"s reading the same eight slot names. The only difference is one attribute on the wrapper. No component below knows a theme exists."]}),t("no attribute",void 0),t('data-chart-theme="calm"',"calm")]})},w={render:()=>e.jsxs("div",{style:g,children:[e.jsx(p,{lead:"The same eight slots, held to a narrow chroma band so nothing shouts. Ruled 2026-12-10; second of three chart themes.",children:"The Calm theme"}),e.jsxs(i,{children:[e.jsx("b",{children:"A theme is an attribute, not a prop."})," Put"," ",e.jsx("code",{style:a,children:'data-chart-theme="calm"'})," on any ancestor of a chart and every ",e.jsx("code",{style:a,children:"--mdt-chart-categorical-*"})," and"," ",e.jsx("code",{style:a,children:"--mdt-chart-seq-*"})," slot inside it points at Calm's own values instead. ",e.jsx("b",{children:"No chart component changes to gain a theme"}),", and nothing has to match “dark AND calm” — the Calm tokens carry their own dark values, so one rule serves both. The Default theme needs no attribute, which is what makes it the default."]}),e.jsx(ke,{}),e.jsx(l,{heading:"Calm series — identity, inside a narrow chroma band",lead:"Chroma is held between 0.095 and 0.118 in OKLch across all eight. That band is the theme. It is also what it costs: with chroma near-constant, separation comes from lightness and hue alone, and the worst of the 28 pairs measures ΔE 14.1 rather than Default's 15.1. Colour-blind separation is better than Default's, at 9.0 against 7.1, and every value clears 3:1 on its own surface in both themes. The two contrast columns are measured against --mdt-card, which is white in light and #07101F in dark; on a raised card (--mdt-surface-raised, #172336) every dark figure is about 0.8 lower and the lowest becomes 3.19:1.",marks:be,measure:"mark"}),e.jsxs(i,{children:[e.jsx("b",{children:"ΔE 14.1 is under the 15 floor, and that was chosen rather than missed."})," A six-colour Calm set does clear 15; it was offered on 2026-12-10 and declined, because a theme that cannot carry eight series is not the same theme. The floor exists because a pair below it is hard to tell apart in full colour, so ",e.jsx("b",{children:"Calm charts owe a legend and direct labels"})," — the same debt every chart in this library already carries."]}),e.jsx(l,{heading:"Calm scale A — magnitude, clay",lead:"Clay and teal are the two of Calm's eight that stay readable across a whole ramp. Both scales ride the mean of the Default theme's blue and rust curves, so every scale in the library behaves identically and differs only in hue.",marks:ye,measure:"fill"}),e.jsx(l,{heading:"Calm scale B — magnitude, teal",lead:"Two scales, as in Default. Clay against teal separates by ΔE 24.8 at the top step and 2.4 at the lightest — the same shape as Default's own two (25.9 and 2.3), because two ramps that both start near-white must meet there. A scale is read against its own neighbours, not against the other scale's first step.",marks:fe,measure:"fill"}),e.jsxs(i,{children:[e.jsx("b",{children:"Dark is a constant lift, but not the same constant."})," Calm's dark set is the light set lifted by ",e.jsx("b",{children:"+0.138"})," in OKLab lightness, against Default's +0.08. The constant is a property of where a theme's light band sits, not a universal: Calm's bottoms at L 0.419 against Default's 0.449.",e.jsx("br",{}),e.jsx("b",{children:"The two dark surfaces disagree, and that is what settled it."})," ",e.jsx("code",{style:a,children:"--mdt-card"})," is ",e.jsx("code",{style:a,children:"#07101F"}),";"," ",e.jsx("code",{style:a,children:"--mdt-surface-raised"}),", a card on a card, is"," ",e.jsx("code",{style:a,children:"#172336"}),". Charts appear on both. At +0.08 Calm clears the 3:1 mark floor on the card by 0.02 at mauve and ",e.jsx("b",{children:"fails on a raised surface"}),", where fern, steel and mauve measure 2.74, 2.90 and 2.50:1. Lifting only those three was measured and rejected — it pulls mauve into clay and takes the set from ΔE 14.2 to 9.9. Lifted together: ΔE 14.0, CVD 9.2, and 3.85:1 on the card against 3.19:1 on a raised surface — more headroom than the Default theme's own 3.74 and 3.10 — with nothing sitting on the gamut edge."]})]})},x={render:()=>e.jsxs("div",{style:g,children:[e.jsx(p,{lead:"Data rows first — the colour is the information. Chrome rows after — the colour is the furniture. Seven charts, and no chart uses more than five of the ten.",children:"Which chart uses which"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:820},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:m,children:"Token"}),b.map(t=>e.jsx("th",{style:{...m,textAlign:"center"},children:t},t))]})}),e.jsxs("tbody",{children:[e.jsx("tr",{children:e.jsx("td",{colSpan:b.length+1,style:{...n,...m,borderBottom:"none",paddingTop:16},children:"Data — the colour is the value"})}),ce.map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{...n,...a,whiteSpace:"nowrap"},children:`--mdt-${t.token}`}),b.map(s=>e.jsx("td",{style:{...n,textAlign:"center"},children:t.charts.includes(s)?e.jsx("span",{"aria-label":`${t.token} is used by ${s}`,style:{display:"inline-block",width:9,height:9,borderRadius:999,background:`hsl(var(--mdt-${t.token}))`,boxShadow:"0 0 0 1px hsl(var(--mdt-border))"}}):e.jsx("span",{style:{color:"hsl(var(--mdt-neutral-40))"},"aria-hidden":"true",children:"·"})},s))]},t.token)),e.jsx("tr",{children:e.jsx("td",{colSpan:b.length+1,style:{...n,...m,borderBottom:"none",paddingTop:20},children:"Chrome — the colour is the furniture"})}),de.map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{...n,...a,whiteSpace:"nowrap"},children:`--mdt-${t.token}`}),b.map(s=>e.jsx("td",{style:{...n,textAlign:"center"},children:e.jsx("span",{style:{color:t.charts.includes(s)?"hsl(var(--mdt-foreground))":"hsl(var(--mdt-neutral-40))"},children:t.charts.includes(s)?"•":"·"})},s))]},t.token))]})]})}),e.jsxs(i,{children:[e.jsx("b",{children:"Read the two halves differently."})," A data row answers “what does this colour say”. A chrome row answers “what is this part of the chart made of” — an axis rule, an empty track, a hover ground — and would mean nothing as a series colour. The heat table is the only chart that uses the five-step scale, and the trend line the only one that uses ",e.jsx("code",{style:a,children:"--mdt-chart-info"}),"."]})]})},k={render:()=>e.jsxs("div",{style:g,children:[e.jsx(p,{lead:"Eleven general tokens, none of which carries a data value. This is why a chart has no colours of its own for a grid, a hover or a label — it uses the system's.",children:"The furniture"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:760},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","Light","Dark","Its job here","What it sets"].map(t=>e.jsx("th",{style:m,children:t},t))})}),e.jsx("tbody",{children:de.map(t=>{const s=re(),r=ne(),o=`--mdt-${t.token}`;return e.jsxs("tr",{children:[e.jsx("td",{style:{...n,...a,whiteSpace:"nowrap"},children:o}),e.jsx("td",{style:n,children:e.jsx("div",{style:{width:54},children:e.jsx(j,{hex:u(s,o),token:`${o} (light)`,height:22})})}),e.jsx("td",{style:n,children:e.jsx("div",{style:{width:54},children:e.jsx(j,{hex:u(r,o),token:`${o} (dark)`,height:22})})}),e.jsx("td",{style:n,children:t.job}),e.jsx("td",{style:{...n,...a,fontSize:11.5},children:t.where})]},t.token)})})]})}),e.jsxs(i,{children:[e.jsx("b",{children:"Three of these are raw ramp steps, not semantic names"})," —"," ",e.jsx("code",{style:a,children:"neutral-20"}),", ",e.jsx("code",{style:a,children:"neutral-30"})," and"," ",e.jsx("code",{style:a,children:"neutral-90"}),". Every one of them is a token, so no rule is broken, but the rest of the library reaches for ",e.jsx("code",{style:a,children:"border"}),","," ",e.jsx("code",{style:a,children:"muted"})," and ",e.jsx("code",{style:a,children:"muted-foreground"})," for the same three jobs. Worth settling before the charts grow."]})]})},v={render:()=>e.jsxs("div",{style:g,children:[e.jsx(p,{lead:"Two of the three gaps this page carried were closed by the 2026-12-10 ruling. What is left, and what the ruling opened, is below — none of it is a colour to invent.",children:"What is missing"}),e.jsxs(i,{children:[e.jsx("b",{children:"Closed 2026-12-10."}),e.jsx("br",{}),e.jsx("b",{children:"The quiet tone had no token."})," It reached straight into the neutral ramp, at two different steps depending on the chart. It now has two:"," ",e.jsx("code",{style:a,children:"chart-quiet"})," for a mark on the card and"," ",e.jsx("code",{style:a,children:"chart-neutral"})," for a mark against other marks. Same two ramp steps, so nothing moved a pixel — the role is what is named now.",e.jsx("br",{}),e.jsx("b",{children:"There was no series palette."})," There is one:"," ",e.jsx("code",{style:a,children:"chart-categorical-1…8"})," on the"," ",e.jsx("a",{href:"?path=/docs/foundation-colors-charts--the-series",children:"Series"})," page, with its own dark values rather than the Category ramps’, because those collapse onto four near-white pastels in dark."]}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"26px 0 4px"},children:"1 — the amber is under 3:1 against the light card"}),e.jsx("p",{style:{margin:"0 0 22px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},children:"Measured on the Marks page above, not asserted here. It ships with that known, and the mitigation is a legend or a label on every chart that uses it. It is not a colour to quietly brighten."}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"2 — there is no divergent scale"}),e.jsx("p",{style:{margin:"0 0 22px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},children:"Nothing here answers “above or below a baseline” — faster and slower than target, over and under budget, a change that can go either way. A sequential scale cannot do it: it has one hue and one direction. That needs two poles and a neutral midpoint, and the only pair that holds in both themes is magenta ↔ cyan; red ↔ blue breaks in dark, where the lightness stops climbing. Ruled but not built."}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"3 — two of the three chart themes are not built"}),e.jsxs("p",{style:{margin:"0 0 8px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},children:["The 2026-12-10 ruling set three: ",e.jsx("b",{children:"Default"})," (this one), ",e.jsx("b",{children:"Calm"})," for dense operational dashboards, and ",e.jsx("b",{children:"Lively"})," for surfaces people read rather than operate. Only Default exists. A chart asking for either of the others today has nothing to reach for."]}),e.jsxs(i,{children:[e.jsx("b",{children:"Lively is blocked on a capability, not on a decision."})," Three of its sixteen values sit under 3:1 on their own surface, which is legal for a large fill carrying a legend, a label and a table view, and illegal for a 2px line or an 8px marker. Something has to enforce that split before the tokens ship, or the tokens are a trap. Calm is blocked on nothing but sequence, and is the next one."]})]})};var E,D,N,W,q;y.parameters={...y.parameters,docs:{...(E=y.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(N=(D=y.parameters)==null?void 0:D.docs)==null?void 0:N.source},description:{story:`The ten colours a chart may paint a mark with, in the three jobs they do. Nothing
else in the system is allowed to carry a value, and nothing here is allowed to
carry anything else.`,...(q=(W=y.parameters)==null?void 0:W.docs)==null?void 0:q.description}}};var H,L,R,B,$;f.parameters={...f.parameters,docs:{...(H=f.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(R=(L=f.parameters)==null?void 0:L.docs)==null?void 0:R.source},description:{story:`The Default chart theme: eight colours for identity, two greys for de-emphasis, and a
second magnitude scale beside the blue one. Every hex is read live, light and dark.`,...($=(B=f.parameters)==null?void 0:B.docs)==null?void 0:$.description}}};var I,M,z,O,_;w.parameters={...w.parameters,docs:{...(I=w.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="The same eight slots, held to a narrow chroma band so nothing shouts. Ruled 2026-12-10; second of three chart themes.">
        The Calm theme
      </Title>
      <Note>
        <b>A theme is an attribute, not a prop.</b> Put{' '}
        <code style={mono}>data-chart-theme=&quot;calm&quot;</code> on any ancestor of a chart and
        every <code style={mono}>--mdt-chart-categorical-*</code> and{' '}
        <code style={mono}>--mdt-chart-seq-*</code> slot inside it points at Calm&apos;s own values
        instead. <b>No chart component changes to gain a theme</b>, and nothing has to match
        &ldquo;dark AND calm&rdquo; — the Calm tokens carry their own dark values, so one rule
        serves both. The Default theme needs no attribute, which is what makes it the default.
      </Note>
      <SwitchProof />
      <Group heading="Calm series — identity, inside a narrow chroma band" lead="Chroma is held between 0.095 and 0.118 in OKLch across all eight. That band is the theme. It is also what it costs: with chroma near-constant, separation comes from lightness and hue alone, and the worst of the 28 pairs measures ΔE 14.1 rather than Default's 15.1. Colour-blind separation is better than Default's, at 9.0 against 7.1, and every value clears 3:1 on its own surface in both themes. The two contrast columns are measured against --mdt-card, which is white in light and #07101F in dark; on a raised card (--mdt-surface-raised, #172336) every dark figure is about 0.8 lower and the lowest becomes 3.19:1." marks={CALM} measure="mark" />
      <Note>
        <b>ΔE 14.1 is under the 15 floor, and that was chosen rather than missed.</b> A six-colour
        Calm set does clear 15; it was offered on 2026-12-10 and declined, because a theme that
        cannot carry eight series is not the same theme. The floor exists because a pair below it is
        hard to tell apart in full colour, so <b>Calm charts owe a legend and direct labels</b> —
        the same debt every chart in this library already carries.
      </Note>
      <Group heading="Calm scale A — magnitude, clay" lead="Clay and teal are the two of Calm's eight that stay readable across a whole ramp. Both scales ride the mean of the Default theme's blue and rust curves, so every scale in the library behaves identically and differs only in hue." marks={CALM_SEQ_A} measure="fill" />
      <Group heading="Calm scale B — magnitude, teal" lead="Two scales, as in Default. Clay against teal separates by ΔE 24.8 at the top step and 2.4 at the lightest — the same shape as Default's own two (25.9 and 2.3), because two ramps that both start near-white must meet there. A scale is read against its own neighbours, not against the other scale's first step." marks={CALM_SEQ_B} measure="fill" />
      <Note>
        <b>Dark is a constant lift, but not the same constant.</b> Calm&apos;s dark set is the light
        set lifted by <b>+0.138</b> in OKLab lightness, against Default&apos;s +0.08. The constant
        is a property of where a theme&apos;s light band sits, not a universal: Calm&apos;s bottoms
        at L 0.419 against Default&apos;s 0.449.
        <br />
        <b>The two dark surfaces disagree, and that is what settled it.</b>{' '}
        <code style={mono}>--mdt-card</code> is <code style={mono}>#07101F</code>;{' '}
        <code style={mono}>--mdt-surface-raised</code>, a card on a card, is{' '}
        <code style={mono}>#172336</code>. Charts appear on both. At +0.08 Calm clears the 3:1 mark
        floor on the card by 0.02 at mauve and <b>fails on a raised surface</b>, where fern, steel
        and mauve measure 2.74, 2.90 and 2.50:1. Lifting only those three was measured and rejected
        — it pulls mauve into clay and takes the set from ΔE 14.2 to 9.9. Lifted together: ΔE 14.0,
        CVD 9.2, and 3.85:1 on the card against 3.19:1 on a raised surface — more headroom than the
        Default theme&apos;s own 3.74 and 3.10 — with nothing sitting on the gamut edge.
      </Note>
    </div>
}`,...(z=(M=w.parameters)==null?void 0:M.docs)==null?void 0:z.source},description:{story:`The Calm chart theme: the same eight slots and two scales as Default, at a narrow
chroma band. Second of the three themes. Every hex read live, light and dark.`,...(_=(O=w.parameters)==null?void 0:O.docs)==null?void 0:_.description}}};var G,K,F,P,Q;x.parameters={...x.parameters,docs:{...(G=x.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(F=(K=x.parameters)==null?void 0:K.docs)==null?void 0:F.source},description:{story:"Which chart paints with which. Taken off `chart.css` by walking its rules, so this\ngrid is a measurement of the stylesheet rather than a description of it.",...(Q=(P=x.parameters)==null?void 0:P.docs)==null?void 0:Q.description}}};var U,X,V,Y,J;k.parameters={...k.parameters,docs:{...(U=k.parameters)==null?void 0:U.docs,source:{originalSource:`{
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
}`,...(V=(X=k.parameters)==null?void 0:X.docs)==null?void 0:V.source},description:{story:`The general tokens a chart borrows, with the property each one actually sets. A
chart is mostly furniture, and all of it comes from the same tokens every other
component uses.`,...(J=(Y=k.parameters)==null?void 0:Y.docs)==null?void 0:J.description}}};var Z,ee,te,ae,se;v.parameters={...v.parameters,docs:{...(Z=v.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(te=(ee=v.parameters)==null?void 0:ee.docs)==null?void 0:te.source},description:{story:`What this palette does not answer. A foundation page that only lists what exists
teaches people to improvise the rest, which is how colours get invented.`,...(se=(ae=v.parameters)==null?void 0:ae.docs)==null?void 0:se.description}}};const _e=["TheMarks","TheSeries","TheCalmTheme","WhichChartUsesWhich","TheFurniture","WhatIsMissing"];export{w as TheCalmTheme,k as TheFurniture,y as TheMarks,f as TheSeries,v as WhatIsMissing,x as WhichChartUsesWhich,_e as __namedExportsOrder,Oe as default};
//# sourceMappingURL=ChartColors.stories-CCa_vFOn.js.map
