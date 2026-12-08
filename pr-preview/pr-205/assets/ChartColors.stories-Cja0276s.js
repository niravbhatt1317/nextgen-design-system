import{j as e}from"./iframe-DZxOGZ4f.js";import{p as b,T as f,N as k,m as n,r as j,d as v,C as m,h,c as S}from"./colorLab-BuxywriD.js";import"./preload-helper-Dp1pzeXC.js";import"./Tooltip-DZqm1iEM.js";import"./index-DsPRhldE.js";import"./index-DzPe-Nci.js";import"./index-JaPcPcVo.js";import"./index-DfJQDJIJ.js";import"./index-RbpcQZ0G.js";import"./index-BGamvg-Z.js";import"./index-BGFwDXnF.js";import"./index-D8LfANpX.js";import"./index-DK0hODln.js";import"./index-CMEy1fSI.js";import"./index-CxVTruG3.js";import"./index-CdObxQM3.js";import"./index-D6i5TEue.js";import"./index-XzIYoiqO.js";import"./index-CcRgbaMz.js";const u=["Bar list","Columns","Heat table","Histogram","Stacked bars","Status blocks","Trend line"],P=[{token:"chart-good",job:"the mark is healthy",charts:["Bar list","Stacked bars","Status blocks","Trend line"]},{token:"chart-warn",job:"the mark needs attention",charts:["Stacked bars","Status blocks"]},{token:"chart-crit",job:"the mark is in trouble",charts:["Bar list","Columns","Histogram","Stacked bars","Status blocks"]}],J=[{token:"chart-info",job:"a neutral line",charts:["Trend line"]},{token:"chart-bar",job:"a count bar",charts:["Bar list","Columns","Histogram"]}],Q=[1,2,3,4,5].map(t=>({token:`chart-s${String(t)}`,job:t===1?"the lightest cell — nearly nothing":`level ${String(t)} of five`,charts:["Heat table"]})),Y=[...P,...J,...Q],V=[{token:"border",job:"the axis rule and every gridline",where:"border-bottom, stroke",charts:["Columns","Histogram","Stacked bars","Trend line"]},{token:"muted",job:"a cell with no data at all",where:"background on [data-level='0']",charts:["Heat table"]},{token:"muted-foreground",job:"axis numbers, captions, the footnote under a chart",where:"color",charts:["Columns","Heat table","Histogram","Stacked bars","Status blocks","Trend line"]},{token:"foreground",job:"a figure beside a mark, and the focus outline",where:"color, outline",charts:["Bar list","Columns","Heat table","Histogram","Stacked bars","Status blocks"]},{token:"background",job:"the 2px ring that keeps a dot off the line behind it",where:"box-shadow, color",charts:["Stacked bars","Trend line"]},{token:"accent",job:"the row or bin under the pointer",where:"background on :hover",charts:["Bar list","Histogram"]},{token:"secondary",job:"the row under the pointer",where:"background on :hover",charts:["Stacked bars"]},{token:"ring",job:"the focus ring on a cell, a row, a legend button",where:"outline on :focus-visible",charts:["Heat table","Stacked bars"]},{token:"neutral-20",job:"the empty part of a bar track, and a legend button hovered",where:"background",charts:["Bar list","Stacked bars"]},{token:"neutral-30",job:"the edge of a legend button hovered",where:"border-color",charts:["Stacked bars"]},{token:"neutral-90",job:"the second line of a row name, and the side figures",where:"color",charts:["Stacked bars"]}],Z=[{token:"neutral-40",job:"a column or bar asking for the quiet tone — a published choice, from a raw ramp step",where:"[data-tone='quiet'] on .mdt-chart-col__b and .mdt-chart-bar__b"},{token:"neutral-50",job:"the same tone again, one step darker, on a stacked segment and its legend key",where:"[data-tone='quiet'] on .mdt-chart-stack-seg and .mdt-chart-stack-key"}],l={textAlign:"left",padding:"8px 10px",borderBottom:"1px solid hsl(var(--mdt-border))",fontSize:11.5,fontWeight:600,letterSpacing:"0.02em",textTransform:"uppercase",color:"hsl(var(--mdt-muted-foreground))",whiteSpace:"nowrap"},r={padding:"9px 10px",borderBottom:"1px solid hsl(var(--mdt-border))",fontSize:13,verticalAlign:"middle"},T={mark:3,fill:4.5},ee={mark:["On light card","On dark card"],fill:["Text on it, light","Text on it, dark"]},C=(t,o,s)=>t==="mark"?S(s,h(o,"--mdt-card")):S(h(o,"--mdt-foreground"),s),A=({value:t,floor:o})=>{const s=t<o;return e.jsx("span",{style:{...n,fontSize:12,fontWeight:s?700:400,color:s?"hsl(var(--mdt-red-70))":"hsl(var(--mdt-muted-foreground))"},children:t===0?"—":`${t.toFixed(2)}:1`})},te=({mark:t,light:o,dark:s,measure:a})=>{const d=`--mdt-${t.token}`,c=h(o,d),i=h(s,d);return e.jsxs("tr",{children:[e.jsx("td",{style:{...r,...n,whiteSpace:"nowrap"},children:d}),e.jsx("td",{style:r,children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("div",{style:{width:54},children:e.jsx(m,{hex:c,token:`${d} (light)`,height:26})}),e.jsx("span",{style:{...n,fontSize:12},children:c===""?"missing":c})]})}),e.jsx("td",{style:r,children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("div",{style:{width:54},children:e.jsx(m,{hex:i,token:`${d} (dark)`,height:26})}),e.jsx("span",{style:{...n,fontSize:12},children:i===""?"missing":i})]})}),e.jsx("td",{style:r,children:e.jsx(A,{value:C(a,o,c),floor:T[a]})}),e.jsx("td",{style:r,children:e.jsx(A,{value:C(a,s,i),floor:T[a]})}),e.jsx("td",{style:{...r,color:"hsl(var(--mdt-muted-foreground))"},children:t.job})]})},w=({heading:t,lead:o,marks:s,measure:a})=>{const d=j(),c=v();return e.jsxs("section",{style:{marginBottom:34},children:[e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:t}),e.jsx("p",{style:{margin:"0 0 12px",fontSize:13,maxWidth:"72ch",lineHeight:1.6,color:"hsl(var(--mdt-muted-foreground))"},children:o}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:760},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","Light","Dark",...ee[a],"What it means"].map(i=>e.jsx("th",{style:l,children:i},i))})}),e.jsx("tbody",{children:s.map(i=>e.jsx(te,{mark:i,light:d,dark:c,measure:a},i.token))})]})})]})},we={title:"Foundation/Colors/Charts",parameters:{layout:"fullscreen",docs:{description:{component:["The ten `--mdt-chart-*` colours, which are the only tokens in the system that paint a","data mark — and the general tokens the charts borrow for everything that is not data.","","**Light and dark are side by side on every row**, both read live from the stylesheet, so","a pair cannot go stale and dark is never a guess. Click any swatch to copy its hex.","","Added 2026-10-28, from the ten Pranjal picked for the console’s Health charts on","2026-10-15. They are a flat set, not a ramp — see [Palette](?path=/docs/foundation-colors-palette--docs)","for the twelve families every other colour in the system comes from."].join(`
`)}}}},p={render:()=>e.jsxs("div",{style:b,children:[e.jsx(f,{lead:"Ten tokens, each with a light value and a dark one. Every hex is read from the running stylesheet; click a swatch to copy it.",children:"Chart colours"}),e.jsx(w,{heading:"Status — reserved",lead:"A verdict about the thing being measured. These are reserved: a chart never reaches for one of them because it has run out of series colours, and they always ship with a legend or a label, never colour alone.",marks:P,measure:"mark"}),e.jsx(w,{heading:"Magnitude — no verdict",lead:"How much, not how bad. A count bar and a neutral line, for the charts that measure something without judging it.",marks:J,measure:"mark"}),e.jsx(w,{heading:"Scale — one hue, five steps",lead:"The only ramp in the chart palette, and the one place a chart colour means a quantity rather than a state. Lighter is less.",marks:Q,measure:"fill"}),e.jsxs(k,{children:[e.jsx("b",{children:"The amber is the one to watch."})," Its ratio against the light card is measured above and sits well under 3:1, so a chart that uses it carries a legend or a one-line note — colour alone would not be readable. That was known when the ten landed and is recorded in"," ",e.jsx("code",{style:n,children:"TOKENS.md"}),"."]})]})},g={render:()=>e.jsxs("div",{style:b,children:[e.jsx(f,{lead:"Data rows first — the colour is the information. Chrome rows after — the colour is the furniture. Seven charts, and no chart uses more than five of the ten.",children:"Which chart uses which"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:820},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:l,children:"Token"}),u.map(t=>e.jsx("th",{style:{...l,textAlign:"center"},children:t},t))]})}),e.jsxs("tbody",{children:[e.jsx("tr",{children:e.jsx("td",{colSpan:u.length+1,style:{...r,...l,borderBottom:"none",paddingTop:16},children:"Data — the colour is the value"})}),Y.map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{...r,...n,whiteSpace:"nowrap"},children:`--mdt-${t.token}`}),u.map(o=>e.jsx("td",{style:{...r,textAlign:"center"},children:t.charts.includes(o)?e.jsx("span",{"aria-label":`${t.token} is used by ${o}`,style:{display:"inline-block",width:9,height:9,borderRadius:999,background:`hsl(var(--mdt-${t.token}))`,boxShadow:"0 0 0 1px hsl(var(--mdt-border))"}}):e.jsx("span",{style:{color:"hsl(var(--mdt-neutral-40))"},"aria-hidden":"true",children:"·"})},o))]},t.token)),e.jsx("tr",{children:e.jsx("td",{colSpan:u.length+1,style:{...r,...l,borderBottom:"none",paddingTop:20},children:"Chrome — the colour is the furniture"})}),V.map(t=>e.jsxs("tr",{children:[e.jsx("td",{style:{...r,...n,whiteSpace:"nowrap"},children:`--mdt-${t.token}`}),u.map(o=>e.jsx("td",{style:{...r,textAlign:"center"},children:e.jsx("span",{style:{color:t.charts.includes(o)?"hsl(var(--mdt-foreground))":"hsl(var(--mdt-neutral-40))"},children:t.charts.includes(o)?"•":"·"})},o))]},t.token))]})]})}),e.jsxs(k,{children:[e.jsx("b",{children:"Read the two halves differently."})," A data row answers “what does this colour say”. A chrome row answers “what is this part of the chart made of” — an axis rule, an empty track, a hover ground — and would mean nothing as a series colour. The heat table is the only chart that uses the five-step scale, and the trend line the only one that uses ",e.jsx("code",{style:n,children:"--mdt-chart-info"}),"."]})]})},y={render:()=>e.jsxs("div",{style:b,children:[e.jsx(f,{lead:"Eleven general tokens, none of which carries a data value. This is why a chart has no colours of its own for a grid, a hover or a label — it uses the system's.",children:"The furniture"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:760},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","Light","Dark","Its job here","What it sets"].map(t=>e.jsx("th",{style:l,children:t},t))})}),e.jsx("tbody",{children:V.map(t=>{const o=j(),s=v(),a=`--mdt-${t.token}`;return e.jsxs("tr",{children:[e.jsx("td",{style:{...r,...n,whiteSpace:"nowrap"},children:a}),e.jsx("td",{style:r,children:e.jsx("div",{style:{width:54},children:e.jsx(m,{hex:h(o,a),token:`${a} (light)`,height:22})})}),e.jsx("td",{style:r,children:e.jsx("div",{style:{width:54},children:e.jsx(m,{hex:h(s,a),token:`${a} (dark)`,height:22})})}),e.jsx("td",{style:r,children:t.job}),e.jsx("td",{style:{...r,...n,fontSize:11.5},children:t.where})]},t.token)})})]})}),e.jsxs(k,{children:[e.jsx("b",{children:"Three of these are raw ramp steps, not semantic names"})," —"," ",e.jsx("code",{style:n,children:"neutral-20"}),", ",e.jsx("code",{style:n,children:"neutral-30"})," and"," ",e.jsx("code",{style:n,children:"neutral-90"}),". Every one of them is a token, so no rule is broken, but the rest of the library reaches for ",e.jsx("code",{style:n,children:"border"}),","," ",e.jsx("code",{style:n,children:"muted"})," and ",e.jsx("code",{style:n,children:"muted-foreground"})," for the same three jobs. Worth settling before the charts grow."]})]})},x={render:()=>e.jsxs("div",{style:b,children:[e.jsx(f,{lead:"Three gaps, all of them live. None of these is a colour to invent — each one is a decision for the design owner, logged where decisions are logged.",children:"What is missing"}),e.jsxs("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:["1 — the ",e.jsx("code",{style:n,children:"quiet"})," tone has no token"]}),e.jsxs("p",{style:{margin:"0 0 14px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},children:[e.jsx("code",{style:n,children:"quiet"})," is a published tone, not an internal detail:"," ",e.jsx("code",{style:n,children:"ChartCountTone"})," is"," ",e.jsx("code",{style:n,children:"'bar' | 'crit' | 'quiet'"}),", and"," ",e.jsx("code",{style:n,children:"StackedBarsTone"})," carries it beside ",e.jsx("code",{style:n,children:"good"})," ","and ",e.jsx("code",{style:n,children:"warn"}),". A consumer can ask for it by name. It is the one mark colour with no ",e.jsx("code",{style:n,children:"--mdt-chart-*"})," token, so it reaches straight into the neutral ramp — at two different steps, depending on the chart:"]}),e.jsx("div",{style:{overflowX:"auto",marginBottom:26},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:700},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","Light","Dark","Where it is painted"].map(t=>e.jsx("th",{style:l,children:t},t))})}),e.jsx("tbody",{children:Z.map(t=>{const o=j(),s=v(),a=`--mdt-${t.token}`;return e.jsxs("tr",{children:[e.jsx("td",{style:{...r,...n,whiteSpace:"nowrap"},children:a}),e.jsx("td",{style:r,children:e.jsx("div",{style:{width:54},children:e.jsx(m,{hex:h(o,a),token:`${a} (light)`,height:22})})}),e.jsx("td",{style:r,children:e.jsx("div",{style:{width:54},children:e.jsx(m,{hex:h(s,a),token:`${a} (dark)`,height:22})})}),e.jsxs("td",{style:{...r,fontSize:12.5},children:[e.jsx("div",{children:t.job}),e.jsx("div",{style:{...n,fontSize:11,color:"hsl(var(--mdt-muted-foreground))"},children:t.where})]})]},t.token)})})]})}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"2 — the amber is under 3:1 against the light card"}),e.jsx("p",{style:{margin:"0 0 22px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},children:"Measured on the Marks page above, not asserted here. It ships with that known, and the mitigation is a legend or a label on every chart that uses it. It is not a colour to quietly brighten."}),e.jsx("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px"},children:"3 — there is no series palette"}),e.jsx("p",{style:{margin:"0 0 8px",fontSize:13,maxWidth:"72ch",lineHeight:1.65,color:"hsl(var(--mdt-muted-foreground))"},children:"Nothing here answers “colour six lines that are only different from each other”. The status colours cannot do it — they carry verdicts. The five-step scale cannot — it is one hue. So a chart with six modules on it has nothing on-system to reach for, which is the gap that matters most as the chart layer grows."}),e.jsxs(k,{children:[e.jsxs("b",{children:["The five ",e.jsx("code",{style:n,children:"Category"})," families are the candidates"]})," ","— indigo, teal, magenta, cyan and lime, declared on the"," ",e.jsx("a",{href:"?path=/docs/foundation-colors-palette--docs",children:"Palette"})," page as carrying no meaning on purpose. They are not on this page yet because a series palette needs a dark step that works as a mark, and no Category family has one today. That gap is written down in"," ",e.jsx("code",{style:n,children:"MISSING-TOKENS.md"})," and is the design owner’s call. Until it is ruled, there is nothing here to use — and inventing one is not an option."]})]})};var W,H,$,N,z;p.parameters={...p.parameters,docs:{...(W=p.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Ten tokens, each with a light value and a dark one. Every hex is read from the running stylesheet; click a swatch to copy it.">
        Chart colours
      </Title>
      <Group heading="Status — reserved" lead="A verdict about the thing being measured. These are reserved: a chart never reaches for one of them because it has run out of series colours, and they always ship with a legend or a label, never colour alone." marks={STATUS} measure="mark" />
      <Group heading="Magnitude — no verdict" lead="How much, not how bad. A count bar and a neutral line, for the charts that measure something without judging it." marks={MAGNITUDE} measure="mark" />
      <Group heading="Scale — one hue, five steps" lead="The only ramp in the chart palette, and the one place a chart colour means a quantity rather than a state. Lighter is less." marks={SCALE} measure="fill" />
      <Note>
        <b>The amber is the one to watch.</b> Its ratio against the light card is measured above and
        sits well under 3:1, so a chart that uses it carries a legend or a one-line note — colour
        alone would not be readable. That was known when the ten landed and is recorded in{' '}
        <code style={mono}>TOKENS.md</code>.
      </Note>
    </div>
}`,...($=(H=p.parameters)==null?void 0:H.docs)==null?void 0:$.source},description:{story:`The ten colours a chart may paint a mark with, in the three jobs they do. Nothing
else in the system is allowed to carry a value, and nothing here is allowed to
carry anything else.`,...(z=(N=p.parameters)==null?void 0:N.docs)==null?void 0:z.description}}};var I,R,E,M,q;g.parameters={...g.parameters,docs:{...(I=g.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(E=(R=g.parameters)==null?void 0:R.docs)==null?void 0:E.source},description:{story:"Which chart paints with which. Taken off `chart.css` by walking its rules, so this\ngrid is a measurement of the stylesheet rather than a description of it.",...(q=(M=g.parameters)==null?void 0:M.docs)==null?void 0:q.description}}};var B,D,O,L,U;y.parameters={...y.parameters,docs:{...(B=y.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(O=(D=y.parameters)==null?void 0:D.docs)==null?void 0:O.source},description:{story:`The general tokens a chart borrows, with the property each one actually sets. A
chart is mostly furniture, and all of it comes from the same tokens every other
component uses.`,...(U=(L=y.parameters)==null?void 0:L.docs)==null?void 0:U.description}}};var G,_,X,F,K;x.parameters={...x.parameters,docs:{...(G=x.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Three gaps, all of them live. None of these is a colour to invent — each one is a decision for the design owner, logged where decisions are logged.">
        What is missing
      </Title>

      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '0 0 4px'
    }}>
        1 — the <code style={mono}>quiet</code> tone has no token
      </h2>
      <p style={{
      margin: '0 0 14px',
      fontSize: 13,
      maxWidth: '72ch',
      lineHeight: 1.65,
      color: 'hsl(var(--mdt-muted-foreground))'
    }}>
        <code style={mono}>quiet</code> is a published tone, not an internal detail:{' '}
        <code style={mono}>ChartCountTone</code> is{' '}
        <code style={mono}>&apos;bar&apos; | &apos;crit&apos; | &apos;quiet&apos;</code>, and{' '}
        <code style={mono}>StackedBarsTone</code> carries it beside <code style={mono}>good</code>{' '}
        and <code style={mono}>warn</code>. A consumer can ask for it by name. It is the one mark
        colour with no <code style={mono}>--mdt-chart-*</code> token, so it reaches straight into
        the neutral ramp — at two different steps, depending on the chart:
      </p>
      <div style={{
      overflowX: 'auto',
      marginBottom: 26
    }}>
        <table style={{
        borderCollapse: 'collapse',
        width: '100%',
        minWidth: 700
      }}>
          <thead>
            <tr>
              {['Token', 'Light', 'Dark', 'Where it is painted'].map(h => <th key={h} style={th}>
                  {h}
                </th>)}
            </tr>
          </thead>
          <tbody>
            {UNNAMED.map(row => {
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
                  <td style={{
                ...td,
                fontSize: 12.5
              }}>
                    <div>{row.job}</div>
                    <div style={{
                  ...mono,
                  fontSize: 11,
                  color: 'hsl(var(--mdt-muted-foreground))'
                }}>
                      {row.where}
                    </div>
                  </td>
                </tr>;
          })}
          </tbody>
        </table>
      </div>

      <h2 style={{
      fontSize: 15,
      fontWeight: 600,
      margin: '0 0 4px'
    }}>
        2 — the amber is under 3:1 against the light card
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
        3 — there is no series palette
      </h2>
      <p style={{
      margin: '0 0 8px',
      fontSize: 13,
      maxWidth: '72ch',
      lineHeight: 1.65,
      color: 'hsl(var(--mdt-muted-foreground))'
    }}>
        Nothing here answers &ldquo;colour six lines that are only different from each other&rdquo;.
        The status colours cannot do it — they carry verdicts. The five-step scale cannot — it is
        one hue. So a chart with six modules on it has nothing on-system to reach for, which is the
        gap that matters most as the chart layer grows.
      </p>
      <Note>
        <b>
          The five <code style={mono}>Category</code> families are the candidates
        </b>{' '}
        — indigo, teal, magenta, cyan and lime, declared on the{' '}
        <a href="?path=/docs/foundation-colors-palette--docs">Palette</a> page as carrying no
        meaning on purpose. They are not on this page yet because a series palette needs a dark step
        that works as a mark, and no Category family has one today. That gap is written down in{' '}
        <code style={mono}>MISSING-TOKENS.md</code> and is the design owner&rsquo;s call. Until it
        is ruled, there is nothing here to use — and inventing one is not an option.
      </Note>
    </div>
}`,...(X=(_=x.parameters)==null?void 0:_.docs)==null?void 0:X.source},description:{story:`What this palette does not answer. A foundation page that only lists what exists
teaches people to improvise the rest, which is how colours get invented.`,...(K=(F=x.parameters)==null?void 0:F.docs)==null?void 0:K.description}}};const je=["TheMarks","WhichChartUsesWhich","TheFurniture","WhatIsMissing"];export{y as TheFurniture,p as TheMarks,x as WhatIsMissing,g as WhichChartUsesWhich,je as __namedExportsOrder,we as default};
//# sourceMappingURL=ChartColors.stories-Cja0276s.js.map
