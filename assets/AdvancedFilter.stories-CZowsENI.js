import{j as e,r as x}from"./iframe-DPBRqLvW.js";import{A as J,E as ee,a as te,c as oe}from"./AdvancedFilter-Q0Ms7jYX.js";import"./index-C6xV686X.js";import"./index-DYsmZ9fL.js";import{T as ae}from"./ToolbarButton-14qwRRFp.js";import{I as ne}from"./Icon-DNOpMxdQ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./Button-CikWSmaU.js";import"./index-ChEho857.js";import"./icon-at-drawn-size-oMeTaDmT.js";import"./DropdownMenu-Dezn5LdM.js";import"./index-DGdlkGID.js";import"./index-hq_m5jTn.js";import"./index-DBHHy041.js";import"./index-BfSxdRyx.js";import"./index-Dox-CSqP.js";import"./index--YB1TZ-7.js";import"./index-iQZpF_DR.js";import"./index-BqePehn_.js";import"./index-DAufVLum.js";import"./index-CQF8-LVV.js";import"./index-BbiDlKY_.js";import"./index-iOAEmKcX.js";import"./index-Cj8TCCP3.js";import"./index-BjxvX1hd.js";import"./index-C1ZxOw_Z.js";import"./index-DrZukWjE.js";import"./picked-row-BGnBNViw.js";import"./Select-4h3tYGQC.js";import"./index-C9nS4kiE.js";import"./index-BdQq_4o_.js";import"./index-DqHGhGLy.js";import"./index-C3cI1pfS.js";import"./index-mLTldVnA.js";import"./RequiredMark-CYdhPtFw.js";import"./Input-C1lCLUmy.js";import"./HoverCard-BOF_CBZv.js";import"./Badge-B5AqxnjL.js";const ze={title:"New Components/AdvancedFilter",component:J,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Key · operator · value rows that stack; the one And / Or switch on the second row; a key with options takes many values, and once two or more are picked an All / Any field arrives beside them; a key is used once; a row can become a group with its own And / Or. Apply, or Enter, hands the page a filter to run through applyAdvanced()."}}}},n=t=>{const a=new Date;return a.setDate(a.getDate()-t),a},g=[{name:"Michael Smith",email:"michael.smith@company.com",role:"Account Manager",team:"HR Manager",source:"Manual",org:"Acme Corp",vip:!0,lastLogin:n(0)},{name:"Emily Davis",email:"emily.davis@company.com",role:"Approver",team:"Developer - Full Stack",source:"LDAP",org:"Beta Innovations",vip:!1,lastLogin:n(2)},{name:"Ava Thompson",email:"ava.thompson@company.com",role:"Client Operator",team:"UX Designer",source:"LDAP",org:"Acme Corp",vip:!1,lastLogin:n(9)},{name:"Noah White",email:"noah.white@company.com",role:"Client Technician",team:"Product Owner",source:"LDAP",org:"Gamma Ltd",vip:!1,lastLogin:n(1)},{name:"Owen Green",email:"owen.green@company.com",role:"Content Strategist",team:"Data Scientist",source:"SCIM",org:"Beta Innovations",vip:!0,lastLogin:n(30)},{name:"Reyansh Patel",email:"reyansh.patel@company.com",role:"Data Scientist",team:"Marketing Specialist",source:"Manual",org:"Acme Corp",vip:!1,lastLogin:null},{name:"Zoya Patel",email:"zoya.patel@company.com",role:"Developer - Full Stack",team:"Product Manager",source:"Manual",org:"Gamma Ltd",vip:!1,lastLogin:n(4)},{name:"Diya Iyer",email:"diya.iyer@company.com",role:"End User",team:"UX Designer",source:"Manual",org:"Beta Innovations",vip:!1,lastLogin:n(12)},{name:"Vihaan Iyer",email:"vihaan.iyer@company.com",role:"Finance",team:"Support Ops",source:"SCIM",org:"Acme Corp",vip:!0,lastLogin:n(0)},{name:"Aditya Iyer",email:"aditya.iyer@company.com",role:"Account Manager",team:"Developer - Full Stack",source:"LDAP",org:"Gamma Ltd",vip:!1,lastLogin:n(60)},{name:"Isha Khan",email:"isha.khan@company.com",role:"Approver",team:"Contractors",source:"Manual",org:"Beta Innovations",vip:!1,lastLogin:n(3)},{name:"Arjun Khan",email:"arjun.khan@company.com",role:"End User",team:"Interns",source:"SCIM",org:"Acme Corp",vip:!1,lastLogin:null}],k=t=>[...new Set(g.map(t))].sort(),Q=["Contractor","Finance","On-call","Remote"],$=t=>{const a=g.indexOf(t)+1;return Q.filter((r,s)=>a>>s&1)},w=[{id:"name",label:"Name",type:"text"},{id:"email",label:"Email",type:"text"},{id:"role",label:"Role",type:"pick",options:k(t=>t.role)},{id:"team",label:"Team",type:"pick",options:k(t=>t.team)},{id:"source",label:"Source of truth",type:"pick",options:["Manual","LDAP","SCIM"]},{id:"org",label:"Organization",type:"pick",options:k(t=>t.org)},{id:"vip",label:"VIP",type:"pick",options:["Yes","No"],get:t=>t.vip?"Yes":"No"},{id:"lastLogin",label:"Last login",type:"date"},{id:"tags",label:"Tags",type:"pick",options:Q,many:!0,get:$}];function i({initial:t=ee,startOpen:a=!0}){const[r,s]=x.useState(t),[u,A]=x.useState(a),v=x.useMemo(()=>te(g,r,w),[r]),y=oe(r);return e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-4",style:{minHeight:560},children:[e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-2.5",children:[e.jsxs("span",{className:"mdt-relative mdt-inline-flex",children:[e.jsx(ae,{icon:e.jsx(ne,{name:"funnel"}),count:y||void 0,activeLabel:"applied","aria-expanded":u,onClick:()=>{A(o=>!o)},children:"More filters"}),e.jsx(J,{open:u,onClose:()=>{A(!1)},keys:w,value:r,onApply:s})]}),e.jsxs("span",{className:"mdt-ml-auto mdt-text-xs mdt-text-neutral-90",children:[y?String(y)+(y===1?" filter · ":" filters · "):"",v.length," of ",g.length," people"]})]}),e.jsxs("table",{className:"mdt-w-full mdt-border-collapse mdt-text-[13px]",children:[e.jsx("thead",{children:e.jsx("tr",{className:"mdt-bg-neutral-10 mdt-text-left mdt-text-[11px] mdt-font-semibold mdt-uppercase mdt-tracking-[0.04em] mdt-text-neutral-90",children:["Name","Role","Team","Source","Organization","Tags"].map(o=>e.jsx("th",{className:"mdt-border-b mdt-border-neutral-20 mdt-px-3 mdt-py-2 mdt-font-semibold",children:o},o))})}),e.jsxs("tbody",{children:[v.map(o=>e.jsxs("tr",{children:[e.jsx("td",{className:"mdt-border-b mdt-border-neutral-20 mdt-px-3 mdt-py-2.5 mdt-text-foreground",children:o.name}),e.jsx("td",{className:"mdt-border-b mdt-border-neutral-20 mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:o.role}),e.jsx("td",{className:"mdt-border-b mdt-border-neutral-20 mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:o.team}),e.jsx("td",{className:"mdt-border-b mdt-border-neutral-20 mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:o.source}),e.jsx("td",{className:"mdt-border-b mdt-border-neutral-20 mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:o.org}),e.jsx("td",{className:"mdt-border-b mdt-border-neutral-20 mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:$(o).join(", ")||"-"})]},o.email)),v.length===0&&e.jsx("tr",{children:e.jsx("td",{colSpan:6,className:"mdt-px-3 mdt-py-6 mdt-text-center mdt-text-neutral-90",children:"Nobody matches these filters."})})]})]})]})}const l={render:()=>e.jsx(i,{})},m={render:()=>e.jsx(i,{initial:{join:"and",rows:[{key:"team",op:"is",value:["UX Designer","Developer - Full Stack","Data Scientist"]},{group:!0,join:"or",rows:[{key:"source",op:"is",value:["LDAP"]},{key:"org",op:"is",value:["Beta Innovations"]}]}]}})},p={render:()=>e.jsx(i,{initial:{join:"and",rows:[{key:"tags",op:"is",value:["Contractor","Finance"]}]}})},c={render:()=>e.jsx(i,{initial:{join:"and",rows:[{key:"team",op:"is",value:["UX Designer","Developer - Full Stack"]},{key:"source",op:"is",value:["LDAP"]}]}})},d={render:()=>e.jsx(i,{startOpen:!1,initial:{join:"and",rows:[{key:"vip",op:"is",value:["Yes"]},{key:"lastLogin",op:"within",value:"7"}]}})},f=t=>{var s;const a=(s=w.find(u=>u.id===t))==null?void 0:s.options;return(typeof a=="function"?a():a??[])[0]??""},h={render:()=>e.jsx(i,{initial:{join:"and",rows:[{key:"name",op:"contains",value:"a"},{key:"email",op:"contains",value:"@"},{key:"role",op:"is",value:[f("role")]},{group:!0,join:"or",rows:[{key:"team",op:"is",value:[f("team")]},{key:"source",op:"is",value:["LDAP"]}]},{key:"org",op:"is",value:[f("org")]},{key:"vip",op:"is",value:["Yes"]}]}})};var j,b,D,S,L;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <Demo />
}`,...(D=(b=l.parameters)==null?void 0:b.docs)==null?void 0:D.source},description:{story:"The panel open on one empty row: Where · Select key · Select operator · Select value.",...(L=(S=l.parameters)==null?void 0:S.docs)==null?void 0:L.description}}};var M,O,N,C,I;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(N=(O=m.parameters)==null?void 0:O.docs)==null?void 0:N.source},description:{story:"The worked example from the mock: Team is three teams · And a group (Source of truth is LDAP · Or Organization is Beta Innovations).",...(I=(C=m.parameters)==null?void 0:C.docs)==null?void 0:I.description}}};var P,E,T,F,R;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => <Demo initial={{
    join: 'and',
    rows: [{
      key: 'tags',
      op: 'is',
      value: ['Contractor', 'Finance']
    }]
  }} />
}`,...(T=(E=p.parameters)==null?void 0:E.docs)==null?void 0:T.source},description:{story:`All / Any on a key whose rows hold several values (Pranjal, 2026-12-09). Two tags are picked, so the field stands
beside them and starts on **All**: only the people who carry both tags stay. Switch it to Any and Apply to see
everyone who carries either. The panel is one column wider while the field is there.`,...(R=(F=p.parameters)==null?void 0:F.docs)==null?void 0:R.description}}};var B,U,Y,X,G;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <Demo initial={{
    join: 'and',
    rows: [{
      key: 'team',
      op: 'is',
      value: ['UX Designer', 'Developer - Full Stack']
    }, {
      key: 'source',
      op: 'is',
      value: ['LDAP']
    }]
  }} />
}`,...(Y=(U=c.parameters)==null?void 0:U.docs)==null?void 0:Y.source},description:{story:`The same field on a key whose rows hold ONE value. Every key with a list of options gets it; here it starts on
**Any**, because nobody is in two teams at once - All could only ever return nothing. The second row has one value
picked, so it has no field and its value runs across both columns.`,...(G=(X=c.parameters)==null?void 0:X.docs)==null?void 0:G.description}}};var _,z,K,W,H;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
}`,...(K=(z=d.parameters)==null?void 0:z.docs)==null?void 0:K.source},description:{story:"Closed, with two conditions applied: the door counts them and the list is already narrowed.",...(H=(W=d.parameters)==null?void 0:W.docs)==null?void 0:H.description}}};var V,q,Z;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(Z=(q=h.parameters)==null?void 0:q.docs)==null?void 0:Z.source}}};const Ke=["Empty","WorkedExample","MatchAll","MatchAny","Applied","ManyRows"];export{d as Applied,l as Empty,h as ManyRows,p as MatchAll,c as MatchAny,m as WorkedExample,Ke as __namedExportsOrder,ze as default};
//# sourceMappingURL=AdvancedFilter.stories-CZowsENI.js.map
