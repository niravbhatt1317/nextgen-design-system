import{j as e}from"./iframe-BuYgDKWa.js";import"./index-C6xV686X.js";import{A as s}from"./AiMark-BVa0qFan.js";import{C as b}from"./Callout-CyB3avx1.js";import{B as z}from"./ButtonOld-CkHPGA8e.js";import{B as N}from"./Badge-BdwE3hIv.js";import{I as l}from"./Icon-CswCF12a.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./index-DXAUsCas.js";import"./feedback-tones-Bp5xfkjC.js";import"./index-Cnp98ti9.js";const G={title:"Deprecated/AiMark",component:s,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:'The gradient mark that means "this is AI".\n\n**A mark, not an icon.** Every `<Icon>` in this library is one stroke in\n`currentColor`, which is what lets the system size, tint and audit all 1209\nof them the same way. This is three colours sweeping across itself and\nanswers to none of that — tinting it would destroy the thing that makes it\nrecognisable. Lucide is the only *icon* source; a brand mark is the same\nexception the seventeen kept logos are.\n\nThe gradient is a token — `--mdt-ai-gradient-from`, `-via`, `-to` and\n`-via-position`. Both marks the design owner supplied carried the same ramp,\nwhich is what made it a pattern worth saving rather than two one-off fills.'}}}},n={},a=({label:t,children:w})=>e.jsxs("div",{className:"mdt-flex mdt-w-28 mdt-flex-col mdt-items-center mdt-gap-space-200",children:[e.jsx("div",{className:"mdt-flex mdt-h-10 mdt-items-center",children:w}),e.jsx("span",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:t})]}),i={render:()=>e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-800",children:[e.jsxs("div",{className:"mdt-flex mdt-gap-space-400",children:[e.jsx(a,{label:"spark · solid",children:e.jsx(s,{size:"xl"})}),e.jsx(a,{label:"spark · line",children:e.jsx(s,{size:"xl",appearance:"line"})}),e.jsx(a,{label:"trio · solid",children:e.jsx(s,{size:"xl",variant:"trio"})}),e.jsx(a,{label:"trio · line",children:e.jsx(s,{size:"xl",variant:"trio",appearance:"line"})})]}),e.jsx("div",{className:"mdt-flex mdt-items-end mdt-gap-space-400",children:["xs","sm","md","lg","xl"].map(t=>e.jsx(a,{label:t,children:e.jsx(s,{size:t})},t))})]})},r={render:()=>e.jsxs("div",{className:"mdt-flex mdt-w-[30rem] mdt-flex-col mdt-gap-space-600",children:[e.jsx(b,{tone:"ai",title:"Summarised by AI",icon:e.jsx(s,{size:"sm"}),children:"Three of the twelve tickets in this view mention the same failing job."}),e.jsxs("div",{className:"mdt-flex mdt-flex-wrap mdt-items-center mdt-gap-space-300",children:[e.jsx(z,{variant:"ai",leftIcon:e.jsx(s,{size:"sm"}),children:"Ask AI"}),e.jsxs(N,{tone:"neutral",shape:"pill",children:[e.jsx(s,{size:"xs",className:"mdt-mr-space-100"}),"Generated"]})]}),e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-200 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-300",children:[e.jsx("p",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:"In a row of Lucide icons — the line mark matches the weight"}),e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-400",children:[e.jsx(l,{name:"search",size:"sm"}),e.jsx(l,{name:"filter",size:"sm"}),e.jsx(s,{size:"sm",appearance:"line"}),e.jsx(l,{name:"settings",size:"sm"})]})]})]})};var d,m,o;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(o=(m=n.parameters)==null?void 0:m.docs)==null?void 0:o.source}}};var c,p,h,x,f;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-flex-col mdt-gap-space-800">
      <div className="mdt-flex mdt-gap-space-400">
        <Cell label="spark · solid">
          <AiMark size="xl" />
        </Cell>
        <Cell label="spark · line">
          <AiMark size="xl" appearance="line" />
        </Cell>
        <Cell label="trio · solid">
          <AiMark size="xl" variant="trio" />
        </Cell>
        <Cell label="trio · line">
          <AiMark size="xl" variant="trio" appearance="line" />
        </Cell>
      </div>

      <div className="mdt-flex mdt-items-end mdt-gap-space-400">
        {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => <Cell key={size} label={size}>
            <AiMark size={size} />
          </Cell>)}
      </div>
    </div>
}`,...(h=(p=i.parameters)==null?void 0:p.docs)==null?void 0:h.source},description:{story:`Two marks, each filled or drawn as a line.

\`spark\` is the general one. \`trio\` is three stars at a third of the strength
— a texture rather than a glyph.

The line versions stroke the same outline at **1px on the 16px box**, not
Lucide's 2. Lucide draws on a 24px box, so 2 there is 1.33 here, and these
stars have concave curves that close up before a Lucide icon's would — at
1.33 the small star in \`spark\` filled in.`,...(f=(x=i.parameters)==null?void 0:x.docs)==null?void 0:f.description}}};var u,g,v,k,j;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-w-[30rem] mdt-flex-col mdt-gap-space-600">
      <Callout tone="ai" title="Summarised by AI" icon={<AiMark size="sm" />}>
        Three of the twelve tickets in this view mention the same failing job.
      </Callout>

      <div className="mdt-flex mdt-flex-wrap mdt-items-center mdt-gap-space-300">
        <Button variant="ai" leftIcon={<AiMark size="sm" />}>
          Ask AI
        </Button>
        <Badge tone="neutral" shape="pill">
          <AiMark size="xs" className="mdt-mr-space-100" />
          Generated
        </Badge>
      </div>

      <div className="mdt-flex mdt-flex-col mdt-gap-space-200 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-300">
        <p className="mdt-text-size-body-small mdt-text-muted-foreground">
          In a row of Lucide icons — the line mark matches the weight
        </p>
        <div className="mdt-flex mdt-items-center mdt-gap-space-400">
          <Icon name="search" size="sm" />
          <Icon name="filter" size="sm" />
          <AiMark size="sm" appearance="line" />
          <Icon name="settings" size="sm" />
        </div>
      </div>
    </div>
}`,...(v=(g=r.parameters)==null?void 0:g.docs)==null?void 0:v.source},description:{story:"Where it goes.\n\nBeside a Lucide icon, `line` is the one that matches — a solid mark in a row\nof outlines reads as a different weight of thing. On its own, or as the tone\nglyph of an `ai` callout, `solid` carries better at 16px.",...(j=(k=r.parameters)==null?void 0:k.docs)==null?void 0:j.description}}};const U=["Default","Marks","InUse"];export{n as Default,r as InUse,i as Marks,U as __namedExportsOrder,G as default};
//# sourceMappingURL=AiMark.stories-CORav3LJ.js.map
