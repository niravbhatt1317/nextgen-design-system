import{j as e,r as _}from"./iframe-CqtIWw99.js";import{B as M}from"./BannerStack-YrMiKlsa.js";import{B as F}from"./Button-zuWWB2RY.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./Banner-j-KCwHUJ.js";import"./index-DXAUsCas.js";import"./feedback-tones-Bp5xfkjC.js";import"./index-C6xV686X.js";import"./Icon-B6aalwRD.js";import"./icon-at-drawn-size-M-Hch6TW.js";const te={title:"New Components/BannerStack",component:M,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:["Several page notices folded into one slot, the way a chat app pins messages.","","- **Collapsed** - the most severe notice is shown in full at the front, live: its actions and its","  cross work without opening anything. A rail of ticks ahead of its glyph says how many wait behind.","- **Open** - hover, Tab in or tap, and every notice fans out as a card on a shade hanging under the","  bar. The slot keeps its collapsed height, so nothing under it moves.","- **Closing** - the pointer leaving (after 160ms), focus leaving, Escape, or a tap outside.","- **Order** - by `priority`, highest first; left out, the tone decides (danger, warning, info, success, neutral).","- **One notice** renders plainly - the page banner as it ships, no rail, no shade.","",'Each notice is a library `Banner` at `placement="page"`. Dismissing is the notice’s own `onDismiss`:',"drop it from `items` and an open fan re-flows in place. Reduced motion swaps every move instantly.","","Ported from the console’s organization page (Nikhil’s approved design, 2026-10-07)."].join(`
`)}}},argTypes:{items:{control:!1},stackedAnnouncement:{control:!1},label:{control:"text"}}},G=({children:n})=>e.jsxs("div",{className:"mdt-min-h-[420px] mdt-bg-background",children:[n,e.jsx("div",{className:"mdt-p-space-600 mdt-text-size-body-large mdt-text-muted-foreground",children:"The page under the slot. It never moves while the stack opens."})]}),d=n=>e.jsx(F,{variant:"ghost",size:"sm",children:n}),p=[{id:"onboarding",priority:10,tone:"warning",title:"Missing details",description:"Add the website, address and industry to complete this organization.",actions:d("Add details")},{id:"import-2",priority:50,tone:"success",title:"Import complete",description:"42 sites from sites-october.csv",actions:d("View results")},{id:"suspended",priority:90,tone:"danger",title:"Suspended",description:"Members can’t sign in · settings read-only · Unpaid invoice",actions:d("Reactivate")},{id:"import-1",priority:60,tone:"warning",title:"Import finished",description:"18 imported · 3 rows failed",actions:d("View results")}],c=({initial:n})=>{const[V,R]=_.useState([]),P=n.filter(t=>!V.includes(t.id)).map(t=>t.id==="suspended"?t:{...t,onDismiss:()=>{R(W=>[...W,t.id])}});return e.jsx(G,{children:e.jsx(M,{items:P,label:"Organization notices"})})},i={render:()=>e.jsx(c,{initial:p})},s={render:()=>e.jsx(c,{initial:p.slice(2,4)})},r={render:()=>e.jsx(c,{initial:p.slice(1,2)})},o={render:()=>e.jsx(c,{initial:[...p,{id:"scheduled",priority:80,tone:"warning",title:"Suspension scheduled",description:"On 20 Oct 2026 · everything works as normal until then"},{id:"import-3",priority:70,tone:"danger",title:"Import failed",description:"0 imported · 12 rows failed",actions:d("View results")},{id:"info",tone:"info",title:"New sign-in policy",description:"Takes effect next week."}]})},a={render:()=>e.jsx(c,{initial:[{id:"n",tone:"neutral",title:"Neutral",description:"Lowest by default."},{id:"s",tone:"success",title:"Success",description:"Above neutral."},{id:"d",tone:"danger",title:"Danger",description:"Always in front."},{id:"w",tone:"warning",title:"Warning",description:"Second."}]})};var l,m,u,g,h;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <Live initial={NOTICES} />
}`,...(u=(m=i.parameters)==null?void 0:m.docs)==null?void 0:u.source},description:{story:"Four notices: the suspension in front, three behind it. Hover the bar to fan them out.",...(h=(g=i.parameters)==null?void 0:g.docs)==null?void 0:h.description}}};var f,y,w,v,b;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <Live initial={NOTICES.slice(2, 4)} />
}`,...(w=(y=s.parameters)==null?void 0:y.docs)==null?void 0:w.source},description:{story:"Two notices - the smallest stack.",...(b=(v=s.parameters)==null?void 0:v.docs)==null?void 0:b.description}}};var S,x,O,k,T;r.parameters={...r.parameters,docs:{...(S=r.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => <Live initial={NOTICES.slice(1, 2)} />
}`,...(O=(x=r.parameters)==null?void 0:x.docs)==null?void 0:O.source},description:{story:"One notice renders plainly: the page banner as it ships, no rail, no shade.",...(T=(k=r.parameters)==null?void 0:k.docs)==null?void 0:T.description}}};var N,j,E,I,A;o.parameters={...o.parameters,docs:{...(N=o.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <Live initial={[...NOTICES, {
    id: 'scheduled',
    priority: 80,
    tone: 'warning',
    title: 'Suspension scheduled',
    description: 'On 20 Oct 2026 · everything works as normal until then'
  }, {
    id: 'import-3',
    priority: 70,
    tone: 'danger',
    title: 'Import failed',
    description: '0 imported · 12 rows failed',
    actions: ghost('View results')
  }, {
    id: 'info',
    tone: 'info',
    title: 'New sign-in policy',
    description: 'Takes effect next week.'
  }]} />
}`,...(E=(j=o.parameters)==null?void 0:j.docs)==null?void 0:E.source},description:{story:"Seven notices: the rail tightens its ticks to stay inside the bar.",...(A=(I=o.parameters)==null?void 0:I.docs)==null?void 0:A.description}}};var B,C,L,D,z;a.parameters={...a.parameters,docs:{...(B=a.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <Live initial={[{
    id: 'n',
    tone: 'neutral',
    title: 'Neutral',
    description: 'Lowest by default.'
  }, {
    id: 's',
    tone: 'success',
    title: 'Success',
    description: 'Above neutral.'
  }, {
    id: 'd',
    tone: 'danger',
    title: 'Danger',
    description: 'Always in front.'
  }, {
    id: 'w',
    tone: 'warning',
    title: 'Warning',
    description: 'Second.'
  }]} />
}`,...(L=(C=a.parameters)==null?void 0:C.docs)==null?void 0:L.source},description:{story:"No priorities given - the tone decides the order: danger, warning, info, success, neutral.",...(z=(D=a.parameters)==null?void 0:D.docs)==null?void 0:z.description}}};const ne=["Default","Two","One","Many","OrderedByTone"];export{i as Default,o as Many,r as One,a as OrderedByTone,s as Two,ne as __namedExportsOrder,te as default};
//# sourceMappingURL=BannerStack.stories-CX8qrRqz.js.map
