import{j as e}from"./iframe-pzS-wUbD.js";import{p as g,T as u,N as f,s as d,a as y,m as a,c as M,r as O,h as G,C as X}from"./colorLab-B03LD0x0.js";import"./preload-helper-Dp1pzeXC.js";import"./Tooltip-CcHCIrok.js";import"./index-_tsqMz7W.js";import"./index-lNdGJnSX.js";import"./index-Dp3tj2Fv.js";import"./index-D-nsvYSr.js";import"./index-D65USGfj.js";import"./index-DFhLFjO7.js";import"./index-CjJip14o.js";import"./index-BSo05PGH.js";import"./index-ByXA2OB8.js";import"./index-CnIdG8-1.js";import"./index-DF3JTiYA.js";import"./index-BjizltHY.js";import"./index-Brn2_59x.js";import"./index-CvuVXdFy.js";import"./index-BARkj9Z8.js";const s=[5,10,20,30,40,50,60,70,80,90,100],b=[{key:"neutral",name:"Neutral",role:"Text, borders and surfaces",steps:[10,20,30,40,50,60,70,80,90,100,110,120,130,140,150,160],ink:null,added:!1},{key:"red",name:"Red",role:"Danger",steps:[5,10,20,30,40,50,60,65,70,80,90,100],ink:70,added:!1},{key:"orange",name:"Orange",role:"Warning",steps:[5,10,20,30,40,50,60,65,70,80,90,100],ink:80,added:!1},{key:"yellow",name:"Yellow",role:"Caution",steps:s,ink:90,added:!1},{key:"green",name:"Green",role:"Success",steps:s,ink:80,added:!1},{key:"blue",name:"Blue",role:"Brand, information, the focus edge",steps:[5,10,20,30,40,50,55,60,65,70,80,90,100],ink:80,added:!1},{key:"purple",name:"Purple",role:"AI",steps:s,ink:90,added:!1},{key:"indigo",name:"Indigo",role:"Category — the LDAP source chip",steps:s,ink:70,added:!0},{key:"teal",name:"Teal",role:"Category — the SCIM source chip",steps:s,ink:80,added:!0},{key:"magenta",name:"Magenta",role:"Category",steps:s,ink:80,added:!0},{key:"cyan",name:"Cyan",role:"Category",steps:s,ink:80,added:!0},{key:"lime",name:"Lime",role:"Category",steps:s,ink:80,added:!0}],$={5:["Wash","the faintest possible ground"],10:["Tint","chip and banner backgrounds"],20:["Tint strong","avatar circles, a pressed tint"],30:["Border soft","dividers drawn inside a tint"],40:["Border","outlines and control edges"],50:["Light solid","disabled fills, chart bands"],55:["Half-step","between light and solid"],60:["Solid","the colour itself — dots, icons, fills"],65:["Half-step","between solid and its hover"],70:["Solid dark","hover and pressed"],80:["Ink","text sitting on a tint"],90:["Ink deep","text that needs more weight"],100:["Deepest","dark-mode grounds"],110:["—","deep neutral"],120:["—","deep neutral"],130:["—","deep neutral"],140:["—","deep neutral"],150:["—","deep neutral"],160:["Near-black","the darkest ground"]},J=[{token:"purple-70",console:"#5B27B0"},{token:"purple-60",console:"#6C2ED1"},{token:"blue-70",console:"#0A2666"},{token:"orange-60",console:"#FDB13F"},{token:"green-80",console:"#21823A"},{token:"orange-70",console:"#DA7D0B"},{token:"orange-80",console:"#9F6404"},{token:"neutral-100",console:"#384861"},{token:"blue-55",console:"#036EBA"},{token:"neutral-110",console:"#1D2B3E"},{token:"red-50",console:"#E74536"},{token:"neutral-70",console:"#727283"}],V=12,q=({family:t,step:n,isInk:o})=>{const r=d(t,n);return e.jsxs(X,{hex:r,token:`--mdt-${t}-${y(n)}`,children:[e.jsx("span",{style:{display:"block",fontSize:"var(--mdt-font-size-caption)",fontWeight:"var(--mdt-font-weight-semibold)",color:o?"hsl(var(--mdt-blue-60))":"hsl(var(--mdt-muted-foreground))"},children:y(n)}),e.jsx("span",{style:{...a,display:"block",fontSize:"var(--mdt-font-size-caption)",color:"hsl(var(--mdt-muted-foreground))"},children:r===""?"missing":r})]})},Y=({family:t})=>e.jsxs("section",{style:{marginBottom:26},children:[e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:10,flexWrap:"wrap",marginBottom:8},children:[e.jsx("span",{style:{fontSize:"var(--mdt-font-size-body-large)",fontWeight:"var(--mdt-font-weight-semibold)"},children:t.name}),e.jsx("span",{style:{fontSize:"var(--mdt-font-size-body-small)",color:"hsl(var(--mdt-muted-foreground))"},children:t.role}),t.added?e.jsx("span",{style:{fontSize:"var(--mdt-font-size-caption)",fontWeight:"var(--mdt-font-weight-medium)",padding:"2px 8px",borderRadius:999,background:"hsl(var(--mdt-indigo-10))",color:"hsl(var(--mdt-indigo-70))"},children:"added 2026-09-10"}):null,t.ink!==null?e.jsxs("span",{style:{...a,fontSize:"var(--mdt-font-size-caption)",color:"hsl(var(--mdt-muted-foreground))"},children:["text at −",t.ink]}):null]}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsx("div",{style:{display:"grid",gap:6,minWidth:760,gridTemplateColumns:`repeat(${String(t.steps.length)}, minmax(0, 1fr))`},children:t.steps.map(n=>e.jsx(q,{family:t.key,step:n,isInk:t.ink===n},n))})})]}),ge={title:"Foundation/Colors/Palette",parameters:{layout:"fullscreen",docs:{description:{component:["**Reference — Claude artifact:** [NextGen Colour Palette](https://claude.ai/code/artifact/db469b11-8470-4b45-9128-94b056cc168d), where the five added families, the job of every shade and the text shade per colour were settled. Open it for the reasoning behind the palette on this page.","","Twelve families, 141 shades. **Every swatch is read live from the running stylesheet**,","so this page cannot drift from the tokens it describes — which is how the page it","replaces went wrong. Click any swatch to copy its hex.","","Reach for a token, never a hex code: `hsl(var(--mdt-blue-60))`.","","The ten colours the charts paint their marks with are an applied set rather than a ramp,","and live on their own page: [Charts](?path=/docs/foundation-colors-charts--overview)."].join(`
`)}}}},l={render:()=>e.jsxs("div",{style:g,children:[e.jsx(u,{lead:"Twelve families, 141 shades. Read live from the stylesheet, so nothing here can go stale. Click a swatch to copy its hex.",children:"Colour palette"}),b.map(t=>e.jsx(Y,{family:t},t.key)),e.jsxs(f,{children:[e.jsx("b",{children:"The five category families"})," — indigo, teal, magenta, cyan and lime — carry no meaning on purpose, so a source chip or an avatar never reads as success, warning or danger. Their anchor shades are exactly the colours those chips already painted by hand, so nothing on screen moved when they landed."]})]})},h={render:()=>{var t;return e.jsxs("div",{style:g,children:[e.jsx(u,{lead:"Shown on Blue. Nothing here is a new colour — only a name for what each existing shade is good for.",children:"What each shade is for"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:560,fontSize:"var(--mdt-font-size-body)"},children:[e.jsx("thead",{children:e.jsx("tr",{children:["","Step","Job","What you draw with it"].map(n=>e.jsx("th",{style:{textAlign:"left",fontSize:"var(--mdt-font-size-caption)",fontWeight:"var(--mdt-font-weight-semibold)",letterSpacing:"var(--mdt-tracking-caps)",textTransform:"uppercase",color:"hsl(var(--mdt-muted-foreground))",padding:"0 14px 8px 0",borderBottom:"1px solid hsl(var(--mdt-border))"},children:n},n))})}),e.jsx("tbody",{children:(((t=b[5])==null?void 0:t.steps)??[]).map(n=>{const o=$[n]??["—",""];return e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"9px 14px 9px 0",borderBottom:"1px solid hsl(var(--mdt-border) / 0.5)"},children:e.jsx("span",{style:{display:"inline-block",width:34,height:22,borderRadius:5,background:d("blue",n),border:"1px solid hsl(var(--mdt-border))"}})}),e.jsx("td",{style:{...a,padding:"9px 14px 9px 0",borderBottom:"1px solid hsl(var(--mdt-border) / 0.5)",fontVariantNumeric:"tabular-nums"},children:y(n)}),e.jsx("td",{style:{padding:"9px 14px 9px 0",borderBottom:"1px solid hsl(var(--mdt-border) / 0.5)",fontWeight:"var(--mdt-font-weight-semibold)"},children:o[0]}),e.jsx("td",{style:{padding:"9px 14px 9px 0",borderBottom:"1px solid hsl(var(--mdt-border) / 0.5)",color:"hsl(var(--mdt-muted-foreground))"},children:o[1]})]},n)})})]})})]})}},p={render:()=>e.jsxs("div",{style:g,children:[e.jsx(u,{lead:"Tint at −10, dot at −60, text at the family's own text shade. Every ratio is measured live.",children:"Text on a tint"}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:14},children:b.filter(t=>t.ink!==null).map(t=>{const n=d(t.key,10),o=d(t.key,t.ink??80),r=d(t.key,60),i=M(o,n),m=i>=4.5;return e.jsxs("div",{style:{textAlign:"center"},children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 11px",borderRadius:6,fontSize:"var(--mdt-font-size-body-small)",fontWeight:"var(--mdt-font-weight-medium)",background:n,color:o},children:[e.jsx("span",{style:{width:6,height:6,borderRadius:999,background:r}}),t.name]}),e.jsxs("span",{style:{...a,display:"block",marginTop:4,fontSize:"var(--mdt-font-size-caption)",fontWeight:"var(--mdt-font-weight-semibold)",color:m?"hsl(var(--mdt-green-80))":"hsl(var(--mdt-red-70))"},children:[i.toFixed(2),":1"]}),e.jsxs("span",{style:{...a,display:"block",fontSize:"var(--mdt-font-size-caption)",color:"hsl(var(--mdt-muted-foreground))"},children:["−",t.ink]})]},t.key)})}),e.jsxs(f,{children:["Red reaches 4.5:1 at ",e.jsx("b",{children:"−70"}),". Blue, green, orange and most of the category families need"," ",e.jsx("b",{children:"−80"}),". Yellow and purple have to go all the way to ",e.jsx("b",{children:"−90"}),". Publishing one text shade per family is the only honest answer; a single number across the palette would fail on the bright hues."]})]})},c={render:()=>{const t=O(),n=J.map(o=>{const[r="",i=""]=o.token.split("-"),m=G(t,`--mdt-${o.token}`),x=m===""?d(r,Number(i)):m;return{token:o.token,library:x,console:o.console,apart:M(x,o.console)}}).sort((o,r)=>r.apart-o.apart);return e.jsxs("div",{style:g,children:[e.jsx(u,{lead:"Twenty-four token names paint one colour in this library and another in the console. Nothing on either side moves until each one is ruled on.",children:"Where the console and the library disagree"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",minWidth:620,fontSize:"var(--mdt-font-size-body)"},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Token","This library","The console","Apart"].map(o=>e.jsx("th",{style:{textAlign:"left",fontSize:"var(--mdt-font-size-caption)",fontWeight:"var(--mdt-font-weight-semibold)",letterSpacing:"var(--mdt-tracking-caps)",textTransform:"uppercase",color:"hsl(var(--mdt-muted-foreground))",padding:"0 14px 8px 0",borderBottom:"1px solid hsl(var(--mdt-border))"},children:o},o))})}),e.jsx("tbody",{children:n.map(o=>e.jsxs("tr",{children:[e.jsx("td",{style:{...a,fontWeight:"var(--mdt-font-weight-semibold)",padding:"9px 14px 9px 0",borderBottom:"1px solid hsl(var(--mdt-border) / 0.5)"},children:o.token}),[["library",o.library],["console",o.console]].map(([r,i])=>e.jsxs("td",{style:{padding:"9px 14px 9px 0",borderBottom:"1px solid hsl(var(--mdt-border) / 0.5)"},children:[e.jsx("span",{style:{display:"inline-block",width:22,height:22,borderRadius:5,marginRight:8,verticalAlign:"middle",background:i,border:"1px solid hsl(var(--mdt-border))"}}),e.jsx("span",{style:{...a,fontSize:"var(--mdt-font-size-code)"},children:i})]},r)),e.jsxs("td",{style:{...a,fontWeight:"var(--mdt-font-weight-semibold)",fontVariantNumeric:"tabular-nums",padding:"9px 14px 9px 0",borderBottom:"1px solid hsl(var(--mdt-border) / 0.5)",color:o.apart>=1.4?"hsl(var(--mdt-red-70))":"hsl(var(--mdt-orange-80))"},children:[o.apart.toFixed(2),"×"]})]},o.token))})]})}),e.jsxs("p",{style:{marginTop:12,fontSize:"var(--mdt-font-size-body-small)",color:"hsl(var(--mdt-muted-foreground))"},children:["Plus ",V," more that differ only slightly — rounding and near-misses, but still two answers to the same name."]}),e.jsxs(f,{children:["Each of these is one of three things: ",e.jsx("b",{children:"the console is right"})," and this library should adopt its value; ",e.jsx("b",{children:"the library is right"})," and the console should drop its override; or"," ",e.jsx("b",{children:"both are right"})," and they are genuinely different colours that need different names. Purple is the loudest — the console’s is more than twice as dark as this one’s."]})]})}};var v,k,w,j,S;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Twelve families, 141 shades. Read live from the stylesheet, so nothing here can go stale. Click a swatch to copy its hex.">
        Colour palette
      </Title>
      {FAMILIES.map(family => <Ladder key={family.key} family={family} />)}
      <Note>
        <b>The five category families</b> — indigo, teal, magenta, cyan and lime — carry no meaning
        on purpose, so a source chip or an avatar never reads as success, warning or danger. Their
        anchor shades are exactly the colours those chips already painted by hand, so nothing on
        screen moved when they landed.
      </Note>
    </div>
}`,...(w=(k=l.parameters)==null?void 0:k.docs)==null?void 0:w.source},description:{story:`The whole palette, one family per row. Seven families were already here; five
were added on 10 Sep 2026 because our interface needed colours that carry no
meaning, and there was nothing to reach for — so they had been written by
hand into the chip code instead.

Click any swatch to copy its hex.`,...(S=(j=l.parameters)==null?void 0:j.docs)==null?void 0:S.description}}};var T,z,B,W,R;h.parameters={...h.parameters,docs:{...(T=h.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Shown on Blue. Nothing here is a new colour — only a name for what each existing shade is good for.">
        What each shade is for
      </Title>
      <div style={{
      overflowX: 'auto'
    }}>
        <table style={{
        borderCollapse: 'collapse',
        width: '100%',
        minWidth: 560,
        fontSize: 'var(--mdt-font-size-body)'
      }}>
          <thead>
            <tr>
              {['', 'Step', 'Job', 'What you draw with it'].map(h => <th key={h} style={{
              textAlign: 'left',
              fontSize: 'var(--mdt-font-size-caption)',
              fontWeight: 'var(--mdt-font-weight-semibold)',
              letterSpacing: 'var(--mdt-tracking-caps)',
              textTransform: 'uppercase',
              color: 'hsl(var(--mdt-muted-foreground))',
              padding: '0 14px 8px 0',
              borderBottom: '1px solid hsl(var(--mdt-border))'
            }}>
                  {h}
                </th>)}
            </tr>
          </thead>
          <tbody>
            {(FAMILIES[5]?.steps ?? []).map(step => {
            const job = JOBS[step] ?? ['—', ''];
            return <tr key={step}>
                  <td style={{
                padding: '9px 14px 9px 0',
                borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)'
              }}>
                    <span style={{
                  display: 'inline-block',
                  width: 34,
                  height: 22,
                  borderRadius: 5,
                  background: shadeHex('blue', step),
                  border: '1px solid hsl(var(--mdt-border))'
                }} />
                  </td>
                  <td style={{
                ...mono,
                padding: '9px 14px 9px 0',
                borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                fontVariantNumeric: 'tabular-nums'
              }}>
                    {stepName(step)}
                  </td>
                  <td style={{
                padding: '9px 14px 9px 0',
                borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                fontWeight: 'var(--mdt-font-weight-semibold)'
              }}>
                    {job[0]}
                  </td>
                  <td style={{
                padding: '9px 14px 9px 0',
                borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                color: 'hsl(var(--mdt-muted-foreground))'
              }}>
                    {job[1]}
                  </td>
                </tr>;
          })}
          </tbody>
        </table>
      </div>
    </div>
}`,...(B=(z=h.parameters)==null?void 0:z.docs)==null?void 0:B.source},description:{story:`A number on its own is not a system. Every rung has a job, so picking a shade
is a decision about what you are drawing rather than a guess at brightness.`,...(R=(W=h.parameters)==null?void 0:W.docs)==null?void 0:R.description}}};var A,C,I,N,E;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <div style={page}>
      <Title lead="Tint at −10, dot at −60, text at the family's own text shade. Every ratio is measured live.">
        Text on a tint
      </Title>
      <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 14
    }}>
        {FAMILIES.filter(f => f.ink !== null).map(family => {
        const tint = shadeHex(family.key, 10);
        const ink = shadeHex(family.key, family.ink ?? 80);
        const dot = shadeHex(family.key, 60);
        const ratio = contrast(ink, tint);
        const passes = ratio >= 4.5;
        return <div key={family.key} style={{
          textAlign: 'center'
        }}>
              <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '4px 11px',
            borderRadius: 6,
            fontSize: 'var(--mdt-font-size-body-small)',
            fontWeight: 'var(--mdt-font-weight-medium)',
            background: tint,
            color: ink
          }}>
                <span style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: dot
            }} />
                {family.name}
              </span>
              <span style={{
            ...mono,
            display: 'block',
            marginTop: 4,
            fontSize: 'var(--mdt-font-size-caption)',
            fontWeight: 'var(--mdt-font-weight-semibold)',
            color: passes ? 'hsl(var(--mdt-green-80))' : 'hsl(var(--mdt-red-70))'
          }}>
                {ratio.toFixed(2)}:1
              </span>
              <span style={{
            ...mono,
            display: 'block',
            fontSize: 'var(--mdt-font-size-caption)',
            color: 'hsl(var(--mdt-muted-foreground))'
          }}>
                −{family.ink}
              </span>
            </div>;
      })}
      </div>
      <Note>
        Red reaches 4.5:1 at <b>−70</b>. Blue, green, orange and most of the category families need{' '}
        <b>−80</b>. Yellow and purple have to go all the way to <b>−90</b>. Publishing one text
        shade per family is the only honest answer; a single number across the palette would fail on
        the bright hues.
      </Note>
    </div>
}`,...(I=(C=p.parameters)==null?void 0:C.docs)==null?void 0:I.source},description:{story:`Each family publishes its own text shade: the lightest step that still reads
at 4.5:1 on that family's own tint. It is not the same number everywhere,
because a bright hue cannot carry text at a middle shade.

