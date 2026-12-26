import{r as ce,j as e}from"./iframe-P6j0UOG8.js";import{T as o}from"./TagPill-BZvx5zYt.js";import{c as me}from"./index-BARkj9Z8.js";import"./index-C6xV686X.js";import{I as d}from"./Icon-BgiU23hJ.js";import{A as i}from"./Avatar-7wio0bna.js";import{B as j}from"./Badge-CqEUJGvv.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DXAUsCas.js";import"./Button-LdufGnpS.js";import"./icon-at-drawn-size-ByUTGwtI.js";function r(){var a="/home/runner/work/nextgen-design-system/nextgen-design-system/src/components/TagPill/AddPill.tsx",f="50b99c9caf5ad24c6ac3c4de7e3bbafd6f7e0c3a",A=globalThis,R="__coverage__",de={path:"/home/runner/work/nextgen-design-system/nextgen-design-system/src/components/TagPill/AddPill.tsx",statementMap:{0:{start:{line:5,column:25},end:{line:14,column:1}},1:{start:{line:15,column:18},end:{line:15,column:20}},2:{start:{line:16,column:16},end:{line:31,column:1}},3:{start:{line:17,column:69},end:{line:30,column:3}},4:{start:{line:32,column:0},end:{line:32,column:32}},5:{start:{line:34,column:0},end:{line:40,column:50}},6:{start:{line:36,column:4},end:{line:36,column:36}},7:{start:{line:38,column:4},end:{line:38,column:483}}},fnMap:{0:{name:"(anonymous_0)",decl:{start:{line:17,column:2},end:{line:17,column:3}},loc:{start:{line:17,column:69},end:{line:30,column:3}},line:17}},branchMap:{0:{loc:{start:{line:17,column:5},end:{line:17,column:21}},type:"default-arg",locations:[{start:{line:17,column:16},end:{line:17,column:21}}],line:17}},s:{0:0,1:0,2:0,3:0,4:0,5:0,6:0,7:0},f:{0:0},b:{0:[0]},inputSourceMap:{version:3,file:null,sources:["/home/runner/work/nextgen-design-system/nextgen-design-system/src/components/TagPill/AddPill.tsx"],names:[],mappings:"AA4DI;AA5DJ;AACA;AACA;AAiCA;AAAyB;AACvB;AACA;AACA;AACA;AACA;AAAA;AAAA;AAIF;AAGA;AAWA;AAAgB;AAEZ;AAAC;AAAA;AACC;AACK;AACoC;AAC7B;AACR;AAEJ;AAA+C;AAC9C;AAAA;AAAA;AAGP;AAEA;AAEA;;;;;;;"},_coverageSchema:"1a1c01bbd47fc00a2c39e90264f33305004495a9",hash:"50b99c9caf5ad24c6ac3c4de7e3bbafd6f7e0c3a"},P=A[R]||(A[R]={});(!P[a]||P[a].hash!==f)&&(P[a]=de);var y=P[a];return r=function(){return y},y}r();const he=(r().s[0]++,["mdt-inline-flex mdt-h-5 mdt-shrink-0 mdt-items-center mdt-gap-space-100 mdt-rounded-full mdt-px-space-200","mdt-border mdt-border-dashed mdt-border-neutral-40 mdt-bg-transparent","mdt-cursor-pointer mdt-whitespace-nowrap mdt-text-size-body-small mdt-font-medium mdt-text-neutral-90","mdt-transition-colors hover:mdt-bg-neutral-10 hover:mdt-text-neutral-110","focus-visible:mdt-outline-none focus-visible:mdt-ring-2 focus-visible:mdt-ring-ring","disabled:mdt-pointer-events-none disabled:mdt-opacity-50"]),ue=(r().s[1]++,10),s=(r().s[2]++,ce.forwardRef(({children:a=(r().b[0][0]++,"Add"),className:f,...A},R)=>(r().f[0]++,r().s[3]++,e.jsxs("button",{ref:R,type:"button",className:me(he,f),"data-testid":"add-pill",...A,children:[e.jsx(d,{name:"plus",size:ue,"aria-hidden":!0}),a]}))));r().s[4]++;s.displayName="AddPill";r().s[5]++;try{r().s[6]++,s.displayName="AddPill",r().s[7]++,s.__docgenInfo={description:"AddPill - the dashed pill that adds a tag to a row of them.",displayName:"AddPill",props:{children:{defaultValue:{value:"Add"},description:"The label after the plus.",name:"children",required:!1,type:{name:"ReactNode"}},className:{defaultValue:null,description:"Extra classes. Must use the `mdt-` prefix.",name:"className",required:!1,type:{name:"string"}}}}}catch{}const{fn:l}=__STORYBOOK_MODULE_TEST__,we={title:"New Components/TagPill",component:o,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:["A label a person put there and can take away.","","`Badge` is the other half of that pair — a label the *system* applies, which","nobody removes. If nothing about it can be deleted, it is a Badge.","","| Prop | What it does |","| --- | --- |","| `shape` | pill · square |","| `emphasis` | fill (default) · outline — a light inset stroke, no fill, on request |","| `icon` | a 12px mark before the label |","| `avatar` | a 20px person or thing before the label |","| `onRemove` | adds the cross |","| `readOnly` | never yours to remove |","| `disabled` | yours, but not right now |","| `truncate` | cut a long label off |","","**Neutral only, by ruling.** Colour on a chip means the system set it, which makes it","a Badge. A tag is the person's, so it keeps the neutral Badge tint and the eye reads","the two as one family.","","**One size, 28px.** The console's height, corner and left inset; the library's gap, hover","and cross. The × sits in a 16px well with an invisible 24 × 24 pointer target around it.","","**The cross is always visible.** It never appears on hover: there is no hover on","a phone, and a chip that grows to reveal a control shoves its neighbours","sideways while you are aiming at them."].join(`
`)}},controls:{exclude:["class"]}},args:{onRemove:l()}},t=({children:a})=>e.jsx("div",{className:"mdt-flex mdt-flex-wrap mdt-items-center mdt-gap-space-200",children:a}),x=({children:a})=>e.jsx("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-600",children:a}),n=({children:a})=>e.jsx("p",{className:"mdt-mb-space-200 mdt-text-size-body-small mdt-font-medium mdt-text-muted-foreground",children:a}),b={args:{children:"Production"}},c={parameters:{controls:{disable:!0},layout:"padded"},render:a=>e.jsxs(x,{children:[e.jsxs("div",{children:[e.jsx(n,{children:"Removable — hover the chip, then hover the cross"}),e.jsxs(t,{children:[e.jsx(o,{onRemove:a.onRemove,children:"Infrastructure"}),e.jsx(o,{shape:"square",onRemove:a.onRemove,children:"Infrastructure"})]})]}),e.jsxs("div",{children:[e.jsx(n,{children:"Read-only — never yours to remove. No cross, no hover, skipped by Tab"}),e.jsxs(t,{children:[e.jsx(o,{readOnly:!0,children:"Owned by IAM"}),e.jsx(o,{shape:"square",readOnly:!0,children:"Owned by IAM"})]})]}),e.jsxs("div",{children:[e.jsx(n,{children:"Disabled — yours, but not at this moment. Still visible, still readable"}),e.jsxs(t,{children:[e.jsx(o,{disabled:!0,onRemove:a.onRemove,children:"Infrastructure"}),e.jsx(o,{shape:"square",disabled:!0,onRemove:a.onRemove,children:"Infrastructure"})]})]}),e.jsxs("div",{children:[e.jsx(n,{children:"A plain label — nothing to remove, but not read-only either"}),e.jsxs(t,{children:[e.jsx(o,{children:"Production"}),e.jsx(o,{shape:"square",children:"Production"})]})]})]})},m={parameters:{controls:{disable:!0},layout:"padded"},render:a=>e.jsxs(x,{children:[e.jsxs("div",{children:[e.jsx(n,{children:"Fill — the default, the same neutral as a Badge"}),e.jsxs(t,{children:[e.jsx(o,{onRemove:a.onRemove,children:"Production"}),e.jsx(o,{shape:"square",onRemove:a.onRemove,children:"Production"}),e.jsx(o,{readOnly:!0,children:"Owned by IAM"})]})]}),e.jsxs("div",{children:[e.jsx(n,{children:"Outline — on request, never by default"}),e.jsxs(t,{children:[e.jsx(o,{emphasis:"outline",onRemove:a.onRemove,children:"Production"}),e.jsx(o,{emphasis:"outline",shape:"square",onRemove:a.onRemove,children:"Production"}),e.jsx(o,{emphasis:"outline",readOnly:!0,children:"Owned by IAM"})]})]})]})},h={parameters:{controls:{disable:!0},layout:"padded"},render:a=>e.jsxs(x,{children:[e.jsxs("div",{children:[e.jsx(n,{children:"Pill"}),e.jsxs(t,{children:[e.jsx(o,{onRemove:a.onRemove,children:"Production"}),e.jsx(o,{icon:e.jsx(d,{name:"tag"}),onRemove:a.onRemove,children:"Platform"}),e.jsx(o,{avatar:e.jsx(i,{name:"Nirav Bhatt",size:"xs"}),onRemove:a.onRemove,children:"Nirav Bhatt"})]})]}),e.jsxs("div",{children:[e.jsx(n,{children:"Square — the avatar takes the matching corner"}),e.jsxs(t,{children:[e.jsx(o,{shape:"square",onRemove:a.onRemove,children:"Production"}),e.jsx(o,{shape:"square",icon:e.jsx(d,{name:"tag"}),onRemove:a.onRemove,children:"Platform"}),e.jsx(o,{shape:"square",avatar:e.jsx(i,{name:"Nirav Bhatt",size:"xs",shape:"rounded"}),onRemove:a.onRemove,children:"Nirav Bhatt"})]})]})]})},u={parameters:{controls:{disable:!0},layout:"padded"},render:a=>e.jsxs(x,{children:[e.jsxs("div",{children:[e.jsx(n,{children:"Nothing · icon at 12px · avatar at 20px"}),e.jsxs(t,{children:[e.jsx(o,{onRemove:a.onRemove,children:"Production"}),e.jsx(o,{icon:e.jsx(d,{name:"tag"}),onRemove:a.onRemove,children:"Platform"}),e.jsx(o,{avatar:e.jsx(i,{name:"Nirav Bhatt",size:"xs"}),onRemove:a.onRemove,children:"Nirav Bhatt"})]})]}),e.jsxs("div",{children:[e.jsx(n,{children:"A row of people, an icon and a plain word — the left edges line up"}),e.jsxs(t,{children:[e.jsx(o,{avatar:e.jsx(i,{name:"Nirav Bhatt",size:"xs"}),onRemove:a.onRemove,children:"Nirav Bhatt"}),e.jsx(o,{avatar:e.jsx(i,{name:"Om Vekariya",size:"xs"}),onRemove:a.onRemove,children:"Om Vekariya"}),e.jsx(o,{avatar:e.jsx(i,{name:"Kaivalya Pandit",size:"xs"}),onRemove:a.onRemove,children:"Kaivalya Pandit"}),e.jsx(o,{icon:e.jsx(d,{name:"tag"}),onRemove:a.onRemove,children:"Platform"}),e.jsx(o,{onRemove:a.onRemove,children:"Production"})]})]})]})},p={parameters:{controls:{disable:!0},layout:"padded"},render:a=>e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-items-start mdt-gap-space-300",children:[e.jsx(o,{truncate:!0,onRemove:a.onRemove,children:"Infrastructure and platform"}),e.jsx(o,{onRemove:a.onRemove,children:"Infrastructure and platform"}),e.jsx("p",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:"Cut off above, loose below."})]})},v={parameters:{controls:{disable:!0},layout:"padded"},render:a=>e.jsxs("div",{className:"mdt-flex mdt-w-full mdt-max-w-xl mdt-flex-col mdt-gap-space-300",children:[e.jsx("p",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:"Applied to payments-gateway"}),e.jsxs(t,{children:[e.jsx(o,{icon:e.jsx(d,{name:"tag"}),onRemove:a.onRemove,children:"Infrastructure"}),e.jsx(o,{onRemove:a.onRemove,children:"Production"}),e.jsx(o,{avatar:e.jsx(i,{name:"Nirav Bhatt",size:"xs"}),onRemove:a.onRemove,children:"Nirav Bhatt"}),e.jsx(o,{truncate:!0,onRemove:a.onRemove,children:"Needs security review"}),e.jsx(o,{readOnly:!0,children:"Owned by IAM"})]}),e.jsx("p",{className:"mdt-text-size-body-small mdt-text-muted-foreground",children:"The last one is read-only — applied by a policy, not by a person, so there is nothing to remove."})]})},g={name:"AddPill",parameters:{controls:{disable:!0},layout:"padded"},render:a=>e.jsxs(x,{children:[e.jsxs("div",{children:[e.jsx(n,{children:"On its own · with a title · disabled"}),e.jsxs(t,{children:[e.jsx(s,{onClick:l()}),e.jsx(s,{onClick:l(),title:"Create or add a tag",children:"Add tag"}),e.jsx(s,{disabled:!0,children:"Add tag"})]})]}),e.jsxs("div",{children:[e.jsx(n,{children:"Ending a row of tags (an organization)"}),e.jsxs(t,{children:[e.jsx(o,{onRemove:a.onRemove,children:"Production"}),e.jsx(o,{onRemove:a.onRemove,children:"EMEA"}),e.jsx(s,{onClick:l(),title:"Create or add a tag",children:"Add tag"})]})]}),e.jsxs("div",{children:[e.jsx(n,{children:"The catalogue (Fleet): each one assigns its tag"}),e.jsxs(t,{children:[e.jsx(s,{onClick:l(),children:"Production"}),e.jsx(s,{onClick:l(),children:"Payments"}),e.jsx(s,{onClick:l(),children:"region: eu-west"})]})]}),e.jsxs("div",{children:[e.jsx(n,{children:"Level with a small Badge, the box it shares"}),e.jsxs(t,{children:[e.jsx(j,{size:"sm",shape:"square",children:"Manual"}),e.jsx(j,{size:"sm",shape:"square",tone:"info",children:"Platform"}),e.jsx(s,{onClick:l(),children:"Add tag"})]})]})]})};var w,T,N;b.parameters={...b.parameters,docs:{...(w=b.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    children: 'Production'
  }
}`,...(N=(T=b.parameters)==null?void 0:T.docs)==null?void 0:N.source}}};var C,L,I,B,O;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: args => <Group>
      <div>
        <Label>Removable — hover the chip, then hover the cross</Label>
        <Row>
          <TagPill onRemove={args.onRemove}>Infrastructure</TagPill>
          <TagPill shape="square" onRemove={args.onRemove}>
            Infrastructure
          </TagPill>
        </Row>
      </div>
      <div>
        <Label>Read-only — never yours to remove. No cross, no hover, skipped by Tab</Label>
        <Row>
          <TagPill readOnly>Owned by IAM</TagPill>
          <TagPill shape="square" readOnly>
            Owned by IAM
          </TagPill>
        </Row>
      </div>
      <div>
        <Label>Disabled — yours, but not at this moment. Still visible, still readable</Label>
        <Row>
          <TagPill disabled onRemove={args.onRemove}>
            Infrastructure
          </TagPill>
          <TagPill shape="square" disabled onRemove={args.onRemove}>
            Infrastructure
          </TagPill>
        </Row>
      </div>
      <div>
        <Label>A plain label — nothing to remove, but not read-only either</Label>
        <Row>
          <TagPill>Production</TagPill>
          <TagPill shape="square">Production</TagPill>
        </Row>
      </div>
    </Group>
}`,...(I=(L=c.parameters)==null?void 0:L.docs)==null?void 0:I.source},description:{story:`The states carry the whole design here. Hover belongs to the chip; the remove
control has its own hover on top of it, so it is clear which of the two you
are about to hit. Hover them rather than reading them.`,...(O=(B=c.parameters)==null?void 0:B.docs)==null?void 0:O.description}}};var k,q,z,S,_;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: args => <Group>
      <div>
        <Label>Fill — the default, the same neutral as a Badge</Label>
        <Row>
          <TagPill onRemove={args.onRemove}>Production</TagPill>
          <TagPill shape="square" onRemove={args.onRemove}>
            Production
          </TagPill>
          <TagPill readOnly>Owned by IAM</TagPill>
        </Row>
      </div>
      <div>
        <Label>Outline — on request, never by default</Label>
        <Row>
          <TagPill emphasis="outline" onRemove={args.onRemove}>
            Production
          </TagPill>
          <TagPill emphasis="outline" shape="square" onRemove={args.onRemove}>
            Production
          </TagPill>
          <TagPill emphasis="outline" readOnly>
            Owned by IAM
          </TagPill>
        </Row>
      </div>
    </Group>
}`,...(z=(q=m.parameters)==null?void 0:q.docs)==null?void 0:z.source},description:{story:"Fill is the default. Outline clears the fill and draws a light inset stroke; nothing moves.",...(_=(S=m.parameters)==null?void 0:S.docs)==null?void 0:_.description}}};var M,E,G,D,F;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: args => <Group>
      <div>
        <Label>Pill</Label>
        <Row>
          <TagPill onRemove={args.onRemove}>Production</TagPill>
          <TagPill icon={<Icon name="tag" />} onRemove={args.onRemove}>
            Platform
          </TagPill>
          <TagPill avatar={<Avatar name="Nirav Bhatt" size="xs" />} onRemove={args.onRemove}>
            Nirav Bhatt
          </TagPill>
        </Row>
      </div>
      <div>
        <Label>Square — the avatar takes the matching corner</Label>
        <Row>
          <TagPill shape="square" onRemove={args.onRemove}>
            Production
          </TagPill>
          <TagPill shape="square" icon={<Icon name="tag" />} onRemove={args.onRemove}>
            Platform
          </TagPill>
          <TagPill shape="square" avatar={<Avatar name="Nirav Bhatt" size="xs" shape="rounded" />} onRemove={args.onRemove}>
            Nirav Bhatt
          </TagPill>
        </Row>
      </div>
    </Group>
}`,...(G=(E=h.parameters)==null?void 0:E.docs)==null?void 0:G.source},description:{story:`A pill reads as an object sitting on the page. A square sits into a column of
data more quietly.`,...(F=(D=h.parameters)==null?void 0:D.docs)==null?void 0:F.description}}};var K,V,W,H,J;u.parameters={...u.parameters,docs:{...(K=u.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: args => <Group>
      <div>
        <Label>Nothing · icon at 12px · avatar at 20px</Label>
        <Row>
          <TagPill onRemove={args.onRemove}>Production</TagPill>
          <TagPill icon={<Icon name="tag" />} onRemove={args.onRemove}>
            Platform
          </TagPill>
          <TagPill avatar={<Avatar name="Nirav Bhatt" size="xs" />} onRemove={args.onRemove}>
            Nirav Bhatt
          </TagPill>
        </Row>
      </div>
      <div>
        <Label>A row of people, an icon and a plain word — the left edges line up</Label>
        <Row>
          <TagPill avatar={<Avatar name="Nirav Bhatt" size="xs" />} onRemove={args.onRemove}>
            Nirav Bhatt
          </TagPill>
          <TagPill avatar={<Avatar name="Om Vekariya" size="xs" />} onRemove={args.onRemove}>
            Om Vekariya
          </TagPill>
          <TagPill avatar={<Avatar name="Kaivalya Pandit" size="xs" />} onRemove={args.onRemove}>
            Kaivalya Pandit
          </TagPill>
          <TagPill icon={<Icon name="tag" />} onRemove={args.onRemove}>
            Platform
          </TagPill>
          <TagPill onRemove={args.onRemove}>Production</TagPill>
        </Row>
      </div>
    </Group>
}`,...(W=(V=u.parameters)==null?void 0:V.docs)==null?void 0:W.source},description:{story:`Two different things share the leading slot, and they need different
treatment. An icon is a line drawing that carries its own air, so it sits
small and 10px in. An avatar is a filled circle with none at all, so it runs
nearly the chip's full height and sits 2px in.

Measured from the ink rather than the boxes, a tag with an icon comes out at
12px of air on each side.`,...(J=(H=u.parameters)==null?void 0:H.docs)==null?void 0:J.description}}};var U,Z,Y,Q,X;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: args => <div className="mdt-flex mdt-flex-col mdt-items-start mdt-gap-space-300">
      <TagPill truncate onRemove={args.onRemove}>
        Infrastructure and platform
      </TagPill>
      <TagPill onRemove={args.onRemove}>Infrastructure and platform</TagPill>
      <p className="mdt-text-size-body-small mdt-text-muted-foreground">
        Cut off above, loose below.
      </p>
    </div>
}`,...(Y=(Z=p.parameters)==null?void 0:Z.docs)==null?void 0:Y.source},description:{story:"A tag's text is written by a person, so its length is not yours to control.\nWith `truncate` it cuts off rather than stretching whatever holds it.",...(X=(Q=p.parameters)==null?void 0:Q.docs)==null?void 0:X.description}}};var $,ee,ae,oe,te;v.parameters={...v.parameters,docs:{...($=v.parameters)==null?void 0:$.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: args => <div className="mdt-flex mdt-w-full mdt-max-w-xl mdt-flex-col mdt-gap-space-300">
      <p className="mdt-text-size-body-small mdt-text-muted-foreground">
        Applied to payments-gateway
      </p>
      <Row>
        <TagPill icon={<Icon name="tag" />} onRemove={args.onRemove}>
          Infrastructure
        </TagPill>
        <TagPill onRemove={args.onRemove}>Production</TagPill>
        <TagPill avatar={<Avatar name="Nirav Bhatt" size="xs" />} onRemove={args.onRemove}>
          Nirav Bhatt
        </TagPill>
        <TagPill truncate onRemove={args.onRemove}>
          Needs security review
        </TagPill>
        <TagPill readOnly>Owned by IAM</TagPill>
      </Row>
      <p className="mdt-text-size-body-small mdt-text-muted-foreground">
        The last one is read-only — applied by a policy, not by a person, so there is nothing to
        remove.
      </p>
    </div>
}`,...(ae=(ee=v.parameters)==null?void 0:ee.docs)==null?void 0:ae.source},description:{story:`Tags almost never appear alone. This is the honest check — spacing that looks
fine on one chip can still be wrong beside its neighbours.`,...(te=(oe=v.parameters)==null?void 0:oe.docs)==null?void 0:te.description}}};var ne,re,se,le,ie;g.parameters={...g.parameters,docs:{...(ne=g.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'AddPill',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: args => <Group>
      <div>
        <Label>On its own · with a title · disabled</Label>
        <Row>
          <AddPill onClick={fn()} />
          <AddPill onClick={fn()} title="Create or add a tag">
            Add tag
          </AddPill>
          <AddPill disabled>Add tag</AddPill>
        </Row>
      </div>
      <div>
        <Label>Ending a row of tags (an organization)</Label>
        <Row>
          <TagPill onRemove={args.onRemove}>Production</TagPill>
          <TagPill onRemove={args.onRemove}>EMEA</TagPill>
          <AddPill onClick={fn()} title="Create or add a tag">
            Add tag
          </AddPill>
        </Row>
      </div>
      <div>
        <Label>The catalogue (Fleet): each one assigns its tag</Label>
        <Row>
          <AddPill onClick={fn()}>Production</AddPill>
          <AddPill onClick={fn()}>Payments</AddPill>
          <AddPill onClick={fn()}>region: eu-west</AddPill>
        </Row>
      </div>
      <div>
        <Label>Level with a small Badge, the box it shares</Label>
        <Row>
          <Badge size="sm" shape="square">
            Manual
          </Badge>
          <Badge size="sm" shape="square" tone="info">
            Platform
          </Badge>
          <AddPill onClick={fn()}>Add tag</AddPill>
        </Row>
      </div>
    </Group>
}`,...(se=(re=g.parameters)==null?void 0:re.docs)==null?void 0:se.source},description:{story:'`AddPill` - the dashed "+ Add" pill that ends a row of tags. Ported from the console\'s `AddChip`\n(compat/om/atoms.jsx, Pranjal, 2026-10-13): a neutral dashed capsule, 20 tall, a 10px plus, a soft\nneutral fill under the pointer. On an organization it opens the tag field ("Add tag"); in the Fleet\ntag drawer every catalogue tag not yet assigned is one, and pressing it assigns that tag.',...(ie=(le=g.parameters)==null?void 0:le.docs)==null?void 0:ie.description}}};const Te=["Default","States","Emphasis","Shapes","LeadingSlot","LongLabels","InPlace","AddPillStory"];export{g as AddPillStory,b as Default,m as Emphasis,v as InPlace,u as LeadingSlot,p as LongLabels,h as Shapes,c as States,Te as __namedExportsOrder,we as default};
//# sourceMappingURL=TagPill.stories-rOPBKM3-.js.map
