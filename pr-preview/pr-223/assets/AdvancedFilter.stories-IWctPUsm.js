import{j as e,r as w}from"./iframe-rj7Fiy4n.js";import{A as pe,E as de,a as ue,c as ye}from"./AdvancedFilter-DMeNeIV6.js";import"./index-DYsmZ9fL.js";import{T as he}from"./ToolbarButton-D04bk7YY.js";import{I as ve}from"./Icon-1KfLx2B2.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcRgbaMz.js";import"./index-BeHMflKE.js";import"./index-BtRPamL_.js";import"./index-CdFbf1uo.js";import"./index-BdQq_4o_.js";import"./index-DGCOiRss.js";import"./index-e4oZ_mpA.js";import"./index-Daymdru4.js";import"./index-DwTyn1Nk.js";import"./index-BiqWjzGQ.js";import"./index-DpieEExR.js";import"./index-Bkm3e3s7.js";import"./index-CxxN-cE5.js";import"./index-CMZvdvLW.js";import"./index-pmFArqGB.js";import"./index-BoafkIR1.js";import"./index-BpkaBzoA.js";import"./index-CSiPz4tz.js";import"./index-CmvTlxYr.js";import"./picked-row-BGnBNViw.js";import"./Select-DFhnqvzN.js";import"./index-ChEho857.js";import"./index-DbtFUiRd.js";import"./index-CJbgMSrn.js";import"./RequiredMark-D_KdseFh.js";import"./Input-GLUPAuwI.js";import"./HoverCard-SLk8bamp.js";import"./ScrollArea-C6oZikIK.js";import"./Button-ZyWvT8QA.js";import"./icon-at-drawn-size-Bc-2R3eW.js";import"./DropdownMenu-cLpwpZXp.js";import"./index-CwTYW9yc.js";import"./Badge-B2Gq45yu.js";const to={title:"New Components/AdvancedFilter",component:pe,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:'Key · operator · value rows that stack; the one And / Or switch on the second row; a key with options takes many values - chips and a "+N" in the field, and a list that opens on one header line: a count, Select all and Clear. A key whose entries hold several values at once (Tags) offers Any / All, and its operator carries the choice: at the second value picked, "is" turns into "is any of" - lit light blue for a second - and its menu offers is any of, is all of, is none of and is not all of, each over a line that says what it means. There is no separate Any / All control. A key is used once; a row can become a group with its own And / Or. Apply, or Enter, hands the page a filter to run through applyAdvanced().'},story:{inline:!1,iframeHeight:640}}}},n=o=>{const a=new Date;return a.setDate(a.getDate()-o),a},f=[{name:"Michael Smith",email:"michael.smith@company.com",role:"Account Manager",team:"HR Manager",source:"Manual",org:"Acme Corp",vip:!0,lastLogin:n(0)},{name:"Emily Davis",email:"emily.davis@company.com",role:"Approver",team:"Developer - Full Stack",source:"LDAP",org:"Beta Innovations",vip:!1,lastLogin:n(2)},{name:"Ava Thompson",email:"ava.thompson@company.com",role:"Client Operator",team:"UX Designer",source:"LDAP",org:"Acme Corp",vip:!1,lastLogin:n(9)},{name:"Noah White",email:"noah.white@company.com",role:"Client Technician",team:"Product Owner",source:"LDAP",org:"Gamma Ltd",vip:!1,lastLogin:n(1)},{name:"Owen Green",email:"owen.green@company.com",role:"Content Strategist",team:"Data Scientist",source:"SCIM",org:"Beta Innovations",vip:!0,lastLogin:n(30)},{name:"Reyansh Patel",email:"reyansh.patel@company.com",role:"Data Scientist",team:"Marketing Specialist",source:"Manual",org:"Acme Corp",vip:!1,lastLogin:null},{name:"Zoya Patel",email:"zoya.patel@company.com",role:"Developer - Full Stack",team:"Product Manager",source:"Manual",org:"Gamma Ltd",vip:!1,lastLogin:n(4)},{name:"Diya Iyer",email:"diya.iyer@company.com",role:"End User",team:"UX Designer",source:"Manual",org:"Beta Innovations",vip:!1,lastLogin:n(12)},{name:"Vihaan Iyer",email:"vihaan.iyer@company.com",role:"Finance",team:"Support Ops",source:"SCIM",org:"Acme Corp",vip:!0,lastLogin:n(0)},{name:"Aditya Iyer",email:"aditya.iyer@company.com",role:"Account Manager",team:"Developer - Full Stack",source:"LDAP",org:"Gamma Ltd",vip:!1,lastLogin:n(60)},{name:"Isha Khan",email:"isha.khan@company.com",role:"Approver",team:"Contractors",source:"Manual",org:"Beta Innovations",vip:!1,lastLogin:n(3)},{name:"Arjun Khan",email:"arjun.khan@company.com",role:"End User",team:"Interns",source:"SCIM",org:"Acme Corp",vip:!1,lastLogin:null}],x=o=>[...new Set(f.map(o))].sort(),me=["Contractor","Finance","On-call","Remote"],ce=o=>{const a=f.indexOf(o)+1;return me.filter((i,s)=>a>>s&1)},j=[{id:"name",label:"Name",type:"text"},{id:"email",label:"Email",type:"text"},{id:"role",label:"Role",type:"pick",options:x(o=>o.role)},{id:"team",label:"Team",type:"pick",options:x(o=>o.team)},{id:"source",label:"Source of truth",type:"pick",options:["Manual","LDAP","SCIM"]},{id:"org",label:"Organization",type:"pick",options:x(o=>o.org)},{id:"vip",label:"VIP",type:"pick",options:["Yes","No"],get:o=>o.vip?"Yes":"No"},{id:"lastLogin",label:"Last login",type:"date"},{id:"tags",label:"Tags",type:"pick",options:me,many:!0,get:ce}];function r({initial:o=de,startOpen:a=!0}){const[i,s]=w.useState(o),[l,b]=w.useState(a),k=w.useMemo(()=>ue(f,i,j),[i]),v=ye(i);return e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-4",style:{minHeight:560},children:[e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-2.5",children:[e.jsxs("span",{className:"mdt-relative mdt-inline-flex",children:[e.jsx(he,{icon:e.jsx(ve,{name:"funnel"}),count:v||void 0,activeLabel:"applied","aria-expanded":l,onClick:()=>{l||s(o),b(t=>!t)},children:"More filters"}),e.jsx(pe,{open:l,onClose:()=>{b(!1)},keys:j,value:i,onApply:s})]}),e.jsxs("span",{className:"mdt-ml-auto mdt-text-xs mdt-text-neutral-90",children:[v?String(v)+(v===1?" filter · ":" filters · "):"",k.length," of ",f.length," people"]})]}),e.jsxs("table",{className:"mdt-w-full mdt-border-collapse mdt-text-[13px]",children:[e.jsx("thead",{children:e.jsx("tr",{className:"mdt-bg-neutral-10 mdt-text-left mdt-text-[11px] mdt-font-semibold mdt-uppercase mdt-tracking-[0.04em] mdt-text-neutral-90",children:["Name","Role","Team","Source","Organization","Tags"].map(t=>e.jsx("th",{className:"mdt-border-b mdt-border-divider mdt-px-3 mdt-py-2 mdt-font-semibold",children:t},t))})}),e.jsxs("tbody",{children:[k.map(t=>e.jsxs("tr",{children:[e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-3 mdt-py-2.5 mdt-text-foreground",children:t.name}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:t.role}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:t.team}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:t.source}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:t.org}),e.jsx("td",{className:"mdt-border-b mdt-border-divider mdt-px-3 mdt-py-2.5 mdt-text-neutral-90",children:ce(t).join(", ")||"-"})]},t.email)),k.length===0&&e.jsx("tr",{children:e.jsx("td",{colSpan:6,className:"mdt-px-3 mdt-py-6 mdt-text-center mdt-text-neutral-90",children:"Nobody matches these filters."})})]})]})]})}const p={render:()=>e.jsx(r,{})},m={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"team",op:"is",value:["UX Designer","Developer - Full Stack","Data Scientist"]},{group:!0,join:"or",rows:[{key:"source",op:"is",value:["LDAP"]},{key:"org",op:"is",value:["Beta Innovations"]}]}]}})},c={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"tags",op:"is",value:["Contractor","Finance","On-call"],match:"all"}]}})},d={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"tags",op:"is",value:["Contractor","On-call"]},{key:"org",op:"is",value:["Acme Corp","Gamma Ltd"]}]}})},u={render:()=>e.jsx(r,{initial:{join:"and",rows:[{group:!0,join:"or",rows:[{key:"tags",op:"isnot",value:["Contractor","Finance","On-call"]},{key:"source",op:"is",value:["LDAP","SCIM"]}]}]}})},y={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"team",op:"is",value:["UX Designer","Developer - Full Stack"]},{key:"role",op:"notempty",value:null}]}})},h={render:()=>e.jsx(r,{startOpen:!1,initial:{join:"and",rows:[{key:"vip",op:"is",value:["Yes"]},{key:"lastLogin",op:"within",value:"7"}]}})},A=o=>{var s;const a=(s=j.find(l=>l.id===o))==null?void 0:s.options;return(typeof a=="function"?a():a??[])[0]??""},g={render:()=>e.jsx(r,{initial:{join:"and",rows:[{key:"name",op:"contains",value:"a"},{key:"email",op:"contains",value:"@"},{key:"role",op:"is",value:[A("role")]},{group:!0,join:"or",rows:[{key:"team",op:"is",value:[A("team")]},{key:"source",op:"is",value:["LDAP"]}]},{key:"org",op:"is",value:[A("org")]},{key:"vip",op:"is",value:["Yes"]}]}})};var S,D,L,O,C;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => <Demo />
}`,...(L=(D=p.parameters)==null?void 0:D.docs)==null?void 0:L.source},description:{story:"The panel open on one empty row: Where · Select key · Select operator · Select value.",...(C=(O=p.parameters)==null?void 0:O.docs)==null?void 0:C.description}}};var M,I,N,T,P;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(N=(I=m.parameters)==null?void 0:I.docs)==null?void 0:N.source},description:{story:"The worked example from the mock: Team is three teams · And a group (Source of truth is LDAP · Or Organization is Beta Innovations).",...(P=(T=m.parameters)==null?void 0:T.docs)==null?void 0:P.description}}};var E,F,G,R,B;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => <Demo initial={{
    join: 'and',
    rows: [{
      key: 'tags',
      op: 'is',
      value: ['Contractor', 'Finance', 'On-call'],
      match: 'all'
    }]
  }} />
}`,...(G=(F=c.parameters)==null?void 0:F.docs)==null?void 0:G.source},description:{story:`Any / All on a key whose entries hold several values at once (Tags). Three tags are picked and the filter carries
**All**, so the operator reads *is all of* and only the people who carry every one of them stay. Open the operator:
the four plural operators, each over a line that says what it means, then *is empty* and *is not empty*. Take chips
off until one is left: the operator turns back into *is*, lit for a second; tick a second value and it is *is all
of* again - the row keeps its choice. Open the value list: its header is a count, Select all and Clear.`,...(B=(R=c.parameters)==null?void 0:R.docs)==null?void 0:B.description}}};var U,Y,K,X,z;d.parameters={...d.parameters,docs:{...(U=d.parameters)==null?void 0:U.docs,source:{originalSource:`{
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
}`,...(K=(Y=d.parameters)==null?void 0:Y.docs)==null?void 0:K.source},description:{story:`The same key on its default, **Any**, over a row whose key holds one value per person. The first row reads *is any
of* because two things are true: Tags offers Any / All, and two values are picked - take one chip off and it reads
*is*, tick a second in the list and it is *is any of* again, with a light blue wash each time it turns by itself.
Organization keeps *is* and its own operators, however many are picked.`,...(z=(X=d.parameters)==null?void 0:X.docs)==null?void 0:z.description}}};var _,V,W,H,q;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
}`,...(W=(V=u.parameters)==null?void 0:V.docs)==null?void 0:W.source},description:{story:`In a group the fields are narrower. The operator is wide enough for its longest words - *is not all of*, *is not
empty* - so the row does not move when it turns, and the chips count the room the value field has: one gives way
and the "+N" counts it. Nothing runs out of the row.`,...(q=(H=u.parameters)==null?void 0:H.docs)==null?void 0:q.description}}};var Z,J,Q,$,ee;y.parameters={...y.parameters,docs:{...(Z=y.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(Q=(J=y.parameters)==null?void 0:J.docs)==null?void 0:Q.source},description:{story:`A key whose entries hold ONE value (nobody is in two teams at once) keeps its own operators - All could never be
true of it - however many values are picked, and nothing is lit. Its list opens on the same header line. The second
row asks *is not empty*, which takes no value, so no value control is drawn.`,...(ee=($=y.parameters)==null?void 0:$.docs)==null?void 0:ee.description}}};var oe,te,ae,ne,re;h.parameters={...h.parameters,docs:{...(oe=h.parameters)==null?void 0:oe.docs,source:{originalSource:`{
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
}`,...(ae=(te=h.parameters)==null?void 0:te.docs)==null?void 0:ae.source},description:{story:"Closed, with two conditions applied: the door counts them and the list is already narrowed.",...(re=(ne=h.parameters)==null?void 0:ne.docs)==null?void 0:re.description}}};var se,ie,le;g.parameters={...g.parameters,docs:{...(se=g.parameters)==null?void 0:se.docs,source:{originalSource:`{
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
}`,...(le=(ie=g.parameters)==null?void 0:ie.docs)==null?void 0:le.source}}};const ao=["Empty","WorkedExample","MatchAll","MatchAny","MatchInAGroup","OneValueKeys","Applied","ManyRows"];export{h as Applied,p as Empty,g as ManyRows,c as MatchAll,d as MatchAny,u as MatchInAGroup,y as OneValueKeys,m as WorkedExample,ao as __namedExportsOrder,to as default};
//# sourceMappingURL=AdvancedFilter.stories-IWctPUsm.js.map
