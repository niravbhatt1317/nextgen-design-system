import{j as e}from"./iframe-AgFcmvX4.js";import{p as c,T as u,N as i,m as a,r as de,d as ce,C as k,h as g,c as T}from"./colorLab-CMou7lkQ.js";import"./preload-helper-Dp1pzeXC.js";import"./Tooltip-CmZp6hUB.js";import"./index-D72_PRO5.js";import"./index-DwDTcIoM.js";import"./index-B0XyYCqD.js";import"./index-DtS-diL3.js";import"./index-Cuzvjy4T.js";import"./index-C0vciyvA.js";import"./index-D7D9lJDX.js";import"./index-DebuUW9w.js";import"./index-CJLrJz2p.js";import"./index-Di81lJW3.js";import"./index-DzW4JRz9.js";import"./index-FaRPqJZR.js";import"./index-CJykUzzf.js";import"./index-V7R7baA2.js";import"./index-CcRgbaMz.js";const me=[{token:"chart-good",job:"the mark is healthy"},{token:"chart-warn",job:"the mark needs attention"},{token:"chart-crit",job:"the mark is in trouble"}],ge=[{token:"chart-info",job:"a neutral line"},{token:"chart-bar",job:"a count bar"}],pe=[1,2,3,4,5].map(t=>({token:`chart-s${String(t)}`,job:t===1?"the lightest cell — nearly nothing":`level ${String(t)} of five`})),be=[{token:"chart-categorical-1",job:"series one — indigo-60, a step we already ship"},{token:"chart-categorical-2",job:"series two — magenta-50, a step we already ship"},{token:"chart-categorical-3",job:"series three — lime-60, a step we already ship"},{token:"chart-categorical-4",job:"series four — rust, new"},{token:"chart-categorical-5",job:"series five — violet, new"},{token:"chart-categorical-6",job:"series six — teal, new, only past five series"},{token:"chart-categorical-7",job:"series seven — cyan, new, only past five series"},{token:"chart-categorical-8",job:"series eight — plum, new, only past five series"}],ye=[{token:"chart-quiet",job:"a de-emphasised mark on the card — a column, a bar"},{token:"chart-neutral",job:"the same intent against other marks — a stacked segment, a legend key"}],fe=[1,2,3,4,5].map(t=>({token:`chart-seq-b-${String(t)}`,job:t===1?"the lightest step — nearly nothing":`level ${String(t)} of five`})),we=["clay","fern","sand","steel","teal","mauve","olive","iris"],xe=we.map((t,s)=>({token:`chart-calm-${String(s+1)}`,job:`series ${String(s+1)} — ${t}`})),ue=(t,s)=>[1,2,3,4,5].map(r=>({token:`chart-calm-seq-${t}-${String(r)}`,job:r===1?`the lightest ${s} — nearly nothing`:`level ${String(r)} of five`})),ve=ue("a","clay"),ke=ue("b","teal"),je=[{token:"border",job:"the axis rule and every gridline",where:"border-bottom, stroke"},{token:"muted",job:"a cell with no data at all",where:"background on [data-level='0']"},{token:"muted-foreground",job:"axis numbers, captions, the footnote under a chart",where:"color"},{token:"foreground",job:"a figure beside a mark, and the focus outline",where:"color, outline"},{token:"background",job:"the 2px ring that keeps a dot off the line behind it",where:"box-shadow, color"},{token:"accent",job:"the row or bin under the pointer",where:"background on :hover"},{token:"secondary",job:"the row under the pointer",where:"background on :hover"},{token:"ring",job:"the focus ring on a cell, a row, a legend button",where:"outline on :focus-visible"},{token:"neutral-20",job:"the empty part of a bar track, and a legend button hovered",where:"background"},{token:"neutral-30",job:"the edge of a legend button hovered",where:"border-color"},{token:"neutral-90",job:"the second line of a row name, and the side figures",where:"color"}],S={textAlign:"left",padding:"8px 10px",borderBottom:"1px solid hsl(var(--mdt-border))",fontSize:11.5,fontWeight:600,letterSpacing:"0.02em",textTransform:"uppercase",color:"hsl(var(--mdt-muted-foreground))",hyphens:"none"},n={padding:"9px 10px",borderBottom:"1px solid hsl(var(--mdt-border))",fontSize:13,verticalAlign:"middle"},C={mark:3,fill:4.5,quiet:0},Se={mark:["On light card","On dark card"],fill:["Text on it, light","Text on it, dark"],quiet:["On light card","On dark card"]},N=(t,s,r)=>t==="fill"?T(g(s,"--mdt-foreground"),r):T(r,g(s,"--mdt-card")),E=({value:t,floor:s})=>{const r=t<s;return e.jsx("span",{style:{...a,fontSize:12,fontWeight:r?700:400,color:r?"hsl(var(--mdt-red-70))":"hsl(var(--mdt-muted-foreground))"},children:t===0?"—":`${t.toFixed(2)}:1`})},Te=({mark:t,light:s,dark:r,measure:o})=>{const d=`--mdt-${t.token}`,m=g(s,d),h=g(r,d,s);return e.jsxs("tr",{children:[e.jsx("td",{style:{...n,...a,whiteSpace:"nowrap"},children:d}),e.jsx("td",{style:n,children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("div",{style:{width:54},children:e.jsx(k,{hex:m,token:`${d} (light)`,height:26})}),e.jsx("span",{style:{...a,fontSize:12},children:m===""?"missing":m})]})}),e.jsx("td",{style:n,children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("div",{style:{width:54},children:e.jsx(k,{hex:h,token:`${d} (dark)`,height:26})}),e.jsx("span",{style:{...a,fontSize:12},children:h===""?"missing":h})]})}),e.jsx("td",{style:n,children:e.jsx(E,{value:N(o,s,m),floor:C[o]})}),e.jsx("td",{style:n,children:e.jsx(E,{value:N(o,r,h),floor:C[o]})}),e.jsx("td",{style:{...n,color:"hsl(var(--mdt-muted-foreground))"},children:t.job})]})},l=({heading:t,lead:s,marks:r,measure:o})=>{const d=de(),m=ce();return e.jsxs("section",{style:{marginBottom:34},children:[e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:t}),e.jsx("p",{style:{margin:"0 0 12px",fontSize:13,maxWidth:"72ch",lineHeight:1.6,color:"hsl(var(--mdt-muted-foreground))"},children:s}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:760},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","Light","Dark",...Se[o],"What it means"].map(h=>e.jsx("th",{style:S,children:h},h))})}),e.jsx("tbody",{children:r.map(h=>e.jsx(Te,{mark:h,light:d,dark:m,measure:o},h.token))})]})})]})},Ye={title:"Foundation/Colors/Charts",parameters:{layout:"fullscreen",docs:{description:{component:["The colours a chart may paint with, and the rules for picking one.","","**Start with Overview** — it says which kind of colour answers which kind of question,","and carries the three rules. The other pages are the colours themselves.","","**Light and dark sit side by side on every row.** You never choose between them: the","token carries both and the page decides. Click any swatch to copy its hex.","","Charts have three themes. **Default** needs no attribute. **Calm** is picked with",'`data-chart-theme="calm"` on any wrapper above the charts — see Themes. **Lively** is',"not built yet; see Gaps.","","Why each value is what it is — the measurements, the alternatives that were rejected —","is in `TOKENS.md` and `DECISIONS.md`, deliberately not here.","","See [Palette](?path=/docs/foundation-colors-palette--docs) for the twelve families every","other colour in the system comes from."].join(`
`)}}}},j={margin:"0 0 22px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},Ce=()=>{const t=(s,r)=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:8},children:[e.jsx("span",{style:{...a,fontSize:12,width:190,flexShrink:0},children:s}),e.jsx("div",{...r===void 0?{}:{"data-chart-theme":r},style:{display:"flex",gap:4,flex:1},children:[1,2,3,4,5,6,7,8].map(o=>e.jsx("div",{style:{flex:1,height:34,borderRadius:4,background:`hsl(var(--mdt-chart-categorical-${String(o)}))`}},o))})]});return e.jsxs("section",{style:{marginBottom:34},children:[e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"See it work"}),e.jsx("p",{style:{margin:"0 0 12px",fontSize:13,maxWidth:"72ch",lineHeight:1.6,color:"hsl(var(--mdt-muted-foreground))"},children:"Both rows are the same eight swatches asking for the same eight tokens. The only difference is one attribute on the wrapper above them."}),t("no attribute",void 0),t('data-chart-theme="calm"',"calm")]})},Ne=[{question:"Which one is this?",use:"Series colours",token:"chart-categorical-1…8",example:"Three services on one line chart"},{question:"How much is this?",use:"A scale",token:"chart-seq-a-1…5, chart-seq-b-1…5",example:"A heat table, a density map"},{question:"Is this all right?",use:"Status colours",token:"chart-good, chart-warn, chart-crit",example:"An uptime bar, a health block"},{question:"Nothing — ignore this bit",use:"Grey",token:"chart-quiet, chart-neutral",example:"The empty part of a bar"}],Ee=()=>e.jsx("div",{style:{overflowX:"auto",marginBottom:28},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:620},children:[e.jsx("thead",{children:e.jsx("tr",{children:["What the chart is saying","Reach for","Tokens","For example"].map(t=>e.jsx("th",{style:S,children:t},t))})}),e.jsx("tbody",{children:Ne.map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{...n,fontWeight:600},children:t.question}),e.jsx("td",{style:n,children:t.use}),e.jsx("td",{style:{...n,...a,fontSize:11.5},children:t.token}),e.jsx("td",{style:{...n,color:"hsl(var(--mdt-muted-foreground))"},children:t.example})]},t.question))})]})}),p={render:()=>e.jsxs("div",{style:c,children:[e.jsx(u,{lead:"Which colour to use, and the three rules. Every hex on this page is read live from the running stylesheet, in both themes — click a swatch to copy it.",children:"Chart colours"}),e.jsx(Ee,{}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 10px"},children:"The three rules"}),e.jsxs(i,{children:[e.jsx("b",{children:"1 · Use series colours in order."})," The first thing in your chart gets"," ",e.jsx("code",{style:a,children:"categorical-1"}),", the second gets"," ",e.jsx("code",{style:a,children:"categorical-2"}),", and so on. Do not skip, do not pick the one you like, and do not start over at one when you run out — if a chart has more than eight things in it, group the small ones as “Other” or split it into several charts.",e.jsx("br",{}),e.jsx("br",{}),e.jsx("b",{children:"A colour belongs to a thing, not to a position."})," If a filter hides one series, the others keep the colours they had. Repainting them makes people think the data changed."]}),e.jsxs(i,{children:[e.jsx("b",{children:"2 · Never mix series colours with status colours."})," Status says"," ",e.jsx("i",{children:"good, warning, trouble"}),". Series says ",e.jsx("i",{children:"which one"}),". Put both in the same chart and red stops meaning “bad” — it starts meaning “the third one”. Never reach for ",e.jsx("code",{style:a,children:"chart-crit"})," because you have run out of series colours."]}),e.jsxs(i,{children:[e.jsx("b",{children:"3 · Colour is never the only signal."})," Every chart carries a legend, or labels on the marks, or both. Roughly one person in twelve cannot separate some of these pairs by colour alone, and nobody can read a chart printed in black and white. The colours are chosen to be as distinguishable as they can be — they are not a substitute for saying what a mark is."]}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"26px 0 10px"},children:"Reading the tables below"}),e.jsxs(i,{children:["Each colour shows its ",e.jsx("b",{children:"light and dark value side by side"}),". You do not pick between them — the token carries both, and the page you put it on decides which one shows.",e.jsx("br",{}),e.jsx("br",{}),"The two right-hand columns are ",e.jsx("b",{children:"contrast"})," against whatever sits behind the mark. A shape wants ",e.jsx("b",{children:"3:1"}),"; text sitting on a filled area wants ",e.jsx("b",{children:"4.5:1"}),". A figure"," ",e.jsx("b",{style:{color:"hsl(var(--mdt-red-70))"},children:"in red"})," is below its floor, which means that colour must not be the only thing telling you what the mark is. Where that happens it is deliberate and said so on the spot.",e.jsx("br",{}),e.jsx("br",{}),"Every pair has also been checked for colour-blind readability. The numbers behind that, and the reasoning behind every value, are in ",e.jsx("code",{style:a,children:"TOKENS.md"})," and"," ",e.jsx("code",{style:a,children:"DECISIONS.md"})," — they are the record, not something you need to read to use these."]})]})},b={render:()=>e.jsxs("div",{style:c,children:[e.jsx(u,{lead:"Eight colours that say which one, and nothing else. Use them in order.",children:"Series colours"}),e.jsx(l,{heading:"The eight",lead:"Assign them top to bottom: the first series in your chart is categorical-1, the second is categorical-2. Six, seven and eight exist for the charts that genuinely need that many — past five, any palette gets harder to read, so prefer grouping to adding.",marks:be,measure:"mark"}),e.jsxs(i,{children:[e.jsx("b",{children:"These say nothing about whether the news is good."})," They are names, not verdicts. A chart that needs to show health reaches for the status colours instead — and never both in one plot."]}),e.jsx(l,{heading:"Grey — the mark you are not meant to look at",lead:"Two tokens, because it is two jobs. Use chart-quiet for something sitting on the card, like the empty part of a bar. Use chart-neutral where it sits against other coloured marks, like a segment in a stacked bar, because the lighter grey would disappear into its neighbours.",marks:ye,measure:"quiet"}),e.jsxs(i,{children:[e.jsx("b",{children:"The greys are faint on purpose"}),", so they sit below the usual contrast floor and the figures above are not flagged. That is the job — it is the mark you are being asked to skip past. Every chart that uses one prints the number as text beside it, so the value is never carried by the colour."]})]})},y={render:()=>e.jsxs("div",{style:c,children:[e.jsx(u,{lead:"One hue running light to dark. Lighter means less. Use these when the colour itself is the number.",children:"Scales"}),e.jsxs(i,{children:[e.jsx("b",{children:"A scale is for one measure, not for several things."})," A heat table, a density map, a calendar of busy days. If your chart shows separate things rather than more-and-less of one thing, you want the series colours instead.",e.jsx("br",{}),e.jsx("br",{}),e.jsx("b",{children:"There are two, and that is on purpose."})," You need a second only when one chart shows two different quantities side by side, which is rare. Eight scales — one per series colour — would not work even if they existed: a scale uses up its light-to-dark range on the quantity, leaving only hue to tell two scales apart, and at the pale end every scale is nearly white whatever its hue."]}),e.jsx(l,{heading:"Scale A — blue",lead:"The default scale. Also addressable as chart-s1…s5, the names it originally shipped under; both work and always will.",marks:pe,measure:"fill"}),e.jsx(l,{heading:"Scale B — rust",lead:"For the second quantity, when a chart genuinely has two. Built on exactly the same light-to-dark curve as Scale A, so the two behave identically and differ only in colour.",marks:fe,measure:"fill"}),e.jsxs(i,{children:["Contrast here is measured as ",e.jsx("b",{children:"text sitting on the colour"}),", not the colour against the card — a scale step is a filled area with a label on it, so that is the number that matters."]})]})},f={render:()=>e.jsxs("div",{style:c,children:[e.jsx(u,{lead:"Three colours that carry a verdict. Reserved — never borrowed as extra series colours.",children:"Status colours"}),e.jsx(l,{heading:"Status — reserved",lead:"Use these only when the chart is actually judging what it measures. They always ship with a legend, an icon or a label, because red and green alone are exactly the pair most colour-blind readers cannot separate.",marks:me,measure:"mark"}),e.jsx(l,{heading:"Measured, but not judged",lead:"Two more for the charts that count something without saying whether the number is good: a neutral line and a plain count bar.",marks:ge,measure:"mark"}),e.jsxs(i,{children:[e.jsx("b",{children:"The amber sits below the contrast floor on a light card"})," — the figure above says so. That was a deliberate choice when these landed, not an oversight, and the condition attached to it is that any chart using it carries a legend or a label. Do not quietly brighten it; it is a shared token and the console renders it too."]})]})},w={render:()=>e.jsxs("div",{style:c,children:[e.jsx(u,{lead:"The same eight slots, filled differently. Put one attribute on a wrapper and every chart inside it changes palette.",children:"Themes"}),e.jsxs(i,{children:[e.jsx("b",{children:"How to use one."})," Put ",e.jsx("code",{style:a,children:'data-chart-theme="calm"'})," on any element above your charts — a dashboard, a panel, a single card — and every chart inside it picks up that theme.",e.jsx("br",{}),e.jsx("br",{}),e.jsx("b",{children:"Default needs no attribute."})," That is what makes it the default, and it means nothing you have already built changes. There is no prop to thread through and no component to update."]}),e.jsx(Ce,{}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 10px"},children:"Which theme to use"}),e.jsxs(i,{children:[e.jsx("b",{children:"Default"})," — the normal choice. The colours are as far apart as they can be, so a busy chart with six or seven series stays readable.",e.jsx("br",{}),e.jsx("br",{}),e.jsx("b",{children:"Calm"})," — for dense operational screens where several charts sit together. Every colour is held to a similar intensity, so no single series jumps out and the wall of dashboards reads as one surface. The trade is that its colours are a little closer to each other than Default's, so Calm charts lean harder on their legends and labels.",e.jsx("br",{}),e.jsx("br",{}),e.jsx("b",{children:"Lively"})," is planned and not built yet. See the Gaps page."]}),e.jsx(l,{heading:"Calm — the eight",lead:"Clay, fern, sand, steel, teal, mauve, olive and iris. These fill the same eight slots: with the attribute set, categorical-1 is clay.",marks:xe,measure:"mark"}),e.jsx(l,{heading:"Calm — scale A, clay",lead:"Calm brings its own two scales, on the same light-to-dark curve as every other scale in the library.",marks:ve,measure:"fill"}),e.jsx(l,{heading:"Calm — scale B, teal",lead:"The second quantity, same curve, different hue. Clay and teal are the pair of Calm's eight that stay furthest apart across a whole ramp.",marks:ke,measure:"fill"})]})},x={render:()=>e.jsxs("div",{style:c,children:[e.jsx(u,{lead:"Everything on a chart that is not a data mark: the grid, the axis, the hover, the labels. None of it is a chart colour.",children:"Furniture"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:760},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","Light","Dark","What it is for","What it sets"].map(t=>e.jsx("th",{style:S,children:t},t))})}),e.jsx("tbody",{children:je.map(t=>{const s=de(),r=ce(),o=`--mdt-${t.token}`;return e.jsxs("tr",{children:[e.jsx("td",{style:{...n,...a,whiteSpace:"nowrap"},children:o}),e.jsx("td",{style:n,children:e.jsx("div",{style:{width:54},children:e.jsx(k,{hex:g(s,o),token:`${o} (light)`,height:22})})}),e.jsx("td",{style:n,children:e.jsx("div",{style:{width:54},children:e.jsx(k,{hex:g(r,o),token:`${o} (dark)`,height:22})})}),e.jsx("td",{style:n,children:t.job}),e.jsx("td",{style:{...n,...a,fontSize:11.5},children:t.where})]},t.token)})})]})}),e.jsxs(i,{children:[e.jsx("b",{children:"Charts use the system's own tokens here"}),", the same ones every other component uses. That is deliberate: a chart should not have a private idea of what a border or a muted label looks like.",e.jsx("br",{}),e.jsx("br",{}),"Three of these reach for a raw ramp step — ",e.jsx("code",{style:a,children:"neutral-20"}),","," ",e.jsx("code",{style:a,children:"neutral-30"})," and ",e.jsx("code",{style:a,children:"neutral-90"})," — where the rest of the library would use ",e.jsx("code",{style:a,children:"border"}),","," ",e.jsx("code",{style:a,children:"muted"})," and ",e.jsx("code",{style:a,children:"muted-foreground"}),". They are still tokens, so no rule is broken, but it is worth tidying before the charts grow."]})]})},v={render:()=>e.jsxs("div",{style:c,children:[e.jsx(u,{lead:"What is not here yet. None of it is a colour to invent — if you need one of these, say so rather than reaching for something close.",children:"Gaps"}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"1 — nothing shows “above or below”"}),e.jsx("p",{style:j,children:"There is no scale for a number that can go either way — faster and slower than target, over and under budget, up and down on the week. A normal scale cannot do it: it runs in one direction from one colour. That needs two colours meeting at a neutral middle, and it is ruled but not built."}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"2 — the third theme is missing"}),e.jsxs("p",{style:j,children:[e.jsx("b",{children:"Default"})," and ",e.jsx("b",{children:"Calm"})," both ship. ",e.jsx("b",{children:"Lively"}),", meant for pages people read rather than operate, does not. Five of its sixteen colours work as large filled areas but are too faint for a thin line or a small dot — and which five changes between light and dark, which is the awkward part. Nothing in the chart layer can currently express “this one is for fills only”, so shipping it before that exists would hand you a trap. The colours themselves are finished and written down, so picking it up later is building rather than deciding."]}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"3 — the amber is under contrast on light"}),e.jsx("p",{style:j,children:"Known, measured on the Status page, and shipped that way on purpose. The condition is that any chart using it carries a legend or a label. It is not a colour to quietly brighten."}),e.jsxs(i,{children:[e.jsx("b",{children:"Found something missing?"})," Log it in ",e.jsx("code",{style:a,children:"MISSING-TOKENS.md"})," — say what you were looking for, not just what was absent. The next person searches with words, and yours are the evidence."]})]})};var A,q,W,I,z;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Which colour to use, and the three rules. Every hex on this page is read live from the running stylesheet, in both themes — click a swatch to copy it.">
        Chart colours
      </Title>
      <WhichColour />
      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '0 0 10px'
    }}>The three rules</h2>
      <Note>
        <b>1 · Use series colours in order.</b> The first thing in your chart gets{' '}
        <code style={mono}>categorical-1</code>, the second gets{' '}
        <code style={mono}>categorical-2</code>, and so on. Do not skip, do not pick the one you
        like, and do not start over at one when you run out — if a chart has more than eight things
        in it, group the small ones as &ldquo;Other&rdquo; or split it into several charts.
        <br />
        <br />
        <b>A colour belongs to a thing, not to a position.</b> If a filter hides one series, the
        others keep the colours they had. Repainting them makes people think the data changed.
      </Note>
      <Note>
        <b>2 · Never mix series colours with status colours.</b> Status says{' '}
        <i>good, warning, trouble</i>. Series says <i>which one</i>. Put both in the same chart and
        red stops meaning &ldquo;bad&rdquo; — it starts meaning &ldquo;the third one&rdquo;. Never
        reach for <code style={mono}>chart-crit</code> because you have run out of series colours.
      </Note>
      <Note>
        <b>3 · Colour is never the only signal.</b> Every chart carries a legend, or labels on the
        marks, or both. Roughly one person in twelve cannot separate some of these pairs by colour
        alone, and nobody can read a chart printed in black and white. The colours are chosen to be
        as distinguishable as they can be — they are not a substitute for saying what a mark is.
      </Note>
      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '26px 0 10px'
    }}>
        Reading the tables below
      </h2>
      <Note>
        Each colour shows its <b>light and dark value side by side</b>. You do not pick between them
        — the token carries both, and the page you put it on decides which one shows.
        <br />
        <br />
        The two right-hand columns are <b>contrast</b> against whatever sits behind the mark. A
        shape wants <b>3:1</b>; text sitting on a filled area wants <b>4.5:1</b>. A figure{' '}
        <b style={{
        color: 'hsl(var(--mdt-red-70))'
      }}>in red</b> is below its floor, which means
        that colour must not be the only thing telling you what the mark is. Where that happens it
        is deliberate and said so on the spot.
        <br />
        <br />
        Every pair has also been checked for colour-blind readability. The numbers behind that, and
        the reasoning behind every value, are in <code style={mono}>TOKENS.md</code> and{' '}
        <code style={mono}>DECISIONS.md</code> — they are the record, not something you need to read
        to use these.
      </Note>
    </div>
}`,...(W=(q=p.parameters)==null?void 0:q.docs)==null?void 0:W.source},description:{story:`Start here. What each kind of chart colour is for, and the three rules that keep a
chart readable. Everything else on this page is the colours themselves.`,...(z=(I=p.parameters)==null?void 0:I.docs)==null?void 0:z.description}}};var G,O,L,R,D;b.parameters={...b.parameters,docs:{...(G=b.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Eight colours that say which one, and nothing else. Use them in order.">
        Series colours
      </Title>
      <Group heading="The eight" lead="Assign them top to bottom: the first series in your chart is categorical-1, the second is categorical-2. Six, seven and eight exist for the charts that genuinely need that many — past five, any palette gets harder to read, so prefer grouping to adding." marks={SERIES} measure="mark" />
      <Note>
        <b>These say nothing about whether the news is good.</b> They are names, not verdicts. A
        chart that needs to show health reaches for the status colours instead — and never both in
        one plot.
      </Note>
      <Group heading="Grey — the mark you are not meant to look at" lead="Two tokens, because it is two jobs. Use chart-quiet for something sitting on the card, like the empty part of a bar. Use chart-neutral where it sits against other coloured marks, like a segment in a stacked bar, because the lighter grey would disappear into its neighbours." marks={GREYS} measure="quiet" />
      <Note>
        <b>The greys are faint on purpose</b>, so they sit below the usual contrast floor and the
        figures above are not flagged. That is the job — it is the mark you are being asked to skip
        past. Every chart that uses one prints the number as text beside it, so the value is never
        carried by the colour.
      </Note>
    </div>
}`,...(L=(O=b.parameters)==null?void 0:O.docs)==null?void 0:L.source},description:{story:`The eight identity colours. The ones you reach for when a chart shows several
unrelated things and the colour only has to say which is which.`,...(D=(R=b.parameters)==null?void 0:R.docs)==null?void 0:D.description}}};var $,B,M,U,F;y.parameters={...y.parameters,docs:{...($=y.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="One hue running light to dark. Lighter means less. Use these when the colour itself is the number.">
        Scales
      </Title>
      <Note>
        <b>A scale is for one measure, not for several things.</b> A heat table, a density map, a
        calendar of busy days. If your chart shows separate things rather than more-and-less of one
        thing, you want the series colours instead.
        <br />
        <br />
        <b>There are two, and that is on purpose.</b> You need a second only when one chart shows
        two different quantities side by side, which is rare. Eight scales — one per series colour —
        would not work even if they existed: a scale uses up its light-to-dark range on the
        quantity, leaving only hue to tell two scales apart, and at the pale end every scale is
        nearly white whatever its hue.
      </Note>
      <Group heading="Scale A — blue" lead="The default scale. Also addressable as chart-s1…s5, the names it originally shipped under; both work and always will." marks={SCALE} measure="fill" />
      <Group heading="Scale B — rust" lead="For the second quantity, when a chart genuinely has two. Built on exactly the same light-to-dark curve as Scale A, so the two behave identically and differ only in colour." marks={SEQ_B} measure="fill" />
      <Note>
        Contrast here is measured as <b>text sitting on the colour</b>, not the colour against the
        card — a scale step is a filled area with a label on it, so that is the number that matters.
      </Note>
    </div>
}`,...(M=(B=y.parameters)==null?void 0:B.docs)==null?void 0:M.source},description:{story:`The magnitude scales. One hue, five steps, light to dark — the only chart colours
that mean a quantity rather than a name or a state.`,...(F=(U=y.parameters)==null?void 0:U.docs)==null?void 0:F.description}}};var _,H,P,K,Y;f.parameters={...f.parameters,docs:{...(_=f.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Three colours that carry a verdict. Reserved — never borrowed as extra series colours.">
        Status colours
      </Title>
      <Group heading="Status — reserved" lead="Use these only when the chart is actually judging what it measures. They always ship with a legend, an icon or a label, because red and green alone are exactly the pair most colour-blind readers cannot separate." marks={STATUS} measure="mark" />
      <Group heading="Measured, but not judged" lead="Two more for the charts that count something without saying whether the number is good: a neutral line and a plain count bar." marks={MAGNITUDE} measure="mark" />
      <Note>
        <b>The amber sits below the contrast floor on a light card</b> — the figure above says so.
        That was a deliberate choice when these landed, not an oversight, and the condition attached
        to it is that any chart using it carries a legend or a label. Do not quietly brighten it; it
        is a shared token and the console renders it too.
      </Note>
    </div>
}`,...(P=(H=f.parameters)==null?void 0:H.docs)==null?void 0:P.source},description:{story:`The reserved colours. These three mean good, warning and trouble, and they are not
available for anything else.`,...(Y=(K=f.parameters)==null?void 0:K.docs)==null?void 0:Y.description}}};var Q,X,J,V,Z;w.parameters={...w.parameters,docs:{...(Q=w.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="The same eight slots, filled differently. Put one attribute on a wrapper and every chart inside it changes palette.">
        Themes
      </Title>
      <Note>
        <b>How to use one.</b> Put <code style={mono}>data-chart-theme=&quot;calm&quot;</code> on
        any element above your charts — a dashboard, a panel, a single card — and every chart inside
        it picks up that theme.
        <br />
        <br />
        <b>Default needs no attribute.</b> That is what makes it the default, and it means nothing
        you have already built changes. There is no prop to thread through and no component to
        update.
      </Note>
      <SwitchProof />
      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '0 0 10px'
    }}>Which theme to use</h2>
      <Note>
        <b>Default</b> — the normal choice. The colours are as far apart as they can be, so a busy
        chart with six or seven series stays readable.
        <br />
        <br />
        <b>Calm</b> — for dense operational screens where several charts sit together. Every colour
        is held to a similar intensity, so no single series jumps out and the wall of dashboards
        reads as one surface. The trade is that its colours are a little closer to each other than
        Default&apos;s, so Calm charts lean harder on their legends and labels.
        <br />
        <br />
        <b>Lively</b> is planned and not built yet. See the Gaps page.
      </Note>
      <Group heading="Calm — the eight" lead="Clay, fern, sand, steel, teal, mauve, olive and iris. These fill the same eight slots: with the attribute set, categorical-1 is clay." marks={CALM} measure="mark" />
      <Group heading="Calm — scale A, clay" lead="Calm brings its own two scales, on the same light-to-dark curve as every other scale in the library." marks={CALM_SEQ_A} measure="fill" />
      <Group heading="Calm — scale B, teal" lead="The second quantity, same curve, different hue. Clay and teal are the pair of Calm's eight that stay furthest apart across a whole ramp." marks={CALM_SEQ_B} measure="fill" />
    </div>
}`,...(J=(X=w.parameters)==null?void 0:X.docs)==null?void 0:J.source},description:{story:`Themes. The same slots, different values, swapped with one attribute — no component
changes and no prop to pass.`,...(Z=(V=w.parameters)==null?void 0:V.docs)==null?void 0:Z.description}}};var ee,te,ae,se,re;x.parameters={...x.parameters,docs:{...(ee=x.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Everything on a chart that is not a data mark: the grid, the axis, the hover, the labels. None of it is a chart colour.">
        Furniture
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
              {['Token', 'Light', 'Dark', 'What it is for', 'What it sets'].map(h => <th key={h} style={th}>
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
        <b>Charts use the system&apos;s own tokens here</b>, the same ones every other component
        uses. That is deliberate: a chart should not have a private idea of what a border or a muted
        label looks like.
        <br />
        <br />
        Three of these reach for a raw ramp step — <code style={mono}>neutral-20</code>,{' '}
        <code style={mono}>neutral-30</code> and <code style={mono}>neutral-90</code> — where the
        rest of the library would use <code style={mono}>border</code>,{' '}
        <code style={mono}>muted</code> and <code style={mono}>muted-foreground</code>. They are
        still tokens, so no rule is broken, but it is worth tidying before the charts grow.
      </Note>
    </div>
}`,...(ae=(te=x.parameters)==null?void 0:te.docs)==null?void 0:ae.source},description:{story:`The general tokens a chart borrows for everything that is not data — grids, labels,
hovers. A chart has no colours of its own for these.`,...(re=(se=x.parameters)==null?void 0:se.docs)==null?void 0:re.description}}};var oe,ne,ie,he,le;v.parameters={...v.parameters,docs:{...(oe=v.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="What is not here yet. None of it is a colour to invent — if you need one of these, say so rather than reaching for something close.">
        Gaps
      </Title>
      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '0 0 4px'
    }}>
        1 — nothing shows &ldquo;above or below&rdquo;
      </h2>
      <p style={gapText}>
        There is no scale for a number that can go either way — faster and slower than target, over
        and under budget, up and down on the week. A normal scale cannot do it: it runs in one
        direction from one colour. That needs two colours meeting at a neutral middle, and it is
        ruled but not built.
      </p>
      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '0 0 4px'
    }}>
        2 — the third theme is missing
      </h2>
      <p style={gapText}>
        <b>Default</b> and <b>Calm</b> both ship. <b>Lively</b>, meant for pages people read rather
        than operate, does not. Five of its sixteen colours work as large filled areas but are too
        faint for a thin line or a small dot &mdash; and which five changes between light and dark,
        which is the awkward part. Nothing in the chart layer can currently express &ldquo;this one
        is for fills only&rdquo;, so shipping it before that exists would hand you a trap. The
        colours themselves are finished and written down, so picking it up later is building rather
        than deciding.
      </p>
      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '0 0 4px'
    }}>
        3 — the amber is under contrast on light
      </h2>
      <p style={gapText}>
        Known, measured on the Status page, and shipped that way on purpose. The condition is that
        any chart using it carries a legend or a label. It is not a colour to quietly brighten.
      </p>
      <Note>
        <b>Found something missing?</b> Log it in <code style={mono}>MISSING-TOKENS.md</code> — say
        what you were looking for, not just what was absent. The next person searches with words,
        and yours are the evidence.
      </Note>
    </div>
}`,...(ie=(ne=v.parameters)==null?void 0:ne.docs)==null?void 0:ie.source},description:{story:`What this palette does not answer yet. A page that lists only what exists teaches
people to improvise the rest, which is how colours get invented.`,...(le=(he=v.parameters)==null?void 0:he.docs)==null?void 0:le.description}}};const Qe=["Overview","Series","Scales","Status","Themes","Furniture","Gaps"];export{x as Furniture,v as Gaps,p as Overview,y as Scales,b as Series,f as Status,w as Themes,Qe as __namedExportsOrder,Ye as default};
//# sourceMappingURL=ChartColors.stories-CWk14BrU.js.map
