import{j as e}from"./iframe-71d0sGEM.js";import{C as a}from"./CodeWell-e7MddfQf.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DXAUsCas.js";import"./index-BARkj9Z8.js";import"./SecretDots-Bs86LxKM.js";import"./Label-Bznet7Wm.js";import"./Tooltip-BL2tOWes.js";import"./index-O_0WzCXl.js";import"./index-9wQ0GFiU.js";import"./index-Cvyw-wwg.js";import"./index-wvlzeMDA.js";import"./index-DlT4y02x.js";import"./index-iIW9Nvdf.js";import"./index-DRUox4px.js";import"./index-DeaR3VxV.js";import"./index-Bb1_JS66.js";import"./index-ygRNG_z5.js";import"./index-4jN2Myxj.js";import"./index-BguivhSQ.js";import"./index-Bv-MnlWC.js";import"./index-BlM3kaF3.js";const ne={title:"New Components/CodeWell",component:a,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:["A read-only monospace surface for commands, tokens, generated config and log output.","","**Both Org Mgmt and Agent Fleet asked for exactly this in their own audits.** Org","Mgmt has three separate wells and recommends extracting one CodeWell with copy and","mask options. Agent Fleet has a light CodeBlock and a hand-rolled DarkTerminalWell,","records three screens bypassing both, and recommends folding them into a single","component with a surface option. This is that component."].join(`
`)}}},args:{children:"npm install @mtdt/nextgen-design-system"}},s=({children:I})=>e.jsx("div",{className:"mdt-flex mdt-w-[32rem] mdt-max-w-full mdt-flex-col mdt-gap-space-600",children:I}),l={},t={parameters:{controls:{disable:!0}},render:()=>e.jsxs(s,{children:[e.jsx(a,{label:"Light — a value in a panel",children:"https://motadata.example.com/scim/v2"}),e.jsx(a,{surface:"dark",label:"Dark — terminal output",children:`$ motadata agent install --token=***
Downloading agent 4.2.1...
Installed. Agent is now reporting.`})]})},c={parameters:{controls:{disable:!0}},render:()=>e.jsxs(s,{children:[e.jsx(a,{copyable:!0,label:"Install command",children:"npm install @mtdt/nextgen-design-system"}),e.jsx(a,{copyable:!0,surface:"dark",label:"Agent bootstrap",children:"curl -sSL https://motadata.example.com/install.sh | sh"})]})},r={parameters:{controls:{disable:!0}},render:()=>e.jsxs(s,{children:[e.jsx(a,{maskable:!0,copyable:!0,label:"SCIM bearer token",children:"scim_live_8f2a91c4e7b6d503a1"}),e.jsx(a,{maskable:!0,copyable:!0,surface:"dark",label:"Agent token",children:"agt_prod_5c1e77b2fa9d40e8"})]})},N="jdbc:postgresql://prod-db-01.internal.example.com:5432/motadata?ssl=true&sslmode=verify-full&ApplicationName=motadata-agent",o={name:"Long content",parameters:{controls:{disable:!0}},render:()=>e.jsxs(s,{children:[e.jsx(a,{truncate:!0,copyable:!0,label:"Connection string",children:N}),e.jsx(a,{truncate:!0,copyable:!0,surface:"dark",label:"Signed download URL",children:"https://artifacts.motadata.com/agent/5.7.2/motadata-agent-linux-amd64.tar.gz?X-Amz-Expires=3600&X-Amz-Signature=8f3a9c1e77b04d2a"}),e.jsx(a,{truncate:!0,copyable:!0,label:"Short enough to fit — no tooltip",children:"systemctl restart motadata-agent"})]})},n={name:"Truncate + mask",parameters:{controls:{disable:!0}},render:()=>e.jsx(s,{children:e.jsx(a,{truncate:!0,maskable:!0,copyable:!0,label:"Agent bootstrap token",value:"mdt_live_9f2c41ab7de84c05b6139a72e0cf88d143aa50e7c19b6f2d8e4a7031bc95df6a",children:"mdt_live_9f2c41ab7de84c05b6139a72e0cf88d143aa50e7c19b6f2d8e4a7031bc95df6a"})})};var d,i,m;l.parameters={...l.parameters,docs:{...(d=l.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(m=(i=l.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var p,u,b,g,h;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <CodeWell label="Light — a value in a panel">https://motadata.example.com/scim/v2</CodeWell>
      <CodeWell surface="dark" label="Dark — terminal output">
        {\`$ motadata agent install --token=***
Downloading agent 4.2.1...
Installed. Agent is now reporting.\`}
      </CodeWell>
    </Stack>
}`,...(b=(u=t.parameters)==null?void 0:u.docs)==null?void 0:b.source},description:{story:"Light for values in a panel; dark for terminal output.",...(h=(g=t.parameters)==null?void 0:g.docs)==null?void 0:h.description}}};var f,k,y;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <CodeWell copyable label="Install command">
        npm install @mtdt/nextgen-design-system
      </CodeWell>
      <CodeWell copyable surface="dark" label="Agent bootstrap">
        curl -sSL https://motadata.example.com/install.sh | sh
      </CodeWell>
    </Stack>
}`,...(y=(k=c.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};var x,C,S,v,W;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <CodeWell maskable copyable label="SCIM bearer token">
        scim_live_8f2a91c4e7b6d503a1
      </CodeWell>
      <CodeWell maskable copyable surface="dark" label="Agent token">
        agt_prod_5c1e77b2fa9d40e8
      </CodeWell>
    </Stack>
}`,...(S=(C=r.parameters)==null?void 0:C.docs)==null?void 0:S.source},description:{story:"For tokens and secrets. Copy still copies the real value while masked.",...(W=(v=r.parameters)==null?void 0:v.docs)==null?void 0:W.description}}};var w,j,_,A,L;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Long content',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <CodeWell truncate copyable label="Connection string">
        {LONG_VALUE}
      </CodeWell>
      <CodeWell truncate copyable surface="dark" label="Signed download URL">
        https://artifacts.motadata.com/agent/5.7.2/motadata-agent-linux-amd64.tar.gz?X-Amz-Expires=3600&X-Amz-Signature=8f3a9c1e77b04d2a
      </CodeWell>
      <CodeWell truncate copyable label="Short enough to fit — no tooltip">
        systemctl restart motadata-agent
      </CodeWell>
    </Stack>
}`,...(_=(j=o.parameters)==null?void 0:j.docs)==null?void 0:_.source},description:{story:`\`truncate\` holds the well to one line and cuts the value with an ellipsis.

**Hover it, or tab to it** — the whole value arrives in a tooltip. Copy still
takes all of it, so nothing is lost by cutting it on screen.

The tooltip is not blanket behaviour: a value that already fits gets none,
because a tooltip repeating what you can already read is just noise. The
third well below proves it.`,...(L=(A=o.parameters)==null?void 0:A.docs)==null?void 0:L.description}}};var T,D,M,z,E;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Truncate + mask',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      <CodeWell truncate maskable copyable label="Agent bootstrap token" value="mdt_live_9f2c41ab7de84c05b6139a72e0cf88d143aa50e7c19b6f2d8e4a7031bc95df6a">
        mdt_live_9f2c41ab7de84c05b6139a72e0cf88d143aa50e7c19b6f2d8e4a7031bc95df6a
      </CodeWell>
    </Stack>
}`,...(M=(D=n.parameters)==null?void 0:D.docs)==null?void 0:M.source},description:{story:`Masking and truncating together. The tooltip stays shut while the value is
hidden — revealing a secret on hover would defeat the point of masking it.

The well is the same height masked and revealed, so nothing jumps.`,...(E=(z=n.parameters)==null?void 0:z.docs)==null?void 0:E.description}}};const se=["Default","Surfaces","Copyable","Maskable","LongContent","TruncatedSecret"];export{c as Copyable,l as Default,o as LongContent,r as Maskable,t as Surfaces,n as TruncatedSecret,se as __namedExportsOrder,ne as default};
//# sourceMappingURL=CodeWell.stories-Bf4nYKf8.js.map
