import{j as e,r as N}from"./iframe-fFQdAek9.js";import"./index-C6xV686X.js";import{g as P,h as o,i as ge,j as m,b as xe,c as Se,k as B,l as be,S as ke,a as Ce,m as Te,u as p,n as Ae}from"./Sheet-BwhqVFMD.js";import{S as z,a as r,b as F,c as i}from"./SheetParts-DvZrV30H.js";import{B as y}from"./Badge-B2_JKuyD.js";import{I as Ee}from"./IconTile-BhxIBtHv.js";import{I as c}from"./Icon-BHYP5dea.js";import{A as O}from"./ActionCard-D2BlWcIQ.js";import{B as l}from"./Button-W8fDeFSE.js";import{D as Be,a as ze,b as Fe,d as I}from"./DropdownMenu-BOQK8vRv.js";import{T as Ie,a as Re,b as Me}from"./Tabs-DXAx8qXT.js";import{u as je}from"./useForm-Bo0gNoWO.js";import{I as v}from"./Input-BcqduywI.js";import{S as R}from"./Select-kRTdKPL5.js";import{M as T}from"./Switch-BqjtGOHL.js";import{A as fe}from"./Avatar-B6uPlzFX.js";import{P as De}from"./PhoneInput-CesfQsGl.js";import{F as He}from"./Form-DdD_68SR.js";import{C as Le}from"./ConfirmDialog-DlYhxcO9.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D-QpzPqK.js";import"./index-BWLcDpMg.js";import"./index-C9GjHbD7.js";import"./index-Jo7WVa-H.js";import"./index-BoslnAfP.js";import"./index-NpLvJL1y.js";import"./index-BVFDNpRT.js";import"./index-ClXy-jLa.js";import"./index-CoYd1DFK.js";import"./index-DETlbzmx.js";import"./index-_A82PL6Q.js";import"./index-LphlI6FW.js";import"./index-DXAUsCas.js";import"./index-BARkj9Z8.js";import"./Breadcrumb-ChqSmAvB.js";import"./metaLine-B5CDQIhm.js";import"./index-jGJepCav.js";import"./Text-Dh0ehXu9.js";import"./Heading-T_Ax4xdv.js";import"./InfoTip-BIxgIpZG.js";import"./Tooltip-DXxCqZ8O.js";import"./index-B-8KLGrz.js";import"./index-DLa8pxJP.js";import"./index-oYyKlFy7.js";import"./index-8Qx642Uc.js";import"./icon-at-drawn-size-BnOY9krH.js";import"./index-CtL8My1K.js";import"./index-BOILejEl.js";import"./index-QYesKs1P.js";import"./picked-row-BGnBNViw.js";import"./index-EmCdxpiV.js";import"./RequiredMark-PHkO7nrI.js";import"./index-C6DXDJVL.js";import"./index-BdQq_4o_.js";import"./index-BBGOJbzT.js";import"./index-BZl1gvcm.js";import"./HoverCard-BItivIMb.js";import"./index-E9IRGWAz.js";import"./Combobox-f030vvba.js";import"./index-B6TPmXM1.js";import"./Popover-CMnPsIZF.js";import"./Checkbox-ClI1A6iK.js";import"./Dialog-KuR8mOCJ.js";import"./scroll-fade-DWC0drtQ.js";import"./useTypedConfirmation-Zbjv98y8.js";const{expect:Ue,userEvent:M,within:D}=__STORYBOOK_MODULE_TEST__,ns={title:"New Components/Drawer",tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"The console drawer: `Sheet` with `layout=\"drawer\"`, composed from `SheetHeader`, `SheetBand` (an identity and tabs), `SheetBody` (with `SheetSection` and `SheetField`) and `SheetFooter` (Cancel pinned left, the verb right). **Pages inside one drawer:** a side panel turns into its next page in place, at the same width. Wrap the content in `SheetNavigation` and each page in `SheetPage`; `push` a page (Edit, a row of a list) and its content replaces the current one while `SheetNavigationTitle` turns the 14/600 title into the path - a real breadcrumb with no back button, every earlier step a way back to that page, underlined under the pointer (Pranjal, 2026-10-26). `useSheetLeaveGuard` lets a page ask about an unsaved draft before the trail leaves it. **Props to configure it** sit on `SheetContent`: `size` (sm 480 · md 560 · lg 720 · xl 780) or a free `width` (a number of pixels, or a CSS length such as '40%'), `side`, `inset`, `closeOnOutsideClick`, `closeOnEscape` and `overlay`; `modal={false}` on `Sheet` keeps the page usable beside it."}}},argTypes:{size:{control:"inline-radio",options:["sm","md","lg","xl"],description:"Width: 480, 560, 720, 780"},width:{control:"text",description:"A free width instead of size: pixels as a number (600) or any CSS length ('40%', '600px')"},side:{control:"inline-radio",options:["right","left"]},inset:{control:"inline-radio",options:[16,20,24],description:"Side inset of every region, px"},closeOnOutsideClick:{control:"boolean",description:"A press outside the panel closes it"},closeOnEscape:{control:"boolean",description:"Escape closes it"},overlay:{control:"boolean",description:"The scrim dims the page behind"},modal:{control:"boolean",description:"On Sheet: false keeps the page usable beside the panel"}},args:{size:"lg",side:"right",inset:20,closeOnOutsideClick:!0,closeOnEscape:!0,overlay:!0,modal:!0}},ve=({name:s})=>e.jsxs(Be,{children:[e.jsx(ze,{asChild:!0,children:e.jsx(l,{variant:"outline",iconOnly:!0,ariaLabel:`More for ${s}`,leftIcon:e.jsx(c,{name:"more-horizontal"})})}),e.jsxs(Fe,{align:"end",children:[e.jsx(I,{children:"Duplicate"}),e.jsx(I,{variant:"destructive",children:"Delete"})]})]}),ye=({tabs:s})=>{const[t,a]=N.useState(s[0]??"");return e.jsx(Ie,{value:t,onValueChange:a,className:"-mdt-mb-space-025",children:e.jsx(Re,{type:"underline",hairline:!0,children:s.map(n=>e.jsx(Me,{value:n,children:n},n))})})},u=({label:s,args:t,children:a})=>{const{modal:n,...d}=t,[w,h]=N.useState(!1);return e.jsxs(ke,{open:w,onOpenChange:h,...n===void 0?{}:{modal:n},children:[e.jsx(l,{variant:"outline",onClick:()=>{h(!0)},children:s}),e.jsx(Ce,{layout:"drawer","aria-describedby":void 0,...d,children:a})]})},A=[{title:"Ticket Manager",description:"Oversees ticket queues and SLA compliance"},{title:"HR Manager",description:"Human resources management with employee data access"}],E=["Acme Technologies","Beta Innovations"],k=()=>e.jsx(xe,{children:e.jsx(Se,{children:e.jsx(Te,{})})}),we=({title:s})=>{const{push:t}=p();return e.jsx(l,{variant:"outline",leftIcon:e.jsx(c,{name:"pencil"}),onClick:()=>{t({id:"edit",title:s})},children:"Edit"})},Oe=({id:s,form:t,children:a})=>{const{back:n}=p(),[d,w]=N.useState(null);return Ae(h=>t.dirty?(w(()=>h),!1):!0),e.jsxs(e.Fragment,{children:[e.jsx(m,{children:e.jsx(He,{id:s,onSubmit:t.handleSubmit,children:e.jsx("div",{children:a})})}),e.jsx(B,{start:e.jsx(l,{variant:"ghost",onClick:()=>{n()},children:"Cancel"}),children:e.jsx(l,{type:"submit",form:s,disabled:!t.canSubmit,loading:t.submitting,children:"Save changes"})}),e.jsx(Le,{open:d!==null,onOpenChange:h=>{h||w(null)},title:"Discard unsaved changes?",confirmLabel:"Discard",tone:"destructive",confirmIcon:null,onConfirm:()=>{d==null||d()},children:"The changes on this page have not been saved."})]})},Ve=()=>{const{back:s}=p(),t=je({initialValues:{name:"Helpdesk Access",roles:A.map(a=>a.title),all:!1,orgs:E},rules:{name:{required:"Enter a name for the access profile"},roles:{required:"Pick at least one role"},orgs:{required:a=>a.all?!1:"Pick at least one organization"}},onSubmit:()=>{s({force:!0})}});return e.jsx(Oe,{id:"edit-access-profile",form:t,children:e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-500",children:[e.jsx("p",{className:"mdt-text-size-body mdt-leading-500 mdt-text-neutral-90",children:"Change the name, the roles or the reach. Everyone who holds it sees the change; each holder keeps their own end."}),e.jsx(v,{label:"Access profile name",...t.field("name")}),e.jsx(R,{label:"Select roles to assign",mode:"multiple",showPills:!0,options:A.map(a=>({value:a.title,label:a.title})),...t.field("roles")}),e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-200",children:[e.jsx("span",{className:"mdt-text-size-body mdt-font-medium mdt-text-neutral-90",children:"Organization access *"}),e.jsxs("div",{className:"mdt-flex mdt-items-center mdt-gap-space-300 mdt-text-size-body-large",children:[e.jsx(T,{id:"all-orgs",checked:t.values.all,onCheckedChange:a=>{t.setValue("all",a)}}),e.jsx("label",{htmlFor:"all-orgs",children:"Access to all organizations"})]}),!t.values.all&&e.jsx(R,{"aria-label":"Organizations",mode:"multiple",showPills:!0,options:E.map(a=>({value:a,label:a})),...t.field("orgs")})]})]})})},g={render:s=>e.jsx(u,{label:"Open Helpdesk Access",args:s,children:e.jsxs(P,{root:{id:"view",title:"Access profiles"},children:[e.jsx(k,{}),e.jsxs(o,{id:"view",children:[e.jsxs(ge,{children:[e.jsx(z,{className:"mdt-pb-space-300 mdt-pt-space-500",mark:e.jsx(Ee,{icon:e.jsx(c,{name:"key-round"}),tone:"blue",size:"xl"}),name:"Helpdesk Access",status:e.jsx(y,{tone:"success",dot:!0,size:"sm",children:"Active"}),lines:[["IT Support, Security Team","Teams"],["Created by Natasha Manglore","12 Aug 2026"]],actions:e.jsxs(e.Fragment,{children:[e.jsx(we,{title:"Edit access profile"}),e.jsx(ve,{name:"Helpdesk Access"})]})}),e.jsx(ye,{tabs:["Details","People","Teams"]})]}),e.jsxs(m,{children:[e.jsx(r,{title:"Roles",children:A.map(t=>e.jsx(O,{icon:e.jsx(c,{name:"shield"}),title:t.title,description:t.description},t.title))}),e.jsx(r,{title:"Organizations",children:E.map(t=>e.jsx(O,{icon:e.jsx(c,{name:"building-2"}),title:t,description:"Client organization"},t))})]})]}),e.jsx(o,{id:"edit",children:e.jsx(Ve,{})})]})})},Ne={mark:e.jsx(fe,{name:"Sarah Johnson",size:"xl"}),name:"Sarah Johnson",status:e.jsx(y,{tone:"info",size:"sm",icon:e.jsx(c,{name:"shield"}),children:"Tenant owner"}),lines:[["Human Resources Coordinator","HR Manager"]]},Je=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,_e=()=>{const{back:s}=p(),t=je({initialValues:{fullName:"Sarah Johnson",recovery:"",jobTitle:"Human Resources Coordinator",vip:!1},rules:{fullName:{required:"Enter a full name"},recovery:{validate:a=>Je.test(a)?void 0:"Enter a valid email address"},jobTitle:{required:!0}},onSubmit:()=>new Promise(a=>{setTimeout(()=>{a(),s({force:!0})},800)})});return e.jsxs(Oe,{id:"edit-user",form:t,children:[e.jsx(z,{className:"mdt-mb-space-500",...Ne,mark:e.jsx(fe,{name:"Sarah Johnson",size:"xl",onEdit:()=>{}})}),e.jsxs(r,{title:"User details",children:[e.jsx(i,{label:"Source of truth",children:e.jsx(y,{size:"sm",children:"Manual"})}),e.jsx(i,{label:"Full Name",htmlFor:"fullName",children:e.jsx(v,{...t.field("fullName")})}),e.jsx(i,{label:"Email",htmlFor:"email",children:e.jsx(v,{id:"email",locked:!0,value:"sarah.johnson@company.com",readOnly:!0})}),e.jsx(i,{label:"Recovery email",htmlFor:"recovery",children:e.jsx(v,{placeholder:"Optional",...t.field("recovery")})}),e.jsx(i,{label:"Phone number",children:e.jsx(De,{"aria-label":"Phone number",defaultValue:"+1 (555) 0110",defaultCountry:"US"})}),e.jsx(i,{label:"Job title",htmlFor:"jobTitle",children:e.jsx(v,{...t.field("jobTitle")})}),e.jsx(i,{label:"VIP user",children:e.jsx(T,{"aria-label":"VIP user",checked:t.values.vip,onCheckedChange:a=>{t.setValue("vip",a)}})})]}),e.jsxs(r,{title:"Access details",hint:"Set how long guest users can access your organization",children:[e.jsx(i,{label:"Access started",children:"Apr 1, 2026"}),e.jsx(i,{label:"Access expires on",children:"Permanent"}),e.jsx(O,{title:"Set an account expiry",description:"Off means the account does not expire.",actions:e.jsx(T,{"aria-label":"Set an account expiry"})})]})]})},x={render:s=>e.jsx(u,{label:"Open Sarah Johnson",args:s,children:e.jsxs(P,{root:{id:"view",title:"User management"},children:[e.jsx(k,{}),e.jsxs(o,{id:"view",children:[e.jsxs(ge,{children:[e.jsx(z,{className:"mdt-pb-space-300 mdt-pt-space-500",...Ne,actions:e.jsxs(e.Fragment,{children:[e.jsx(we,{title:"Edit details"}),e.jsx(ve,{name:"Sarah Johnson"})]}),children:e.jsxs("div",{className:"mdt-grid mdt-grid-cols-2 mdt-divide-x mdt-divide-border mdt-rounded-xl mdt-bg-secondary mdt-py-space-300 mdt-text-size-body",children:[e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-100 mdt-px-space-400",children:[e.jsx("span",{className:"mdt-text-neutral-90",children:"Email"}),e.jsx("span",{className:"mdt-font-medium",children:"sarah.johnson@company.com"})]}),e.jsxs("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-100 mdt-px-space-400",children:[e.jsx("span",{className:"mdt-text-neutral-90",children:"Phone number"}),e.jsx("span",{className:"mdt-font-medium",children:"+1 (555) 0110"})]})]})}),e.jsx(ye,{tabs:["About","Access profiles","Teams","Effective Permissions","Sessions"]})]}),e.jsxs(m,{children:[e.jsx(r,{title:"User details",children:e.jsxs(F,{children:[e.jsx(i,{label:"Source of truth",children:e.jsx(y,{size:"sm",children:"Manual"})}),e.jsx(i,{label:"Email",children:"sarah.johnson@company.com"}),e.jsx(i,{label:"Phone number",children:"+1 (555) 0110"}),e.jsx(i,{label:"Access until",children:"Permanent"}),e.jsx(i,{label:"VIP user"})]})}),e.jsx(r,{title:"Additional attributes",children:e.jsxs(F,{children:[e.jsx(i,{label:"Bio"}),e.jsx(i,{label:"Location Area"}),e.jsx(i,{label:"Blood Group"})]})}),e.jsx(r,{title:"Organization access",children:e.jsx("div",{className:"mdt-flex mdt-flex-wrap mdt-gap-space-200",children:["MSP owner organization","Acme Technologies","Beta Innovations","Support Ops India"].map(t=>e.jsx(y,{size:"sm",children:t},t))})})]})]}),e.jsx(o,{id:"edit",children:e.jsx(_e,{})})]})})},C=({id:s,next:t})=>{const{push:a,depth:n,reset:d}=p();return e.jsx(m,{children:e.jsxs(r,{title:`Page ${String(n+1)}`,hint:`id "${s}"`,children:[t!==void 0&&e.jsxs(l,{variant:"outline",onClick:()=>{a({id:t,title:t.charAt(0).toUpperCase()+t.slice(1)})},children:["Open ",t]}),n>0&&e.jsx(l,{variant:"ghost",onClick:d,children:"Back to the first page"})]})})},S={args:{size:"md"},render:s=>e.jsx(u,{label:"Open team",args:s,children:e.jsxs(P,{root:{id:"team",title:"Teams"},children:[e.jsx(k,{}),e.jsx(o,{id:"team",children:e.jsx(C,{id:"team",next:"members"})}),e.jsx(o,{id:"members",children:e.jsx(C,{id:"members",next:"permissions"})}),e.jsx(o,{id:"permissions",children:e.jsx(C,{id:"permissions"})})]})})},Ye=[{id:"crashing",title:"Crashing modules",line:"125 hosts with a crashing module",detail:["Metrics on 40","Logs on 30","Patch on 19"],agents:[["node-32-0029","Retail core"],["edge-36-0071","Retail stores"],["svc-36-0223","Retail stores"]]},{id:"silent",title:"Silent agents",line:"32 agents silent",detail:["18 silent for more than a day","the longest for 47h"],agents:[["edge-32-0030","Retail core"],["db-36-0237","Retail stores"]]},{id:"holding",title:"Holding data",line:"26 agents holding data",detail:["Cannot reach the platform","348,117 events waiting on the hosts"],agents:[["web-32-0617","Retail core"]]}],qe=({onPick:s})=>{const{push:t}=p();return e.jsx(m,{children:e.jsx("div",{className:"mdt-flex mdt-flex-col mdt-gap-space-300",children:Ye.map(a=>e.jsx(O,{icon:e.jsx(c,{name:"tabler-alert-triangle"}),title:a.line,description:a.detail,onClick:()=>{s(a),t({id:"problem",title:a.title})}},a.id))})})},Ge=({problem:s})=>e.jsx(m,{children:e.jsx(r,{title:"Why it is here",hint:s==null?void 0:s.detail.join(" · "),children:s==null?void 0:s.agents.map(([t,a])=>e.jsx(i,{label:t,children:a},t))})}),Pe=()=>{const[s,t]=N.useState(null);return e.jsxs(P,{root:{id:"list",title:"Needs attention"},children:[e.jsx(k,{}),e.jsx(o,{id:"list",children:e.jsx(qe,{onPick:t})}),e.jsx(o,{id:"problem",children:e.jsx(Ge,{problem:s})}),e.jsx(B,{start:e.jsx(be,{asChild:!0,children:e.jsx(l,{variant:"ghost",children:"Close"})})})]})},b={args:{size:"lg",inset:24},render:s=>e.jsx(u,{label:"Open Needs attention",args:s,children:e.jsx(Pe,{})})},j={name:"List to page · on the page",args:{size:"lg",inset:24},render:s=>e.jsx(u,{label:"Open Needs attention",args:s,children:e.jsx(Pe,{})}),play:async({canvasElement:s})=>{await M.click(D(s).getByRole("button",{name:"Open Needs attention"}));const t=D(s.ownerDocument.body);await M.click(await t.findByRole("button",{name:/125 hosts/})),await Ue(await t.findByRole("button",{name:"Back to Needs attention"})).toBeInTheDocument()}},f={args:{size:"md",closeOnOutsideClick:!1},render:s=>e.jsxs(u,{label:"Open drawer",args:s,children:[e.jsx(xe,{children:e.jsx(Se,{children:"Drawer options"})}),e.jsx(m,{children:e.jsxs(r,{title:"This drawer",children:[e.jsx(i,{label:"Width",children:s.width??s.size}),e.jsx(i,{label:"Closes on outside click",children:s.closeOnOutsideClick?"Yes":"No"}),e.jsx(i,{label:"Closes on Escape",children:s.closeOnEscape?"Yes":"No"}),e.jsx(i,{label:"Scrim",children:s.overlay?"On":"Off"}),e.jsx(i,{label:"Page usable beside it",children:s.modal===!1?"Yes":"No"})]})}),e.jsx(B,{start:e.jsx(be,{asChild:!0,children:e.jsx(l,{variant:"ghost",children:"Close"})})})]})};var H,L,U,V,J;g.parameters={...g.parameters,docs:{...(H=g.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: args => <Opener label="Open Helpdesk Access" args={args}>
      <SheetNavigation root={{
      id: 'view',
      title: 'Access profiles'
    }}>
        <NavHeader />
        <SheetPage id="view">
          <SheetBand>
            <SheetIdentity className="mdt-pb-space-300 mdt-pt-space-500" mark={<IconTile icon={<Icon name="key-round" />} tone="blue" size="xl" />} name="Helpdesk Access" status={<Badge tone="success" dot size="sm">
                  Active
                </Badge>} lines={[['IT Support, Security Team', 'Teams'], ['Created by Natasha Manglore', '12 Aug 2026']]} actions={<>
                  <EditButton title="Edit access profile" />
                  <More name="Helpdesk Access" />
                </>} />
            <BandTabs tabs={['Details', 'People', 'Teams']} />
          </SheetBand>
          <SheetBody>
            <SheetSection title="Roles">
              {ROLES.map(r => <ActionCard key={r.title} icon={<Icon name="shield" />} title={r.title} description={r.description} />)}
            </SheetSection>
            <SheetSection title="Organizations">
              {ORGS.map(o => <ActionCard key={o} icon={<Icon name="building-2" />} title={o} description="Client organization" />)}
            </SheetSection>
          </SheetBody>
        </SheetPage>
        <SheetPage id="edit">
          <AccessProfileEdit />
        </SheetPage>
      </SheetNavigation>
    </Opener>
}`,...(U=(L=g.parameters)==null?void 0:L.docs)==null?void 0:U.source},description:{story:`An object drawer whose Edit opens the edit page in place: the header turns into
"Access profiles › Edit access profile", and "Access profiles" brings the record back.`,...(J=(V=g.parameters)==null?void 0:V.docs)==null?void 0:J.description}}};var _,Y,q,G,W;x.parameters={...x.parameters,docs:{...(_=x.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: args => <Opener label="Open Sarah Johnson" args={args}>
      <SheetNavigation root={{
      id: 'view',
      title: 'User management'
    }}>
        <NavHeader />
        <SheetPage id="view">
          <SheetBand>
            <SheetIdentity className="mdt-pb-space-300 mdt-pt-space-500" {...SARAH} actions={<>
                  <EditButton title="Edit details" />
                  <More name="Sarah Johnson" />
                </>}>
              <div className="mdt-grid mdt-grid-cols-2 mdt-divide-x mdt-divide-border mdt-rounded-xl mdt-bg-secondary mdt-py-space-300 mdt-text-size-body">
                <div className="mdt-flex mdt-flex-col mdt-gap-space-100 mdt-px-space-400">
                  <span className="mdt-text-neutral-90">Email</span>
                  <span className="mdt-font-medium">sarah.johnson@company.com</span>
                </div>
                <div className="mdt-flex mdt-flex-col mdt-gap-space-100 mdt-px-space-400">
                  <span className="mdt-text-neutral-90">Phone number</span>
                  <span className="mdt-font-medium">+1 (555) 0110</span>
                </div>
              </div>
            </SheetIdentity>
            <BandTabs tabs={['About', 'Access profiles', 'Teams', 'Effective Permissions', 'Sessions']} />
          </SheetBand>
          <SheetBody>
            <SheetSection title="User details">
              <SheetFields>
                <SheetField label="Source of truth">
                  <Badge size="sm">Manual</Badge>
                </SheetField>
                <SheetField label="Email">sarah.johnson@company.com</SheetField>
                <SheetField label="Phone number">+1 (555) 0110</SheetField>
                <SheetField label="Access until">Permanent</SheetField>
                <SheetField label="VIP user" />
              </SheetFields>
            </SheetSection>
            <SheetSection title="Additional attributes">
              <SheetFields>
                <SheetField label="Bio" />
                <SheetField label="Location Area" />
                <SheetField label="Blood Group" />
              </SheetFields>
            </SheetSection>
            <SheetSection title="Organization access">
              <div className="mdt-flex mdt-flex-wrap mdt-gap-space-200">
                {['MSP owner organization', 'Acme Technologies', 'Beta Innovations', 'Support Ops India'].map(o => <Badge key={o} size="sm">
                    {o}
                  </Badge>)}
              </div>
            </SheetSection>
          </SheetBody>
        </SheetPage>
        <SheetPage id="edit">
          <UserEdit />
        </SheetPage>
      </SheetNavigation>
    </Opener>
}`,...(q=(Y=x.parameters)==null?void 0:Y.docs)==null?void 0:q.source},description:{story:`Reading a record, and editing it in the same drawer: Edit turns the header into
"User management › Edit details". Save stays off until something changes; clear
the full name and it goes off again; type a bad recovery email and Save shows the
message and focuses the field. Change anything and press "User management" in the
trail - the drawer asks before the draft is lost.`,...(W=(G=x.parameters)==null?void 0:G.docs)==null?void 0:W.description}}};var $,K,Q,X,Z;S.parameters={...S.parameters,docs:{...($=S.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    size: 'md'
  },
  render: args => <Opener label="Open team" args={args}>
      <SheetNavigation root={{
      id: 'team',
      title: 'Teams'
    }}>
        <NavHeader />
        <SheetPage id="team">
          <Step id="team" next="members" />
        </SheetPage>
        <SheetPage id="members">
          <Step id="members" next="permissions" />
        </SheetPage>
        <SheetPage id="permissions">
          <Step id="permissions" />
        </SheetPage>
      </SheetNavigation>
    </Opener>
}`,...(Q=(K=S.parameters)==null?void 0:K.docs)==null?void 0:Q.source},description:{story:`Pages are not limited to two: any page can push another, and the trail grows with them -
"Teams › Members › Permissions". Press "Teams" from the third page and the drawer goes
straight back to the first.`,...(Z=(X=S.parameters)==null?void 0:X.docs)==null?void 0:Z.description}}};var ee,te,se,ae,ie;b.parameters={...b.parameters,docs:{...(ee=b.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    inset: 24
  },
  render: args => <Opener label="Open Needs attention" args={args}>
      <NeedsAttention />
    </Opener>
}`,...(se=(te=b.parameters)==null?void 0:te.docs)==null?void 0:se.source},description:{story:`A list whose rows open as pages of the same drawer (the console's Agent Fleet Health
"Needs attention", Pranjal 2026-10-26: "whenever i open the need attention ... it should be
in breadcrumb so that i can come back to view all"): press a problem and the drawer turns
into its page in place, at the same 720, titled "Needs attention › Crashing modules". There
is no back button - "Needs attention" is the way back, underlined under the pointer. Close
stays in the footer on every page. The console's drawer keeps the default 24 inset.`,...(ie=(ae=b.parameters)==null?void 0:ae.docs)==null?void 0:ie.description}}};var ne,re,oe,le,de;j.parameters={...j.parameters,docs:{...(ne=j.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'List to page · on the page',
  args: {
    size: 'lg',
    inset: 24
  },
  render: args => <Opener label="Open Needs attention" args={args}>
      <NeedsAttention />
    </Opener>,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole('button', {
      name: 'Open Needs attention'
    }));
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await body.findByRole('button', {
      name: /125 hosts/
    }));
    await expect(await body.findByRole('button', {
      name: 'Back to Needs attention'
    })).toBeInTheDocument();
  }
}`,...(oe=(re=j.parameters)==null?void 0:re.docs)==null?void 0:oe.source},description:{story:`The same drawer, opened and on a problem's page by a real click each - the trail as it
stands while a page shows. Press "Needs attention" to go back to the list.`,...(de=(le=j.parameters)==null?void 0:le.docs)==null?void 0:de.description}}};var ce,me,he,pe,ue;f.parameters={...f.parameters,docs:{...(ce=f.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  args: {
    size: 'md',
    closeOnOutsideClick: false
  },
  render: args => <Opener label="Open drawer" args={args}>
      <SheetHeader>
        <SheetTitle>Drawer options</SheetTitle>
      </SheetHeader>
      <SheetBody>
        <SheetSection title="This drawer">
          <SheetField label="Width">{args.width ?? args.size}</SheetField>
          <SheetField label="Closes on outside click">
            {args.closeOnOutsideClick ? 'Yes' : 'No'}
          </SheetField>
          <SheetField label="Closes on Escape">{args.closeOnEscape ? 'Yes' : 'No'}</SheetField>
          <SheetField label="Scrim">{args.overlay ? 'On' : 'Off'}</SheetField>
          <SheetField label="Page usable beside it">
            {args.modal === false ? 'Yes' : 'No'}
          </SheetField>
        </SheetSection>
      </SheetBody>
      <SheetFooter start={<SheetClose asChild>
            <Button variant="ghost">Close</Button>
          </SheetClose>} />
    </Opener>
}`,...(he=(me=f.parameters)==null?void 0:me.docs)==null?void 0:he.source},description:{story:"Every option at once - change them in the controls panel and reopen. Turn off\n`closeOnOutsideClick` for a form a stray click would lose, `overlay` and\n`modal` for a panel that sits beside a page still in use.",...(ue=(pe=f.parameters)==null?void 0:pe.docs)==null?void 0:ue.description}}};const rs=["ObjectDrawer","ProfileDrawer","NestedPages","ListToPage","ListToPageOpen","ClosingOptions"];export{f as ClosingOptions,b as ListToPage,j as ListToPageOpen,S as NestedPages,g as ObjectDrawer,x as ProfileDrawer,rs as __namedExportsOrder,ns as default};
//# sourceMappingURL=Drawer.stories-B6kt-g6h.js.map