The ratios below are measured on the page as it renders, not typed in.`,...(E=(N=p.parameters)==null?void 0:N.docs)==null?void 0:E.description}}};var F,P,D,L,H;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => {
    const light = rootRules();
    const rows = DISAGREEMENTS.map(row => {
      const [family = '', step = ''] = row.token.split('-');
      const fromRules = hexIn(light, \`--mdt-\${row.token}\`);
      const library = fromRules === '' ? shadeHex(family, Number(step)) : fromRules;
      return {
        token: row.token,
        library,
        console: row.console,
        apart: contrast(library, row.console)
      };
    }).sort((a, b) => b.apart - a.apart);
    return <div style={page}>
        <Title lead="Twenty-four token names paint one colour in this library and another in the console. Nothing on either side moves until each one is ruled on.">
          Where the console and the library disagree
        </Title>
        <div style={{
        overflowX: 'auto'
      }}>
          <table style={{
          borderCollapse: 'collapse',
          width: '100%',
          minWidth: 620,
          fontSize: 'var(--mdt-font-size-body)'
        }}>
            <thead>
              <tr>
                {['Token', 'This library', 'The console', 'Apart'].map(h => <th key={h} style={{
                textAlign: 'left',
                fontSize: 'var(--mdt-font-size-caption)',
                fontWeight: 'var(--mdt-font-weight-semibold)',
                letterSpacing: 'var(--mdt-tracking-caps)',
                textTransform: 'uppercase',
                color: 'hsl(var(--mdt-muted-foreground))',
                padding: '0 14px 8px 0',
                borderBottom: '1px solid hsl(var(--mdt-border))'
              }}>
                    {h}
                  </th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map(row => <tr key={row.token}>
                  <td style={{
                ...mono,
                fontWeight: 'var(--mdt-font-weight-semibold)',
                padding: '9px 14px 9px 0',
                borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)'
              }}>
                    {row.token}
                  </td>
                  {([['library', row.library], ['console', row.console]] as const).map(([side, hex]) => <td key={side} style={{
                padding: '9px 14px 9px 0',
                borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)'
              }}>
                      <span style={{
                  display: 'inline-block',
                  width: 22,
                  height: 22,
                  borderRadius: 5,
                  marginRight: 8,
                  verticalAlign: 'middle',
                  background: hex,
                  border: '1px solid hsl(var(--mdt-border))'
                }} />
                      <span style={{
                  ...mono,
                  fontSize: 'var(--mdt-font-size-code)'
                }}>{hex}</span>
                    </td>)}
                  <td style={{
                ...mono,
                fontWeight: 'var(--mdt-font-weight-semibold)',
                fontVariantNumeric: 'tabular-nums',
                padding: '9px 14px 9px 0',
                borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                color: row.apart >= 1.4 ? 'hsl(var(--mdt-red-70))' : 'hsl(var(--mdt-orange-80))'
              }}>
                    {row.apart.toFixed(2)}×
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
        <p style={{
        marginTop: 12,
        fontSize: 'var(--mdt-font-size-body-small)',
        color: 'hsl(var(--mdt-muted-foreground))'
      }}>
          Plus {SLIGHT} more that differ only slightly — rounding and near-misses, but still two
          answers to the same name.
        </p>
        <Note>
          Each of these is one of three things: <b>the console is right</b> and this library should
          adopt its value; <b>the library is right</b> and the console should drop its override; or{' '}
          <b>both are right</b> and they are genuinely different colours that need different names.
          Purple is the loudest — the console&rsquo;s is more than twice as dark as this
          one&rsquo;s.
        </Note>
      </div>;
  }
}`,...(D=(P=c.parameters)==null?void 0:P.docs)==null?void 0:D.source},description:{story:`One name, two colours. The console re-points a set of these tokens in light
mode, so the same token paints differently depending on which side of the
fence you are standing on.

This is not a bug to fix quietly — it is a decision, and it belongs to Nirav.

The library column and the distance are read live from the light stylesheet, so
they cannot go stale; the console column is typed in, because the console's
stylesheet is not loaded here. Both columns are light values, whichever theme is on.`,...(H=(L=c.parameters)==null?void 0:L.docs)==null?void 0:H.description}}};const ue=["Palette","WhatEachShadeIsFor","TextOnATint","StillDisagreed"];export{l as Palette,c as StillDisagreed,p as TextOnATint,h as WhatEachShadeIsFor,ue as __namedExportsOrder,ge as default};
//# sourceMappingURL=Colors.stories-CmLJoLDY.js.map
