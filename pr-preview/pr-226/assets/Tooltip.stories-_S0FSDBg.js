import{j as e,r as ce}from"./iframe-71d0sGEM.js";import{a as t,T as me,b as o,c as n}from"./Tooltip-BL2tOWes.js";import{B as i}from"./Button-CPIj7whT.js";import{C as he,T as x}from"./TableCells-FUdlhpLn.js";import"./preload-helper-Dp1pzeXC.js";import"./index-O_0WzCXl.js";import"./index-9wQ0GFiU.js";import"./index-Cvyw-wwg.js";import"./index-wvlzeMDA.js";import"./index-DlT4y02x.js";import"./index-iIW9Nvdf.js";import"./index-DRUox4px.js";import"./index-DeaR3VxV.js";import"./index-Bb1_JS66.js";import"./index-ygRNG_z5.js";import"./index-4jN2Myxj.js";import"./index-BguivhSQ.js";import"./index-Bv-MnlWC.js";import"./index-BlM3kaF3.js";import"./index-BARkj9Z8.js";import"./index-DXAUsCas.js";import"./icon-at-drawn-size-BuymzKUg.js";import"./index-C6xV686X.js";/* empty css              */import"./Badge-JDkvLk2F.js";import"./OverflowCount-BxgJKvzo.js";import"./Avatar-__p9IR70.js";import"./Icon-DhpYgJfk.js";import"./IconTile-DTS1CbDs.js";const _e={title:"New Components/Tooltip",component:t,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:["A small dark bubble that names or explains the thing under the pointer. It opens on hover and on keyboard focus, sits on any side of its trigger, turns away from the screen edge, and follows the page as it scrolls. One look, two themes, no tones.","The merged console's bubble on the library's engine (7 September 2026): the console fill and text; the library's spacing, arrow, sides and delay handling. Two content pieces come from the console: `hint`, a quieter second line, and `items`, a list that scrolls past seven entries. Plain text wraps at 280px and reads centred.","Dark mode comes from the theme toggle in the toolbar: the fill and text swap through the tokens, nothing else changes."].join(`

`)}},controls:{exclude:["class"]}},argTypes:{instant:{control:"boolean",description:"No wait at all. For chips and counters that reveal a value.",table:{type:{summary:"boolean"},defaultValue:{summary:"false"}}},open:{control:"boolean",description:"Drive the open state yourself",table:{type:{summary:"boolean"}}},defaultOpen:{control:"boolean",description:"Open when first rendered",table:{type:{summary:"boolean"},defaultValue:{summary:"false"}}}},decorators:[r=>e.jsx(me,{children:e.jsx("div",{className:"mdt-flex mdt-min-h-[200px] mdt-items-center mdt-justify-center",children:e.jsx(r,{})})})]},f=["Platform","Security","Finance","Design","Web","Support","Data","Sales","Ops","Product"],s={args:{defaultOpen:!1,instant:!1},render:r=>e.jsxs(t,{...r,children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"Hover me"})}),e.jsx(n,{children:"This is a helpful tooltip"})]})},a={render:()=>e.jsxs(t,{children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"No arrow"})}),e.jsx(n,{showArrow:!1,children:"Same bubble, arrow off"})]})},l={render:()=>e.jsxs("div",{className:"mdt-grid mdt-grid-cols-3 mdt-gap-space-400",children:[e.jsx("div",{}),e.jsxs(t,{children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"Top"})}),e.jsx(n,{side:"top",children:"Tooltip on top"})]}),e.jsx("div",{}),e.jsxs(t,{children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"Left"})}),e.jsx(n,{side:"left",children:"Tooltip on left"})]}),e.jsx("div",{}),e.jsxs(t,{children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"Right"})}),e.jsx(n,{side:"right",children:"Tooltip on right"})]}),e.jsx("div",{}),e.jsxs(t,{children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"Bottom"})}),e.jsx(n,{side:"bottom",children:"Tooltip on bottom"})]}),e.jsx("div",{})]})},d={render:()=>e.jsx("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-600",children:["start","center","end"].map(r=>e.jsxs(t,{children:[e.jsx(o,{asChild:!0,children:e.jsxs(i,{variant:"outline",className:"mdt-w-[280px]",children:['align="',r,'"']})}),e.jsxs(n,{align:r,children:["Aligned to the ",r]})]},r))})},p={render:()=>e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-1200",children:[e.jsx(he,{email:"michael.smith@company.com",phone:"+1 415 555 0100"}),e.jsxs(t,{instant:!0,children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"Copy link"})}),e.jsx(n,{hint:"Click to copy the link",children:"company.com/invite/8f3k2"})]})]})},c={render:()=>e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-1200",children:[e.jsxs(t,{children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"Scheduled suspension"})}),e.jsx(n,{children:"This account is scheduled for suspension on 14 October 2026 because the last owner left the organisation."})]}),e.jsxs(t,{children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"Short"})}),e.jsx(n,{children:"Short copy stays on one line"})]})]})},m={render:()=>e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-1200",children:[e.jsx(x,{items:f.slice(0,5)}),e.jsx(x,{items:f,max:1})]})},h={render:()=>e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-600",children:[e.jsxs(t,{children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"100ms"})}),e.jsx(n,{children:"Opens after the wait"})]}),e.jsxs(t,{instant:!0,children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"Instant"})}),e.jsx(n,{children:"Opens at once"})]})]})},u={render:function(){const[T,g]=ce.useState(!0);return e.jsxs(t,{open:T,onOpenChange:g,children:[e.jsx(o,{asChild:!0,children:e.jsx(i,{variant:"outline",onClick:()=>{g(pe=>!pe)},children:T?"Close it":"Open it"})}),e.jsx(n,{children:"Held open by the page"})]})}};var C,j,v,b,y;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    defaultOpen: false,
    instant: false
  },
  render: args => <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>This is a helpful tooltip</TooltipContent>
    </Tooltip>
}`,...(v=(j=s.parameters)==null?void 0:j.docs)==null?void 0:v.source},description:{story:"Opens 100ms after the pointer arrives, or at once on keyboard focus: Tab to the button. Neighbouring triggers open without the wait. Escape closes it.",...(y=(b=s.parameters)==null?void 0:b.docs)==null?void 0:y.description}}};var w,S,B,O,N;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">No arrow</Button>
      </TooltipTrigger>
      <TooltipContent showArrow={false}>Same bubble, arrow off</TooltipContent>
    </Tooltip>
}`,...(B=(S=a.parameters)==null?void 0:S.docs)==null?void 0:B.source},description:{story:"The same bubble with the arrow off. Sits 4px from the trigger instead of 9.",...(N=(O=a.parameters)==null?void 0:O.docs)==null?void 0:N.description}}};var k,A,L,D,E;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div className="mdt-grid mdt-grid-cols-3 mdt-gap-space-400">
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Top</Button>
        </TooltipTrigger>
        <TooltipContent side="top">Tooltip on top</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Left</Button>
        </TooltipTrigger>
        <TooltipContent side="left">Tooltip on left</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Right</Button>
        </TooltipTrigger>
        <TooltipContent side="right">Tooltip on right</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Bottom</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Tooltip on bottom</TooltipContent>
      </Tooltip>
      <div />
    </div>
}`,...(L=(A=l.parameters)==null?void 0:A.docs)==null?void 0:L.source},description:{story:"Top by default. Any side on request; near a screen edge it flips to the opposite side by itself.",...(E=(D=l.parameters)==null?void 0:D.docs)==null?void 0:E.description}}};var H,q,I,P,W;d.parameters={...d.parameters,docs:{...(H=d.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      {(['start', 'center', 'end'] as const).map(align => <Tooltip key={align}>
          <TooltipTrigger asChild>
            <Button variant="outline" className="mdt-w-[280px]">
              align=&quot;{align}&quot;
            </Button>
          </TooltipTrigger>
          <TooltipContent align={align}>Aligned to the {align}</TooltipContent>
        </Tooltip>)}
    </div>
}`,...(I=(q=d.parameters)==null?void 0:q.docs)==null?void 0:I.source},description:{story:"Alignment slides the bubble to the start or end of a wide trigger.",...(W=(P=d.parameters)==null?void 0:P.docs)==null?void 0:W.description}}};var R,M,F,V,_;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-items-center mdt-gap-space-1200">
      <ContactChips email="michael.smith@company.com" phone="+1 415 555 0100" />
      <Tooltip instant>
        <TooltipTrigger asChild>
          <Button variant="outline">Copy link</Button>
        </TooltipTrigger>
        <TooltipContent hint="Click to copy the link">company.com/invite/8f3k2</TooltipContent>
      </Tooltip>
    </div>
}`,...(F=(M=p.parameters)==null?void 0:M.docs)==null?void 0:F.source},description:{story:`A quieter second line under the value: what happens if you click. The Table's contact chips carry it, open at once, and say "Copied!" after a click until the pointer leaves.`,...(_=(V=p.parameters)==null?void 0:V.docs)==null?void 0:_.description}}};var z,G,J,K,Q;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-items-center mdt-gap-space-1200">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Scheduled suspension</Button>
        </TooltipTrigger>
        <TooltipContent>
          This account is scheduled for suspension on 14 October 2026 because the last owner left
          the organisation.
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Short</Button>
        </TooltipTrigger>
        <TooltipContent>Short copy stays on one line</TooltipContent>
      </Tooltip>
    </div>
}`,...(J=(G=c.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:"Plain text wraps at 280px and reads centred. Short copy stays on one line.",...(Q=(K=c.parameters)==null?void 0:K.docs)==null?void 0:Q.description}}};var U,X,Y,Z,$;m.parameters={...m.parameters,docs:{...(U=m.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-items-center mdt-gap-space-1200">
      <TagList items={TEAMS.slice(0, 5)} />
      <TagList items={TEAMS} max={1} />
    </div>
}`,...(Y=(X=m.parameters)==null?void 0:X.docs)==null?void 0:Y.source},description:{story:'The "+N" in a Teams or Roles cell lists the rest. Bullet lines 3px apart; past seven the list scrolls inside the bubble, and the pointer may travel into it.',...($=(Z=m.parameters)==null?void 0:Z.docs)==null?void 0:$.description}}};var ee,te,oe,ne,ie;h.parameters={...h.parameters,docs:{...(ee=h.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => <div className="mdt-flex mdt-items-center mdt-gap-space-600">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">100ms</Button>
        </TooltipTrigger>
        <TooltipContent>Opens after the wait</TooltipContent>
      </Tooltip>
      <Tooltip instant>
        <TooltipTrigger asChild>
          <Button variant="outline">Instant</Button>
        </TooltipTrigger>
        <TooltipContent>Opens at once</TooltipContent>
      </Tooltip>
    </div>
}`,...(oe=(te=h.parameters)==null?void 0:te.docs)==null?void 0:oe.source},description:{story:"Side by side: the default 100ms wait, and `instant`.",...(ie=(ne=h.parameters)==null?void 0:ne.docs)==null?void 0:ie.description}}};var re,se,ae,le,de;u.parameters={...u.parameters,docs:{...(re=u.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: function ControlledStory() {
    const [open, setOpen] = useState(true);
    return <Tooltip open={open} onOpenChange={setOpen}>
        <TooltipTrigger asChild>
          <Button variant="outline" onClick={() => {
          setOpen(o => !o);
        }}>
            {open ? 'Close it' : 'Open it'}
          </Button>
        </TooltipTrigger>
        <TooltipContent>Held open by the page</TooltipContent>
      </Tooltip>;
  }
}`,...(ae=(se=u.parameters)==null?void 0:se.docs)==null?void 0:ae.source},description:{story:"Drive it yourself: the button toggles the bubble, the pointer no longer does.",...(de=(le=u.parameters)==null?void 0:le.docs)==null?void 0:de.description}}};const ze=["Default","WithoutArrow","Sides","Alignment","WithHint","LongCopy","List","Instant","Controlled"];export{d as Alignment,u as Controlled,s as Default,h as Instant,m as List,c as LongCopy,l as Sides,p as WithHint,a as WithoutArrow,ze as __namedExportsOrder,_e as default};
//# sourceMappingURL=Tooltip.stories-_S0FSDBg.js.map
