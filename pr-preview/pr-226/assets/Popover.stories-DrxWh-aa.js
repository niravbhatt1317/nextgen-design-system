import{j as e,r as b}from"./iframe-71d0sGEM.js";import"./index-C6xV686X.js";import{P as a,a as i,b as te,c as f,d as oe}from"./Popover-DKlr0p-K.js";import{B as g}from"./Button-CPIj7whT.js";import{I as t}from"./Icon-DhpYgJfk.js";import"./preload-helper-Dp1pzeXC.js";import"./DropdownMenu-Cd0vHkCd.js";import"./index-9wQ0GFiU.js";import"./index-Cvyw-wwg.js";import"./index-wvlzeMDA.js";import"./index-DlT4y02x.js";import"./index-iIW9Nvdf.js";import"./index-Bv-MnlWC.js";import"./index-BQkgvYr4.js";import"./index-qEEheFml.js";import"./index-DRUox4px.js";import"./index-DeaR3VxV.js";import"./index-BVBy-yoQ.js";import"./index-Bb1_JS66.js";import"./index-ygRNG_z5.js";import"./index-4jN2Myxj.js";import"./index-BguivhSQ.js";import"./index-CLltE_Uj.js";import"./index-BARkj9Z8.js";import"./picked-row-BGnBNViw.js";import"./index-NLDajtT4.js";import"./Input-CkcQ9gdR.js";import"./index-DXAUsCas.js";import"./RequiredMark-DZdKv6OW.js";import"./Checkbox-BNuqTrs4.js";import"./index-C7JJjvBa.js";import"./icon-at-drawn-size-BuymzKUg.js";const{userEvent:re,within:ae}=__STORYBOOK_MODULE_TEST__,Ve={title:"New Components/Popover",component:a,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:["One popover, three variants (Pranjal, 2026-10-29). Pick the variant on `<Popover variant>`:","","- **`card`** (the default) - **the empty card**: the overlay surface and nothing else, for anything a page","  puts in it. `<PopoverContent>` inside. The Popover as it was, unchanged.","- **`action-menu`** - **the action menu** (a row's or a header's ⋯): `<PopoverActionMenu groups danger />`.","  Its rules are built in: an icon on every item; a divider between groups (any number, or none); at most","  **one red action**, always **last**, always **under a divider**; at least 224 wide (a longer item widens it).","- **`quick-filter`** - **the quick filter**, the table toolbar's tick menu:","  `<PopoverQuickFilter heading options value onValueChange />` - the heading naming what it filters, an","  optional search, a checkbox per value.","","The two menus are menus underneath (the DropdownMenu parts), so they keep the menu's keys - arrows, type to","jump, Escape back to the trigger - and read as a menu to a screen reader.","","The surface: `--mdt-popover`, the colour map's `elevation.surface.overlay` - white in light, neutral-150 in","dark, a step DARKER than a card, with the hairline visible on it. Exported as `popoverSurface` for the other","parts that float.","","Replaces the Popover before it (now `PopoverOld2`, under Deprecated 2) as of 29 October 2026."].join(`
`)}},controls:{exclude:["class"]}}},x=b.forwardRef((r,n)=>e.jsx("button",{ref:n,type:"button",className:"mdt-inline-flex mdt-h-6 mdt-w-6 mdt-items-center mdt-justify-center mdt-rounded-lg mdt-border-0 mdt-bg-transparent mdt-p-space-0 mdt-text-faint hover:mdt-bg-neutral-20 hover:mdt-text-neutral-90 data-[state=open]:mdt-bg-neutral-20 data-[state=open]:mdt-text-neutral-90","aria-label":"Row actions",...r,children:e.jsx(t,{name:"more-horizontal",size:16})}));x.displayName="MoreButton";const o=()=>{},v=r=>async({canvasElement:n})=>{await new Promise(s=>setTimeout(s,150)),await re.click(ae(n).getByRole("button",{name:r}))},l={render:()=>e.jsxs(a,{children:[e.jsx(i,{asChild:!0,children:e.jsx(g,{variant:"outline",children:"Open popover"})}),e.jsx(te,{children:e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-200",children:[e.jsx("h4",{className:"mdt-m-space-0 mdt-text-size-body-large mdt-font-medium",children:"Dimensions"}),e.jsx("p",{className:"mdt-m-space-0 mdt-text-size-body-large mdt-text-muted-foreground",children:"Set the dimensions for the layer."})]})})]})},d={render:()=>e.jsxs("div",{className:"mdt-flex mdt-items-start mdt-gap-space-600",children:[e.jsxs("div",{className:"mdt-flex mdt-w-56 mdt-flex-col mdt-gap-space-200 mdt-rounded-md mdt-border mdt-border-neutral-30 mdt-bg-card mdt-p-space-400",children:[e.jsx("h4",{className:"mdt-m-space-0 mdt-text-size-body-large mdt-font-medium",children:"A card"}),e.jsx("p",{className:"mdt-m-space-0 mdt-text-size-body-large mdt-text-muted-foreground",children:"--mdt-card, with its edge."})]}),e.jsxs(a,{defaultOpen:!0,children:[e.jsx(i,{asChild:!0,children:e.jsx(g,{variant:"outline",children:"The popover"})}),e.jsx(te,{align:"start",sideOffset:8,children:e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-200",children:[e.jsx("h4",{className:"mdt-m-space-0 mdt-text-size-body-large mdt-font-medium",children:"The overlay surface"}),e.jsx("p",{className:"mdt-m-space-0 mdt-text-size-body-large mdt-text-muted-foreground",children:"--mdt-popover: white in light, neutral-150 in dark, the hairline visible on it."})]})})]})]})},c={play:v("Row actions"),render:()=>e.jsxs(a,{variant:"action-menu",children:[e.jsx(i,{asChild:!0,children:e.jsx(x,{})}),e.jsx(f,{groups:[[{label:"Edit details",icon:e.jsx(t,{name:"pencil"}),onSelect:o},{label:"Disable user",icon:e.jsx(t,{name:"user-x"}),onSelect:o}]],danger:{label:"Delete user",icon:e.jsx(t,{name:"trash-2"}),onSelect:o}})]})},p={play:v("Row actions"),render:()=>e.jsxs(a,{variant:"action-menu",children:[e.jsx(i,{asChild:!0,children:e.jsx(x,{})}),e.jsx(f,{groups:[[{label:"Edit details",icon:e.jsx(t,{name:"pencil"}),onSelect:o},{label:"Duplicate",icon:e.jsx(t,{name:"copy"}),onSelect:o}],[{label:"Export as CSV",icon:e.jsx(t,{name:"download"}),onSelect:o},{label:"Copy link",icon:e.jsx(t,{name:"link"}),onSelect:o}]],danger:{label:"Delete team",icon:e.jsx(t,{name:"trash-2"}),onSelect:o}})]})},m={play:v("Row actions"),render:()=>e.jsxs(a,{variant:"action-menu",children:[e.jsx(i,{asChild:!0,children:e.jsx(x,{})}),e.jsx(f,{groups:[[{label:"Edit details",icon:e.jsx(t,{name:"pencil"}),onSelect:o},{label:"Resend invitation",icon:e.jsx(t,{name:"mail"}),onSelect:o},{label:"Copy link",icon:e.jsx(t,{name:"link"}),onSelect:o,disabled:!0}]]})]})},ne=[{value:"active",label:"Active"},{value:"invited",label:"Invited"},{value:"disabled",label:"Disabled"},{value:"locked",label:"Locked"}],u={play:v("Status"),render:function(){const[n,s]=b.useState(["active"]);return e.jsxs(a,{variant:"quick-filter",children:[e.jsx(i,{asChild:!0,children:e.jsx(g,{variant:"outline",leftIcon:e.jsx(t,{name:"check-circle"}),children:"Status"})}),e.jsx(oe,{heading:"Filter by status",options:ne,value:n,onValueChange:s})]})}},ie=["Acme Corp","Finserve Bank","Helios Energy","Lighthouse Health","Northwind Retail","Orbit Logistics","Summit Insurance"].map(r=>({value:r.toLowerCase().replace(/\s+/g,"-"),label:r})),h={play:v("Organization"),render:function(){const[n,s]=b.useState([]);return e.jsxs(a,{variant:"quick-filter",children:[e.jsx(i,{asChild:!0,children:e.jsx(g,{variant:"outline",leftIcon:e.jsx(t,{name:"building-2"}),children:"Organization"})}),e.jsx(oe,{heading:"Filter by organization",options:ie,value:n,onValueChange:s,searchable:!0})]})}};var y,S,j,P,w;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="mdt-flex mdt-flex-col mdt-gap-space-200">
          <h4 className="mdt-m-space-0 mdt-text-size-body-large mdt-font-medium">Dimensions</h4>
          <p className="mdt-m-space-0 mdt-text-size-body-large mdt-text-muted-foreground">
            Set the dimensions for the layer.
          </p>
        </div>
      </PopoverContent>
    </Popover>
}`,...(j=(S=l.parameters)==null?void 0:S.docs)==null?void 0:j.source},description:{story:"The empty card: the overlay surface, 16 inside, 288 wide unless told otherwise - anything goes in it.",...(w=(P=l.parameters)==null?void 0:P.docs)==null?void 0:w.description}}};var k,T,C,N,I;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-items-start mdt-gap-space-600">
      <div className="mdt-flex mdt-w-56 mdt-flex-col mdt-gap-space-200 mdt-rounded-md mdt-border mdt-border-neutral-30 mdt-bg-card mdt-p-space-400">
        <h4 className="mdt-m-space-0 mdt-text-size-body-large mdt-font-medium">A card</h4>
        <p className="mdt-m-space-0 mdt-text-size-body-large mdt-text-muted-foreground">
          --mdt-card, with its edge.
        </p>
      </div>
      <Popover defaultOpen>
        <PopoverTrigger asChild>
          <Button variant="outline">The popover</Button>
        </PopoverTrigger>
        <PopoverContent align="start" sideOffset={8}>
          <div className="mdt-flex mdt-flex-col mdt-gap-space-200">
            <h4 className="mdt-m-space-0 mdt-text-size-body-large mdt-font-medium">
              The overlay surface
            </h4>
            <p className="mdt-m-space-0 mdt-text-size-body-large mdt-text-muted-foreground">
              --mdt-popover: white in light, neutral-150 in dark, the hairline visible on it.
            </p>
          </div>
        </PopoverContent>
      </Popover>
    </div>
}`,...(C=(T=d.parameters)==null?void 0:T.docs)==null?void 0:C.source},description:{story:`The surface itself: the popover's ground beside a card, so the step reads in both themes. In dark the card is the
page colour with an edge (cards are flat), and the popover steps DOWN to neutral-150 with the hairline on it.`,...(I=(N=d.parameters)==null?void 0:N.docs)==null?void 0:I.description}}};var O,z,E,D,M;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  play: openWith('Row actions'),
  render: () => <Popover variant="action-menu">
      <PopoverTrigger asChild>
        <MoreButton />
      </PopoverTrigger>
      <PopoverActionMenu groups={[[{
      label: 'Edit details',
      icon: <Icon name="pencil" />,
      onSelect: noop
    }, {
      label: 'Disable user',
      icon: <Icon name="user-x" />,
      onSelect: noop
    }]]} danger={{
      label: 'Delete user',
      icon: <Icon name="trash-2" />,
      onSelect: noop
    }} />
    </Popover>
}`,...(E=(z=c.parameters)==null?void 0:z.docs)==null?void 0:E.source},description:{story:`The action menu as the Users table's row draws it: Edit details · Disable user, then the one red action - Delete user
- last, under its divider.`,...(M=(D=c.parameters)==null?void 0:D.docs)==null?void 0:M.description}}};var R,A,B,F,V;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  play: openWith('Row actions'),
  render: () => <Popover variant="action-menu">
      <PopoverTrigger asChild>
        <MoreButton />
      </PopoverTrigger>
      <PopoverActionMenu groups={[[{
      label: 'Edit details',
      icon: <Icon name="pencil" />,
      onSelect: noop
    }, {
      label: 'Duplicate',
      icon: <Icon name="copy" />,
      onSelect: noop
    }], [{
      label: 'Export as CSV',
      icon: <Icon name="download" />,
      onSelect: noop
    }, {
      label: 'Copy link',
      icon: <Icon name="link" />,
      onSelect: noop
    }]]} danger={{
      label: 'Delete team',
      icon: <Icon name="trash-2" />,
      onSelect: noop
    }} />
    </Popover>
}`,...(B=(A=p.parameters)==null?void 0:A.docs)==null?void 0:B.source},description:{story:`More than one divider: each group is split from the next where the page wants it. The red action's divider is the
one that is never left out.`,...(V=(F=p.parameters)==null?void 0:F.docs)==null?void 0:V.description}}};var Q,W,_,q,L;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  play: openWith('Row actions'),
  render: () => <Popover variant="action-menu">
      <PopoverTrigger asChild>
        <MoreButton />
      </PopoverTrigger>
      <PopoverActionMenu groups={[[{
      label: 'Edit details',
      icon: <Icon name="pencil" />,
      onSelect: noop
    }, {
      label: 'Resend invitation',
      icon: <Icon name="mail" />,
      onSelect: noop
    }, {
      label: 'Copy link',
      icon: <Icon name="link" />,
      onSelect: noop,
      disabled: true
    }]]} />
    </Popover>
}`,...(_=(W=m.parameters)==null?void 0:W.docs)==null?void 0:_.source},description:{story:"No red action: no divider is owed - one group draws none.",...(L=(q=m.parameters)==null?void 0:q.docs)==null?void 0:L.description}}};var G,U,K,H,Y;u.parameters={...u.parameters,docs:{...(G=u.parameters)==null?void 0:G.docs,source:{originalSource:`{
  play: openWith('Status'),
  render: function QuickFilterStory() {
    const [value, setValue] = useState<string[]>(['active']);
    return <Popover variant="quick-filter">
        <PopoverTrigger asChild>
          <Button variant="outline" leftIcon={<Icon name="check-circle" />}>
            Status
          </Button>
        </PopoverTrigger>
        <PopoverQuickFilter heading="Filter by status" options={STATUS} value={value} onValueChange={setValue} />
      </Popover>;
  }
}`,...(K=(U=u.parameters)==null?void 0:U.docs)==null?void 0:K.source},description:{story:`The quick filter as the table toolbar draws it: the heading naming what it filters, a checkbox per value, several at
once - a tick does not close it.`,...(Y=(H=u.parameters)==null?void 0:H.docs)==null?void 0:Y.description}}};var J,X,Z,$,ee;h.parameters={...h.parameters,docs:{...(J=h.parameters)==null?void 0:J.docs,source:{originalSource:`{
  play: openWith('Organization'),
  render: function QuickFilterSearchableStory() {
    const [value, setValue] = useState<string[]>([]);
    return <Popover variant="quick-filter">
        <PopoverTrigger asChild>
          <Button variant="outline" leftIcon={<Icon name="building-2" />}>
            Organization
          </Button>
        </PopoverTrigger>
        <PopoverQuickFilter heading="Filter by organization" options={ORGS} value={value} onValueChange={setValue} searchable />
      </Popover>;
  }
}`,...(Z=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Z.source},description:{story:"With a search over the values, focused on open (a long list - organizations). Keys typed in the box stay in it.",...(ee=($=h.parameters)==null?void 0:$.docs)==null?void 0:ee.description}}};const Qe=["EmptyCard","TheSurface","ActionMenu","ActionMenuGroups","ActionMenuNoDanger","QuickFilter","QuickFilterSearchable"];export{c as ActionMenu,p as ActionMenuGroups,m as ActionMenuNoDanger,l as EmptyCard,u as QuickFilter,h as QuickFilterSearchable,d as TheSurface,Qe as __namedExportsOrder,Ve as default};
//# sourceMappingURL=Popover.stories-DrxWh-aa.js.map
