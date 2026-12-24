import{j as e,r as f}from"./iframe-CqtIWw99.js";import{A as ce,E as de,a as ue,c as he}from"./AdvancedFilter-DwIqcZVg.js";import"./index-C6xV686X.js";import"./index-DYsmZ9fL.js";import{T as ye}from"./ToolbarButton-BD--xh3j.js";import{I as ve}from"./Icon-B6aalwRD.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./index-8rLAJ_Cc.js";import"./index-tYHphV2R.js";import"./index-BQAse2AM.js";import"./index-CQAcMTGK.js";import"./index-BgDKOUaZ.js";import"./index-Bk1rP6lC.js";import"./index-C4F0Z3wT.js";import"./index-5itFOBv4.js";import"./index-CV-NjyWS.js";import"./index-JayA5sM8.js";import"./index-BsfBr-s_.js";import"./index-DtGK6arI.js";import"./index-thedcae2.js";import"./index-0BeUdSV6.js";import"./ScrollArea-BOG1FcKu.js";import"./index-D-JyAcER.js";import"./index-BdQq_4o_.js";import"./picked-row-BGnBNViw.js";import"./Tooltip-DSbjHmxI.js";import"./index-C21OPDi3.js";import"./index-pqVA3F28.js";import"./Select-B3OomQBs.js";import"./index-DXAUsCas.js";import"./index-C9pN-3ny.js";import"./index-Cy_KuavF.js";import"./index-C_RFwX_2.js";import"./RequiredMark-DM2_1BFr.js";import"./Input-DG2MK9Bw.js";import"./HoverCard-C98gvE6Z.js";import"./Button-zuWWB2RY.js";import"./icon-at-drawn-size-M-Hch6TW.js";import"./DropdownMenu-B8YB4e2G.js";import"./index-DIFdH6Na.js";import"./Badge-BNrqRp7P.js";const ro={title:"New Components/AdvancedFilter",component:ce,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:'Key · operator · value rows that stack; the one And / Or switch on the second row; a key with options takes many values - chips and a "+N" in the field, and a list that opens on one header line: a count, Select all and Clear. A key whose entries hold several values at once (Tags) offers Any / All: once two values are picked, a one-click switch docks in the front of its value field, the And / Or switch without a box of its own. A key is used once; a row can become a group with its own And / Or. Apply, or Enter, hands the page a filter to run through applyAdvanced().'},story:{inline:!1,iframeHeight:640}}}},n=o=>{const a=new Date;return a.setDate(a.getDate()-o),a},k=[{name:"Michael Smith",email:"michael.smith@company.com",role:"Account Manager",team:"HR Manager",source:"Manual",org:"Acme Corp",vip:!0,lastLogin:n(0)},{name:"Emily Davis",email:"emily.davis@company.com",role:"Approver",team:"Developer - Full Stack",source:"LDAP",org:"Beta Innovations",vip:!1,lastLogin:n(2)},{name:"Ava Thompson",email:"ava.thompson@company.com",role:"Client Operator",team:"UX Designer",source:"LDAP",org:"Acme Corp",vip:!1,lastLogin:n(9)},{name:"Noah White",email:"noah.white@company.com",role:"Client Technician",team:"Product Owner",source:"LDAP",org:"Gamma Ltd",vip:!1,lastLogin:n(1)},{name:"Owen Green",email:"owen.green@company.com",role:"Content Strategist",team:"Data Scientist",source:"SCIM",org:"Beta Innovations",vip:!0,lastLogin:n(30)},{name:"Reyansh Patel",email:"reyansh.patel@company.com",role:"Data Scientist",team:"Marketing Specialist",source:"Manual",org:"Acme Corp",vip:!1,lastLogin:null},{name:"Zoya Patel",email:"zoya.patel@company.com",role:"Developer - Full Stack",team:"Product Manager",source:"Manual",org:"Gamma Ltd",vip:!1,lastLogin:n(4)},{name:"Diya Iyer",email:"diya.iyer@company.com",role:"End User",team:"UX Designer",source:"Manual",org:"Beta Innovations",vip:!1,lastLogin:n(12)},{name:"Vihaan Iyer",email:"vihaan.iyer@company.com",role:"Finance",team:"Support Ops",source:"SCIM",org:"Acme Corp",vip:!0,lastLogin:n(0)},{name:"Aditya Iyer",email:"aditya.iyer@company.com",role:"Account Manager",team:"Developer - Full Stack",source:"LDAP",org:"Gamma Ltd",vip:!1,lastLogin:n(60)},{name:"Isha Khan",email:"isha.khan@company.com",role:"Approver",team:"Contractors",source:"Manual",org:"Beta Innovations",vip:!1,lastLogin:n(3)},{name:"Arjun Khan",email:"arjun.khan@company.com",role:"End User",team:"Interns",source:"SCIM",org:"Acme Corp",vip:!1,lastLogin:null}],x=o=>[...new Set(k.map(o))].sort(),pe=["Contractor","Finance","On-call","Remote"],me=o=>{const a=k.indexOf(o)+1;return pe.filter((i,s)=>a>>s&1)},j=[{id:"name",label:"Name",type:"text"},{id:"email",label:"Email",type:"text"},{id:"role",label:"Role",type:"pick",options:x(o=>o.role)},{id:"team",label:"Team",type:"pick",options:x(o=>o.team)},{id:"source",label:"Source of truth",type:"pick",options:["Manual","LDAP","SCIM"]},{id:"org",label:"Organization",type:"pick",options:x(o=>o.org)},{id:"vip",label:"VIP",type:"pick",options:["Yes","No"],get:o=>o.vip?"Yes":"No"},{id:"lastLogin",label:"Last login",type:"date"},{id:"tags",label:"Tags",type:"pick",options:pe,many:!0,get:me}];function r({initial:o=de,startOpen:a=!0}){const[i,s]=f.useState(o),[l,b]=f.useState(a),w=f.useMemo(()=>ue(k,i,j),[i]),v=he(i);return e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-400",style:{minHeight:560},children:[e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-250",children:[e.jsxs("span",{className:"mdt-relative mdt-inline-flex",children:[e.jsx(ye,{icon:e.jsx(ve,{name:"funnel"}),count:v||void 0,activeLabel:"applied","aria-expanded":l,onClick:()=>{l||s(o),b(t=>!t)},children:"More filters"}),e.jsx(ce,{open:l,onClose:()=>{b(!1)},keys:j,value:i,onApply:s})]}),e.jsxs("span",{className:"mdt-ml-auto mdt-text-size-body-small mdt-text-neutral-90",children:[v?String(v)+(v===1?" filter · ":" filters · "):"",w.length," of ",k.length," people"]})]}),e.jsxs("table",{className:"mdt-w-full mdt-border-collapse mdt-text-size-body",children:[e.jsx("thead",{children:e.jsx("tr",{className:"mdt-bg-neutral-10 mdt-text-left mdt-text-size-caption mdt-font-semibold mdt-uppercase mdt-tracking-caps mdt-text-neutral-90",children:["Name","Role","Team","Source","Organization","Tags"].map(t=>e.jsx("th",{className:"mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-200 mdt-font-semibold",children:t},t))})}),e.jsxs("tbody",{children:[w.map(t=>e.jsxs("tr",{children:[e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-foreground",children:t.name}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90",children:t.role}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90",children:t.team}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90",children:t.source}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90",children:t.org}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90",children:me(t).join(", ")||"-"})]},t.email)),w.length===0&&e.jsx("tr",{children:e.jsx("td",{colSpan:6,className:"mdt-px-space-300 mdt-py-space-600 mdt-text-center mdt-text-neutral-90",children:"Nobody matches these filters."})})]})]})]})}const c={render:()=>e.jsx(r,{})},p={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"team",op:"is",value:["UX Designer","Developer - Full Stack","Data Scientist"]},{group:!0,join:"or",rows:[{key:"source",op:"is",value:["LDAP"]},{key:"org",op:"is",value:["Beta Innovations"]}]}]}})},m={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"tags",op:"is",value:["Contractor","Finance","On-call"],match:"all"}]}})},d={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"tags",op:"is",value:["Contractor","On-call"]},{key:"org",op:"is",value:["Acme Corp","Gamma Ltd"]}]}})},u={render:()=>e.jsx(r,{initial:{join:"and",rows:[{group:!0,join:"or",rows:[{key:"tags",op:"isnot",value:["Contractor","Finance","On-call"]},{key:"source",op:"is",value:["LDAP","SCIM"]}]}]}})},h={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"team",op:"is",value:["UX Designer","Developer - Full Stack"]},{key:"role",op:"notempty",value:null}]}})},y={render:()=>e.jsx(r,{startOpen:!1,initial:{join:"and",rows:[{key:"vip",op:"is",value:["Yes"]},{key:"lastLogin",op:"within",value:"7"}]}})},A=o=>{var s;const a=(s=j.find(l=>l.id===o))==null?void 0:s.options;return(typeof a=="function"?a():a??[])[0]??""},g={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"name",op:"contains",value:"a"},{key:"email",op:"contains",value:"@"},{key:"role",op:"is",value:[A("role")]},{group:!0,join:"or",rows:[{key:"team",op:"is",value:[A("team")]},{key:"source",op:"is",value:["LDAP"]}]},{key:"org",op:"is",value:[A("org")]},{key:"vip",op:"is",value:["Yes"]}]}})};var S,D,L,O,C;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => <Demo />
}`,...(L=(D=c.parameters)==null?void 0:D.docs)==null?void 0:L.source},description:{story:"The panel open on one empty row: Where · Select key · Select operator · Select value.",...(C=(O=c.parameters)==null?void 0:O.docs)==null?void 0:C.description}}};var M,I,N,T,P;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => <Demo initial={{
    join: 'and',
    rows: [{
      key: 'team',
      op: 'is',
      value: ['UX Designer', 'Developer - Full Stack', 'Data Scientist']
    }, {
      group: true,
      join: 'or',
      rows: [{
        key: 'source',
        op: 'is',
        value: ['LDAP']
      }, {
        key: 'org',
        op: 'is',
        value: ['Beta Innovations']
      }]
    }]
  }} />
}`,...(N=(I=p.parameters)==null?void 0:I.docs)==null?void 0:N.source},description:{story:"The worked example from the mock: Team is three teams · And a group (Source of truth is LDAP · Or Organization is Beta Innovations).",...(P=(T=p.parameters)==null?void 0:T.docs)==null?void 0:P.description}}};var E,F,G,R,z;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => <Demo initial={{
    join: 'and',
    rows: [{
      key: 'tags',
      op: 'is',
      value: ['Contractor', 'Finance', 'On-call'],
      match: 'all'
    }]
  }} />
}`,...(G=(F=m.parameters)==null?void 0:F.docs)==null?void 0:G.source},description:{story:`Any / All on a key whose entries hold several values at once (Tags). Three tags are picked and the filter carries
**All**, so the switch docked in the front of the value field reads All and only the people who carry every one of
them stay. Press it once: it reads Any, nothing else in the row moves, and Apply shows everyone who carries at least
one. Open the value list: its header is a count, Select all and Clear.`,...(z=(R=m.parameters)==null?void 0:R.docs)==null?void 0:z.description}}};var B,U,Y,K,X;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <Demo initial={{
    join: 'and',
    rows: [{
      key: 'tags',
      op: 'is',
      value: ['Contractor', 'On-call']
    }, {
      key: 'org',
      op: 'is',
      value: ['Acme Corp', 'Gamma Ltd']
    }]
  }} />
}`,...(Y=(U=d.parameters)==null?void 0:U.docs)==null?void 0:Y.source},description:{story:`The same key on its default, **Any**, over a row whose key holds one value per person. The first row shows the
switch because three things are true: Tags offers it, the operator is *is*, and two values are picked - take one
chip off and it leaves, tick a second in the list and it is back. Organization never shows it, however many are
picked. The And / Or under it is the same switch in a box of its own.`,...(X=(K=d.parameters)==null?void 0:K.docs)==null?void 0:X.description}}};var _,V,W,H,q;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => <Demo initial={{
    join: 'and',
    rows: [{
      group: true,
      join: 'or',
      rows: [{
        key: 'tags',
        op: 'isnot',
        value: ['Contractor', 'Finance', 'On-call']
      }, {
        key: 'source',
        op: 'is',
        value: ['LDAP', 'SCIM']
      }]
    }]
  }} />
}`,...(W=(V=u.parameters)==null?void 0:V.docs)==null?void 0:W.source},description:{story:`In a group the value field is narrower, and the switch takes its place out of that: the chips count the room that
is left, so one gives way and the "+N" counts it. Nothing runs out of the row.`,...(q=(H=u.parameters)==null?void 0:H.docs)==null?void 0:q.description}}};var Z,J,Q,$,ee;h.parameters={...h.parameters,docs:{...(Z=h.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => <Demo initial={{
    join: 'and',
    rows: [{
      key: 'team',
      op: 'is',
      value: ['UX Designer', 'Developer - Full Stack']
    }, {
      key: 'role',
      op: 'notempty',
      value: null
    }]
  }} />
}`,...(Q=(J=h.parameters)==null?void 0:J.docs)==null?void 0:Q.source},description:{story:`A key whose entries hold ONE value (nobody is in two teams at once) never shows the switch - All could never be
true of it - however many values are picked. Its list opens on the same header line. The second row asks *is not
empty*, which takes no value, so no value control is drawn.`,...(ee=($=h.parameters)==null?void 0:$.docs)==null?void 0:ee.description}}};var oe,te,ae,ne,re;y.parameters={...y.parameters,docs:{...(oe=y.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => <Demo startOpen={false} initial={{
    join: 'and',
    rows: [{
      key: 'vip',
      op: 'is',
      value: ['Yes']
    }, {
      key: 'lastLogin',
      op: 'within',
      value: '7'
    }]
  }} />
}`,...(ae=(te=y.parameters)==null?void 0:te.docs)==null?void 0:ae.source},description:{story:"Closed, with two conditions applied: the door counts them and the list is already narrowed.",...(re=(ne=y.parameters)==null?void 0:ne.docs)==null?void 0:re.description}}};var se,ie,le;g.parameters={...g.parameters,docs:{...(se=g.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => <Demo initial={{
    join: 'and',
    rows: [{
      key: 'name',
      op: 'contains',
      value: 'a'
    }, {
      key: 'email',
      op: 'contains',
      value: '@'
    }, {
      key: 'role',
      op: 'is',
      value: [firstOf('role')]
    }, {
      group: true,
      join: 'or',
      rows: [{
        key: 'team',
        op: 'is',
        value: [firstOf('team')]
      }, {
        key: 'source',
        op: 'is',
        value: ['LDAP']
      }]
    }, {
      key: 'org',
      op: 'is',
      value: [firstOf('org')]
    }, {
      key: 'vip',
      op: 'is',
      value: ['Yes']
    }]
  }} />
}`,...(le=(ie=g.parameters)==null?void 0:ie.docs)==null?void 0:le.source}}};const so=["Empty","WorkedExample","MatchAll","MatchAny","MatchInAGroup","OneValueKeys","Applied","ManyRows"];export{y as Applied,c as Empty,g as ManyRows,m as MatchAll,d as MatchAny,u as MatchInAGroup,h as OneValueKeys,p as WorkedExample,so as __namedExportsOrder,ro as default};
//# sourceMappingURL=AdvancedFilter.stories-Dd_fN2Fl.js.map
