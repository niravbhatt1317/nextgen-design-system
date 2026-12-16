import{j as t}from"./iframe-DfNQ335C.js";import{S as m,a as pt}from"./ScrollArea-CN60Zczt.js";import{S as ut}from"./Separator-Dr-XMtM9.js";import"./preload-helper-Dp1pzeXC.js";import"./index-GE-awN2w.js";import"./index-BwkPAj7T.js";import"./index-CTg4LNiJ.js";import"./index-CQxU8L6_.js";import"./index-xeuzlzU6.js";import"./index-C-JuIYVB.js";import"./index-uVPvxI0x.js";import"./index-BIt8nIIn.js";import"./index-BdQq_4o_.js";import"./index-Cj8zYv2B.js";import"./index-BcJHAMNV.js";const Ct={title:"Components/ScrollArea",component:m,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Augments native scroll functionality for custom, cross-browser styling. Built on top of Radix UI ScrollArea."}},controls:{exclude:["class"]}},argTypes:{className:{control:"text",description:"Additional CSS classes to apply",table:{type:{summary:"string"}}},orientation:{control:"select",options:["vertical","horizontal","both"],description:"Scrollbar orientation",table:{defaultValue:{summary:"vertical"}}},type:{control:"select",options:["auto","always","scroll","hover"],description:"Scrollbar visibility behavior",table:{defaultValue:{summary:"hover"}}}}},gt=Array.from({length:50}).map((s,e,d)=>`v1.2.0-beta.${String(d.length-e)}`),r={render:()=>t.jsx(m,{className:"mdt-h-72 mdt-w-48 mdt-rounded-md mdt-border mdt-border-border",children:t.jsxs("div",{className:"mdt-p-4",children:[t.jsx("h4",{className:"mdt-mb-4 mdt-text-sm mdt-font-medium mdt-leading-none",children:"Tags"}),gt.map(s=>t.jsxs("div",{children:[t.jsx("div",{className:"mdt-text-sm",children:s}),t.jsx(ut,{className:"mdt-my-2"})]},s))]})})},a={render:()=>t.jsxs(m,{className:"mdt-w-96 mdt-whitespace-nowrap mdt-rounded-md mdt-border mdt-border-border",children:[t.jsx("div",{className:"mdt-flex mdt-w-max mdt-space-x-4 mdt-p-4",children:Array.from({length:20}).map((s,e)=>t.jsxs("figure",{className:"mdt-shrink-0",children:[t.jsx("div",{className:"mdt-flex mdt-h-24 mdt-w-36 mdt-items-center mdt-justify-center mdt-overflow-hidden mdt-rounded-md mdt-bg-muted",children:t.jsx("span",{className:"mdt-text-xl mdt-font-semibold mdt-text-foreground",children:e+1})}),t.jsxs("figcaption",{className:"mdt-pt-2 mdt-text-xs mdt-text-muted-foreground",children:["Photo by Artist ",e+1]})]},`photo-${String(e)}`))}),t.jsx(pt,{orientation:"horizontal"})]})},i={render:()=>t.jsx(m,{className:"mdt-h-72 mdt-w-96 mdt-rounded-md mdt-border mdt-border-border",orientation:"both",children:t.jsxs("div",{className:"mdt-w-[600px] mdt-p-4",children:[t.jsx("h4",{className:"mdt-mb-4 mdt-text-sm mdt-font-medium mdt-leading-none",children:"Wide & Tall Content"}),t.jsx("div",{className:"mdt-space-y-4",children:Array.from({length:30}).map((s,e)=>t.jsx("div",{className:"mdt-flex mdt-space-x-4",children:Array.from({length:5}).map((d,x)=>t.jsx("div",{className:"mdt-flex mdt-h-12 mdt-w-24 mdt-shrink-0 mdt-items-center mdt-justify-center mdt-rounded mdt-bg-muted",children:t.jsxs("span",{className:"mdt-text-xs mdt-text-foreground",children:[e+1,"-",x+1]})},`cell-${String(e)}-${String(x)}`))},`row-${String(e)}`))})]})})},o={render:()=>t.jsx(m,{type:"always",className:"mdt-h-72 mdt-w-48 mdt-rounded-md mdt-border mdt-border-border",children:t.jsxs("div",{className:"mdt-p-4",children:[t.jsx("h4",{className:"mdt-mb-4 mdt-text-sm mdt-font-medium mdt-leading-none",children:"Always Visible"}),Array.from({length:30}).map((s,e)=>t.jsxs("div",{children:[t.jsxs("div",{className:"mdt-text-sm",children:["Item ",e+1]}),t.jsx(ut,{className:"mdt-my-2"})]},`item-${String(e)}`))]})})},n={render:()=>{const s=[{id:1,sender:"Alice",message:"Hey, how are you?",time:"10:00 AM",isMe:!1},{id:2,sender:"Me",message:"I'm doing great, thanks!",time:"10:01 AM",isMe:!0},{id:3,sender:"Alice",message:"Did you see the new design specs?",time:"10:02 AM",isMe:!1},{id:4,sender:"Me",message:"Yes, they look amazing! Great work on the UI.",time:"10:03 AM",isMe:!0},{id:5,sender:"Alice",message:"Thanks! I spent a lot of time on the details.",time:"10:05 AM",isMe:!1},{id:6,sender:"Me",message:"It really shows. The color palette is perfect.",time:"10:06 AM",isMe:!0},{id:7,sender:"Alice",message:"Let's schedule a meeting to discuss implementation.",time:"10:08 AM",isMe:!1},{id:8,sender:"Me",message:"Sounds good! How about 2 PM?",time:"10:09 AM",isMe:!0},{id:9,sender:"Alice",message:"Perfect, see you then!",time:"10:10 AM",isMe:!1},{id:10,sender:"Me",message:"Great, I'll send a calendar invite.",time:"10:11 AM",isMe:!0},{id:11,sender:"Alice",message:"By the way, have you checked the latest analytics?",time:"10:15 AM",isMe:!1},{id:12,sender:"Me",message:"Not yet, anything interesting?",time:"10:16 AM",isMe:!0},{id:13,sender:"Alice",message:"User engagement is up 25% this month!",time:"10:17 AM",isMe:!1},{id:14,sender:"Me",message:"That's fantastic news!",time:"10:18 AM",isMe:!0}];return t.jsxs("div",{className:"mdt-w-80 mdt-rounded-lg mdt-border mdt-border-border mdt-bg-background",children:[t.jsxs("div",{className:"mdt-border-b mdt-border-border mdt-p-3",children:[t.jsx("h4",{className:"mdt-font-semibold",children:"Chat with Alice"}),t.jsx("p",{className:"mdt-text-xs mdt-text-muted-foreground",children:"Online"})]}),t.jsx(m,{className:"mdt-h-80",children:t.jsx("div",{className:"mdt-space-y-4 mdt-p-4",children:s.map(e=>t.jsx("div",{className:`mdt-flex ${e.isMe?"mdt-justify-end":"mdt-justify-start"}`,children:t.jsxs("div",{className:`mdt-max-w-[70%] mdt-rounded-lg mdt-px-3 mdt-py-2 ${e.isMe?"mdt-bg-primary mdt-text-primary-foreground":"mdt-bg-muted mdt-text-foreground"}`,children:[t.jsx("p",{className:"mdt-text-sm",children:e.message}),t.jsx("p",{className:`mdt-mt-1 mdt-text-xs ${e.isMe?"mdt-text-primary-foreground/70":"mdt-text-muted-foreground"}`,children:e.time})]})},e.id))})})]})}},l={render:()=>{const s=[{section:"Getting Started",items:["Introduction","Installation","Quick Start"]},{section:"Components",items:["Button","Input","Select","Checkbox","Radio","Switch","Tabs","Dialog","Popover","Tooltip"]},{section:"Layout",items:["Container","Grid","Flex","Stack","Separator","ScrollArea","Resizable"]},{section:"Forms",items:["Form","FormField","FormLabel","FormMessage","Validation"]},{section:"Advanced",items:["Theming","Dark Mode","Customization","TypeScript","Testing"]}];return t.jsx(m,{className:"mdt-h-80 mdt-w-64 mdt-rounded-md mdt-border mdt-border-border mdt-bg-background",children:t.jsx("div",{className:"mdt-p-4",children:s.map(e=>t.jsxs("div",{className:"mdt-mb-4",children:[t.jsx("h4",{className:"mdt-mb-2 mdt-text-sm mdt-font-semibold mdt-text-foreground",children:e.section}),t.jsx("div",{className:"mdt-space-y-1",children:e.items.map(d=>t.jsx("div",{className:"mdt-cursor-pointer mdt-rounded-md mdt-px-2 mdt-py-1.5 mdt-text-sm mdt-text-muted-foreground hover:mdt-bg-muted hover:mdt-text-foreground",children:d},d))})]},e.section))})})}},c={render:()=>t.jsx(m,{className:"mdt-h-64 mdt-w-96 mdt-rounded-lg mdt-border mdt-border-border mdt-bg-zinc-950",children:t.jsx("div",{className:"mdt-p-4 mdt-font-mono mdt-text-sm",children:t.jsx("pre",{className:"mdt-text-zinc-100",children:`import { ScrollArea } from '@/components';

function App() {
  const items = Array.from({ length: 50 })
    .map((_, i) => \`Item \${i + 1}\`);

  return (
    <ScrollArea className="h-72 w-48">
      <div className="p-4">
        {items.map((item) => (
          <div key={item} className="py-2">
            {item}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

export default App;`})})})},p={render:()=>{const s=[{title:"Project Alpha",description:"A revolutionary new approach to data processing",status:"Active"},{title:"Project Beta",description:"Machine learning pipeline optimization",status:"In Progress"},{title:"Project Gamma",description:"Real-time analytics dashboard",status:"Completed"},{title:"Project Delta",description:"Cloud infrastructure migration",status:"Planning"},{title:"Project Epsilon",description:"Mobile app redesign initiative",status:"Active"},{title:"Project Zeta",description:"Security audit and improvements",status:"In Progress"},{title:"Project Eta",description:"Performance optimization sprint",status:"Completed"},{title:"Project Theta",description:"API versioning and documentation",status:"Planning"}],e={Active:"mdt-bg-success mdt-text-success-foreground","In Progress":"mdt-bg-warning mdt-text-warning-foreground",Completed:"mdt-bg-primary mdt-text-primary-foreground",Planning:"mdt-bg-muted mdt-text-muted-foreground"};return t.jsx(m,{className:"mdt-h-80 mdt-w-80",children:t.jsx("div",{className:"mdt-space-y-3 mdt-pr-4",children:s.map(d=>t.jsxs("div",{className:"mdt-rounded-lg mdt-border mdt-border-border mdt-bg-background mdt-p-4",children:[t.jsxs("div",{className:"mdt-flex mdt-items-start mdt-justify-between",children:[t.jsx("h4",{className:"mdt-font-semibold",children:d.title}),t.jsx("span",{className:`mdt-rounded-full mdt-px-2 mdt-py-0.5 mdt-text-xs ${e[d.status]??""}`,children:d.status})]}),t.jsx("p",{className:"mdt-mt-2 mdt-text-sm mdt-text-muted-foreground",children:d.description})]},d.title))})})}},u={render:()=>{const s=Array.from({length:10}).map((e,d)=>({id:d+1,title:`Image ${String(d+1)}`,aspectRatio:d%2===0?"portrait":"landscape"}));return t.jsxs(m,{className:"mdt-w-full mdt-max-w-2xl mdt-rounded-lg mdt-border mdt-border-border mdt-bg-background",children:[t.jsx("div",{className:"mdt-flex mdt-gap-4 mdt-p-4",children:s.map(e=>t.jsxs("div",{className:`mdt-shrink-0 ${e.aspectRatio==="portrait"?"mdt-w-32":"mdt-w-48"}`,children:[t.jsx("div",{className:`mdt-flex mdt-items-center mdt-justify-center mdt-rounded-lg mdt-bg-gradient-to-br mdt-from-primary/20 mdt-to-primary/5 ${e.aspectRatio==="portrait"?"mdt-h-48":"mdt-h-32"}`,children:t.jsx("span",{className:"mdt-text-2xl mdt-font-bold mdt-text-primary",children:e.id})}),t.jsx("p",{className:"mdt-mt-2 mdt-text-center mdt-text-sm mdt-text-muted-foreground",children:e.title})]},e.id))}),t.jsx(pt,{orientation:"horizontal"})]})}},g={render:()=>{const s=Array.from({length:20}).map((e,d)=>({id:d+1,name:`User ${String(d+1)}`,email:`user${String(d+1)}@example.com`,role:["Admin","Editor","Viewer"][d%3],status:["Active","Inactive","Pending"][d%3]}));return t.jsx(m,{className:"mdt-h-80 mdt-w-full mdt-max-w-lg mdt-rounded-lg mdt-border mdt-border-border",children:t.jsxs("table",{className:"mdt-w-full",children:[t.jsx("thead",{className:"mdt-sticky mdt-top-0 mdt-bg-muted",children:t.jsxs("tr",{children:[t.jsx("th",{className:"mdt-px-4 mdt-py-3 mdt-text-left mdt-text-sm mdt-font-medium",children:"ID"}),t.jsx("th",{className:"mdt-px-4 mdt-py-3 mdt-text-left mdt-text-sm mdt-font-medium",children:"Name"}),t.jsx("th",{className:"mdt-px-4 mdt-py-3 mdt-text-left mdt-text-sm mdt-font-medium",children:"Role"}),t.jsx("th",{className:"mdt-px-4 mdt-py-3 mdt-text-left mdt-text-sm mdt-font-medium",children:"Status"})]})}),t.jsx("tbody",{children:s.map(e=>t.jsxs("tr",{className:"mdt-border-t mdt-border-border",children:[t.jsx("td",{className:"mdt-px-4 mdt-py-3 mdt-text-sm",children:e.id}),t.jsx("td",{className:"mdt-px-4 mdt-py-3 mdt-text-sm",children:e.name}),t.jsx("td",{className:"mdt-px-4 mdt-py-3 mdt-text-sm",children:e.role}),t.jsx("td",{className:"mdt-px-4 mdt-py-3 mdt-text-sm",children:t.jsx("span",{className:`mdt-rounded-full mdt-px-2 mdt-py-0.5 mdt-text-xs ${e.status==="Active"?"mdt-bg-green-80 mdt-text-white":e.status==="Inactive"?"mdt-bg-red-80 mdt-text-white":"mdt-bg-orange-80 mdt-text-white"}`,children:e.status})})]},e.id))})]})})}};var h,b,f,y,N;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <ScrollArea className="mdt-h-72 mdt-w-48 mdt-rounded-md mdt-border mdt-border-border">
      <div className="mdt-p-4">
        <h4 className="mdt-mb-4 mdt-text-sm mdt-font-medium mdt-leading-none">Tags</h4>
        {tags.map(tag => <div key={tag}>
            <div className="mdt-text-sm">{tag}</div>
            <Separator className="mdt-my-2" />
          </div>)}
      </div>
    </ScrollArea>
}`,...(f=(b=r.parameters)==null?void 0:b.docs)==null?void 0:f.source},description:{story:"Default vertical scroll area with a list of items.",...(N=(y=r.parameters)==null?void 0:y.docs)==null?void 0:N.description}}};var v,A,j,w,S;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <ScrollArea className="mdt-w-96 mdt-whitespace-nowrap mdt-rounded-md mdt-border mdt-border-border">
      <div className="mdt-flex mdt-w-max mdt-space-x-4 mdt-p-4">
        {Array.from({
        length: 20
      }).map((_, i) => <figure key={\`photo-\${String(i)}\`} className="mdt-shrink-0">
            <div className="mdt-flex mdt-h-24 mdt-w-36 mdt-items-center mdt-justify-center mdt-overflow-hidden mdt-rounded-md mdt-bg-muted">
              <span className="mdt-text-xl mdt-font-semibold mdt-text-foreground">{i + 1}</span>
            </div>
            <figcaption className="mdt-pt-2 mdt-text-xs mdt-text-muted-foreground">
              Photo by Artist {i + 1}
            </figcaption>
          </figure>)}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
}`,...(j=(A=a.parameters)==null?void 0:A.docs)==null?void 0:j.source},description:{story:"Horizontal scroll area for wide content.",...(S=(w=a.parameters)==null?void 0:w.docs)==null?void 0:S.description}}};var M,k,I,P,C;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => <ScrollArea className="mdt-h-72 mdt-w-96 mdt-rounded-md mdt-border mdt-border-border" orientation="both">
      <div className="mdt-w-[600px] mdt-p-4">
        <h4 className="mdt-mb-4 mdt-text-sm mdt-font-medium mdt-leading-none">
          Wide & Tall Content
        </h4>
        <div className="mdt-space-y-4">
          {Array.from({
          length: 30
        }).map((_, i) => <div key={\`row-\${String(i)}\`} className="mdt-flex mdt-space-x-4">
              {Array.from({
            length: 5
          }).map((_, j) => <div key={\`cell-\${String(i)}-\${String(j)}\`} className="mdt-flex mdt-h-12 mdt-w-24 mdt-shrink-0 mdt-items-center mdt-justify-center mdt-rounded mdt-bg-muted">
                  <span className="mdt-text-xs mdt-text-foreground">
                    {i + 1}-{j + 1}
                  </span>
                </div>)}
            </div>)}
        </div>
      </div>
    </ScrollArea>
}`,...(I=(k=i.parameters)==null?void 0:k.docs)==null?void 0:I.source},description:{story:"Both vertical and horizontal scrolling.",...(C=(P=i.parameters)==null?void 0:P.docs)==null?void 0:C.description}}};var $,T,z,R,_;o.parameters={...o.parameters,docs:{...($=o.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => <ScrollArea type="always" className="mdt-h-72 mdt-w-48 mdt-rounded-md mdt-border mdt-border-border">
      <div className="mdt-p-4">
        <h4 className="mdt-mb-4 mdt-text-sm mdt-font-medium mdt-leading-none">Always Visible</h4>
        {Array.from({
        length: 30
      }).map((_, i) => <div key={\`item-\${String(i)}\`}>
            <div className="mdt-text-sm">Item {i + 1}</div>
            <Separator className="mdt-my-2" />
          </div>)}
      </div>
    </ScrollArea>
}`,...(z=(T=o.parameters)==null?void 0:T.docs)==null?void 0:z.source},description:{story:"Always visible scrollbars.",...(_=(R=o.parameters)==null?void 0:R.docs)==null?void 0:_.description}}};var B,D,F,G,L;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => {
    const messages = [{
      id: 1,
      sender: 'Alice',
      message: 'Hey, how are you?',
      time: '10:00 AM',
      isMe: false
    }, {
      id: 2,
      sender: 'Me',
      message: "I'm doing great, thanks!",
      time: '10:01 AM',
      isMe: true
    }, {
      id: 3,
      sender: 'Alice',
      message: 'Did you see the new design specs?',
      time: '10:02 AM',
      isMe: false
    }, {
      id: 4,
      sender: 'Me',
      message: 'Yes, they look amazing! Great work on the UI.',
      time: '10:03 AM',
      isMe: true
    }, {
      id: 5,
      sender: 'Alice',
      message: 'Thanks! I spent a lot of time on the details.',
      time: '10:05 AM',
      isMe: false
    }, {
      id: 6,
      sender: 'Me',
      message: 'It really shows. The color palette is perfect.',
      time: '10:06 AM',
      isMe: true
    }, {
      id: 7,
      sender: 'Alice',
      message: "Let's schedule a meeting to discuss implementation.",
      time: '10:08 AM',
      isMe: false
    }, {
      id: 8,
      sender: 'Me',
      message: 'Sounds good! How about 2 PM?',
      time: '10:09 AM',
      isMe: true
    }, {
      id: 9,
      sender: 'Alice',
      message: 'Perfect, see you then!',
      time: '10:10 AM',
      isMe: false
    }, {
      id: 10,
      sender: 'Me',
      message: "Great, I'll send a calendar invite.",
      time: '10:11 AM',
      isMe: true
    }, {
      id: 11,
      sender: 'Alice',
      message: 'By the way, have you checked the latest analytics?',
      time: '10:15 AM',
      isMe: false
    }, {
      id: 12,
      sender: 'Me',
      message: 'Not yet, anything interesting?',
      time: '10:16 AM',
      isMe: true
    }, {
      id: 13,
      sender: 'Alice',
      message: 'User engagement is up 25% this month!',
      time: '10:17 AM',
      isMe: false
    }, {
      id: 14,
      sender: 'Me',
      message: "That's fantastic news!",
      time: '10:18 AM',
      isMe: true
    }];
    return <div className="mdt-w-80 mdt-rounded-lg mdt-border mdt-border-border mdt-bg-background">
        <div className="mdt-border-b mdt-border-border mdt-p-3">
          <h4 className="mdt-font-semibold">Chat with Alice</h4>
          <p className="mdt-text-xs mdt-text-muted-foreground">Online</p>
        </div>
        <ScrollArea className="mdt-h-80">
          <div className="mdt-space-y-4 mdt-p-4">
            {messages.map(msg => <div key={msg.id} className={\`mdt-flex \${msg.isMe ? 'mdt-justify-end' : 'mdt-justify-start'}\`}>
                <div className={\`mdt-max-w-[70%] mdt-rounded-lg mdt-px-3 mdt-py-2 \${msg.isMe ? 'mdt-bg-primary mdt-text-primary-foreground' : 'mdt-bg-muted mdt-text-foreground'}\`}>
                  <p className="mdt-text-sm">{msg.message}</p>
                  <p className={\`mdt-mt-1 mdt-text-xs \${msg.isMe ? 'mdt-text-primary-foreground/70' : 'mdt-text-muted-foreground'}\`}>
                    {msg.time}
                  </p>
                </div>
              </div>)}
          </div>
        </ScrollArea>
      </div>;
  }
}`,...(F=(D=n.parameters)==null?void 0:D.docs)==null?void 0:F.source},description:{story:"Scroll area with chat messages example.",...(L=(G=n.parameters)==null?void 0:G.docs)==null?void 0:L.description}}};var V,E,H,U,W;l.parameters={...l.parameters,docs:{...(V=l.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => {
    const menuItems = [{
      section: 'Getting Started',
      items: ['Introduction', 'Installation', 'Quick Start']
    }, {
      section: 'Components',
      items: ['Button', 'Input', 'Select', 'Checkbox', 'Radio', 'Switch', 'Tabs', 'Dialog', 'Popover', 'Tooltip']
    }, {
      section: 'Layout',
      items: ['Container', 'Grid', 'Flex', 'Stack', 'Separator', 'ScrollArea', 'Resizable']
    }, {
      section: 'Forms',
      items: ['Form', 'FormField', 'FormLabel', 'FormMessage', 'Validation']
    }, {
      section: 'Advanced',
      items: ['Theming', 'Dark Mode', 'Customization', 'TypeScript', 'Testing']
    }];
    return <ScrollArea className="mdt-h-80 mdt-w-64 mdt-rounded-md mdt-border mdt-border-border mdt-bg-background">
        <div className="mdt-p-4">
          {menuItems.map(menu => <div key={menu.section} className="mdt-mb-4">
              <h4 className="mdt-mb-2 mdt-text-sm mdt-font-semibold mdt-text-foreground">
                {menu.section}
              </h4>
              <div className="mdt-space-y-1">
                {menu.items.map(item => <div key={item} className="mdt-cursor-pointer mdt-rounded-md mdt-px-2 mdt-py-1.5 mdt-text-sm mdt-text-muted-foreground hover:mdt-bg-muted hover:mdt-text-foreground">
                    {item}
                  </div>)}
              </div>
            </div>)}
        </div>
      </ScrollArea>;
  }
}`,...(H=(E=l.parameters)==null?void 0:E.docs)==null?void 0:H.source},description:{story:"Scroll area with a menu list.",...(W=(U=l.parameters)==null?void 0:U.docs)==null?void 0:W.description}}};var O,Q,Y,Z,q;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <ScrollArea className="mdt-h-64 mdt-w-96 mdt-rounded-lg mdt-border mdt-border-border mdt-bg-zinc-950">
      <div className="mdt-p-4 mdt-font-mono mdt-text-sm">
        <pre className="mdt-text-zinc-100">
          {\`import { ScrollArea } from '@/components';

function App() {
  const items = Array.from({ length: 50 })
    .map((_, i) => \\\`Item \\\${i + 1}\\\`);

  return (
    <ScrollArea className="h-72 w-48">
      <div className="p-4">
        {items.map((item) => (
          <div key={item} className="py-2">
            {item}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

export default App;\`}
        </pre>
      </div>
    </ScrollArea>
}`,...(Y=(Q=c.parameters)==null?void 0:Q.docs)==null?void 0:Y.source},description:{story:"Code block with scroll.",...(q=(Z=c.parameters)==null?void 0:Z.docs)==null?void 0:q.description}}};var J,K,X,tt,et;p.parameters={...p.parameters,docs:{...(J=p.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => {
    const cards = [{
      title: 'Project Alpha',
      description: 'A revolutionary new approach to data processing',
      status: 'Active'
    }, {
      title: 'Project Beta',
      description: 'Machine learning pipeline optimization',
      status: 'In Progress'
    }, {
      title: 'Project Gamma',
      description: 'Real-time analytics dashboard',
      status: 'Completed'
    }, {
      title: 'Project Delta',
      description: 'Cloud infrastructure migration',
      status: 'Planning'
    }, {
      title: 'Project Epsilon',
      description: 'Mobile app redesign initiative',
      status: 'Active'
    }, {
      title: 'Project Zeta',
      description: 'Security audit and improvements',
      status: 'In Progress'
    }, {
      title: 'Project Eta',
      description: 'Performance optimization sprint',
      status: 'Completed'
    }, {
      title: 'Project Theta',
      description: 'API versioning and documentation',
      status: 'Planning'
    }];
    const statusColors: Record<string, string> = {
      Active: 'mdt-bg-success mdt-text-success-foreground',
      'In Progress': 'mdt-bg-warning mdt-text-warning-foreground',
      Completed: 'mdt-bg-primary mdt-text-primary-foreground',
      Planning: 'mdt-bg-muted mdt-text-muted-foreground'
    };
    return <ScrollArea className="mdt-h-80 mdt-w-80">
        <div className="mdt-space-y-3 mdt-pr-4">
          {cards.map(card => <div key={card.title} className="mdt-rounded-lg mdt-border mdt-border-border mdt-bg-background mdt-p-4">
              <div className="mdt-flex mdt-items-start mdt-justify-between">
                <h4 className="mdt-font-semibold">{card.title}</h4>
                <span className={\`mdt-rounded-full mdt-px-2 mdt-py-0.5 mdt-text-xs \${statusColors[card.status] ?? ''}\`}>
                  {card.status}
                </span>
              </div>
              <p className="mdt-mt-2 mdt-text-sm mdt-text-muted-foreground">{card.description}</p>
            </div>)}
        </div>
      </ScrollArea>;
  }
}`,...(X=(K=p.parameters)==null?void 0:K.docs)==null?void 0:X.source},description:{story:"Card list with scroll.",...(et=(tt=p.parameters)==null?void 0:tt.docs)==null?void 0:et.description}}};var dt,st,mt,rt,at;u.parameters={...u.parameters,docs:{...(dt=u.parameters)==null?void 0:dt.docs,source:{originalSource:`{
  render: () => {
    const images = Array.from({
      length: 10
    }).map((_, i) => ({
      id: i + 1,
      title: \`Image \${String(i + 1)}\`,
      aspectRatio: i % 2 === 0 ? 'portrait' : 'landscape'
    }));
    return <ScrollArea className="mdt-w-full mdt-max-w-2xl mdt-rounded-lg mdt-border mdt-border-border mdt-bg-background">
        <div className="mdt-flex mdt-gap-4 mdt-p-4">
          {images.map(image => <div key={image.id} className={\`mdt-shrink-0 \${image.aspectRatio === 'portrait' ? 'mdt-w-32' : 'mdt-w-48'}\`}>
              <div className={\`mdt-flex mdt-items-center mdt-justify-center mdt-rounded-lg mdt-bg-gradient-to-br mdt-from-primary/20 mdt-to-primary/5 \${image.aspectRatio === 'portrait' ? 'mdt-h-48' : 'mdt-h-32'}\`}>
                <span className="mdt-text-2xl mdt-font-bold mdt-text-primary">{image.id}</span>
              </div>
              <p className="mdt-mt-2 mdt-text-center mdt-text-sm mdt-text-muted-foreground">
                {image.title}
              </p>
            </div>)}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>;
  }
}`,...(mt=(st=u.parameters)==null?void 0:st.docs)==null?void 0:mt.source},description:{story:"Image gallery with horizontal scroll.",...(at=(rt=u.parameters)==null?void 0:rt.docs)==null?void 0:at.description}}};var it,ot,nt,lt,ct;g.parameters={...g.parameters,docs:{...(it=g.parameters)==null?void 0:it.docs,source:{originalSource:`{
  render: () => {
    const data = Array.from({
      length: 20
    }).map((_, i) => ({
      id: i + 1,
      name: \`User \${String(i + 1)}\`,
      email: \`user\${String(i + 1)}@example.com\`,
      role: ['Admin', 'Editor', 'Viewer'][i % 3],
      status: ['Active', 'Inactive', 'Pending'][i % 3]
    }));
    return <ScrollArea className="mdt-h-80 mdt-w-full mdt-max-w-lg mdt-rounded-lg mdt-border mdt-border-border">
        <table className="mdt-w-full">
          <thead className="mdt-sticky mdt-top-0 mdt-bg-muted">
            <tr>
              <th className="mdt-px-4 mdt-py-3 mdt-text-left mdt-text-sm mdt-font-medium">ID</th>
              <th className="mdt-px-4 mdt-py-3 mdt-text-left mdt-text-sm mdt-font-medium">Name</th>
              <th className="mdt-px-4 mdt-py-3 mdt-text-left mdt-text-sm mdt-font-medium">Role</th>
              <th className="mdt-px-4 mdt-py-3 mdt-text-left mdt-text-sm mdt-font-medium">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map(row => <tr key={row.id} className="mdt-border-t mdt-border-border">
                <td className="mdt-px-4 mdt-py-3 mdt-text-sm">{row.id}</td>
                <td className="mdt-px-4 mdt-py-3 mdt-text-sm">{row.name}</td>
                <td className="mdt-px-4 mdt-py-3 mdt-text-sm">{row.role}</td>
                <td className="mdt-px-4 mdt-py-3 mdt-text-sm">
                  <span className={\`mdt-rounded-full mdt-px-2 mdt-py-0.5 mdt-text-xs \${row.status === 'Active' ? 'mdt-bg-green-80 mdt-text-white' : row.status === 'Inactive' ? 'mdt-bg-red-80 mdt-text-white' : 'mdt-bg-orange-80 mdt-text-white'}\`}>
                    {row.status}
                  </span>
                </td>
              </tr>)}
          </tbody>
        </table>
      </ScrollArea>;
  }
}`,...(nt=(ot=g.parameters)==null?void 0:ot.docs)==null?void 0:nt.source},description:{story:"Table with scroll.",...(ct=(lt=g.parameters)==null?void 0:lt.docs)==null?void 0:ct.description}}};const $t=["Default","Horizontal","BothDirections","AlwaysVisible","ChatMessages","MenuList","CodeBlock","CardList","ImageGallery","TableWithScroll"];export{o as AlwaysVisible,i as BothDirections,p as CardList,n as ChatMessages,c as CodeBlock,r as Default,a as Horizontal,u as ImageGallery,l as MenuList,g as TableWithScroll,$t as __namedExportsOrder,Ct as default};
//# sourceMappingURL=ScrollArea.stories-CBrPvRj4.js.map
