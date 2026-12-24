import{j as e,r as Q}from"./iframe-DDTUdGha.js";import{c as X}from"./index-BARkj9Z8.js";import{D as I,f as Z}from"./DatePicker-DKqBZfgM.js";import{p as ee}from"./Popover-y1lgffuH.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C6xV686X.js";import"./Button-DcO1N0yq.js";import"./index-DXAUsCas.js";import"./icon-at-drawn-size-CHRjOIVq.js";import"./Icon-BnwOhrHh.js";import"./DropdownMenu-C8KXDT-6.js";import"./index-B4FFB9Bo.js";import"./index-LCTyd5pO.js";import"./index-DgbFg-uC.js";import"./index-O2BJnd2W.js";import"./index-CMwAfWiO.js";import"./index-DRcn6ShU.js";import"./index-BIxx8gEh.js";import"./index-DVFTPrbD.js";import"./index-CKm_K-mN.js";import"./index-D5pA1dxn.js";import"./index-sVRLYPnn.js";import"./index-DASwAV5U.js";import"./index-B-7wHFm_.js";import"./index-B_UZgAc3.js";import"./index-VpPTQgnp.js";import"./index-jncAcSUh.js";import"./picked-row-BGnBNViw.js";import"./index-CCVJpmGh.js";import"./Input-DBXEgCd5.js";import"./RequiredMark-Bt3Dmx-7.js";import"./Checkbox-ccI9O__t.js";import"./index-BHE93BdW.js";const{userEvent:d,within:h}=__STORYBOOK_MODULE_TEST__,Le={title:"New Components/DatePicker",component:I,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:'The calendar, 300 wide: the month title between two ghost chevrons (28, a hover fill only). The title is a button - "October 2026 ⌄" opens the months (3 × 4, 36 boxes, 8 / 12 apart, arrows step a year); "2026" opens twenty years (4 × 5, 36 boxes, arrows step twenty); "2020 – 2039" is not a button. Days 36 × 36, 8 between rows, every number in the secondary ink (neutral-90), the neighbouring months faint, today / this month / this year a thin neutral-40 outline, the pick the info badge\'s pale blue under its blue ink at 600 with no outline, the hover the overlay hover (neutral-10 in light, a step above the panel in dark). `withTime` - a developer setting, never a switch people see - adds the 184-wide time column: the picked day ("Tue, 13 Oct", 14 / 600) over "Local time · 24-hour" (12, faint), then a time every `timeStep` minutes (default 30), rows 32, 2 apart. Everything is a draft until Apply (primary, sm); Reset (ghost, sm) empties it; Apply stays off until a day (and a time) is picked. The size never changes between levels. The value is "YYYY-MM-DD", or "YYYY-MM-DDTHH:mm" with `withTime`. `onClear` / `onDone` from the older Clear / Done footer still work: `onClear` fires on Reset and makes the picker clearable; `onDone` fires after Apply.'}}},decorators:[t=>e.jsx("div",{className:X(ee,"mdt-rounded-xl"),children:e.jsx(t,{})})]};function o({initial:t,...a}){const[p,J]=Q.useState(t??"");return e.jsxs("div",{children:[e.jsx(I,{...a,value:p,onChange:J}),e.jsxs("p",{className:"mdt-m-space-0 mdt-border-0 mdt-border-t mdt-border-solid mdt-border-neutral-30 mdt-px-space-400 mdt-py-space-200 mdt-text-size-body-small mdt-text-faint",children:["Saved: ",p?`${p} - "${Z(p)}"`:"nothing yet"]})]})}const r={name:"Date",render:()=>e.jsx(o,{initial:"2026-10-13"})},s={name:"Date & time",render:()=>e.jsx(o,{withTime:!0,initial:"2026-10-13T14:30"})},n={render:()=>e.jsx(o,{})},i={name:"With min / max",render:()=>e.jsx(o,{initial:"2026-10-12",min:"2026-10-05",max:"2026-11-20"})},m={name:"Month level",render:()=>e.jsx(o,{initial:"2026-10-13"}),play:async({canvasElement:t})=>{const a=h(t);await d.click(a.getByRole("button",{name:"October 2026, choose a month"}))}},c={name:"Year level",render:()=>e.jsx(o,{initial:"2026-10-13"}),play:async({canvasElement:t})=>{const a=h(t);await d.click(a.getByRole("button",{name:"October 2026, choose a month"})),await d.click(a.getByRole("button",{name:"2026, choose a year"}))}},l={name:"Date & time · month level",render:()=>e.jsx(o,{withTime:!0,initial:"2026-10-13T14:30"}),play:async({canvasElement:t})=>{const a=h(t);await d.click(a.getByRole("button",{name:"October 2026, choose a month"}))}};var u,y,v,w,b;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Date',
  render: () => <Demo initial="2026-10-13" />
}`,...(v=(y=r.parameters)==null?void 0:y.docs)==null?void 0:v.source},description:{story:"Date only: the panel hugs its days. Pick a day - it turns pale blue - then Apply; Reset empties the draft.",...(b=(w=r.parameters)==null?void 0:w.docs)==null?void 0:b.description}}};var D,g,x,f,T;s.parameters={...s.parameters,docs:{...(D=s.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Date & time',
  render: () => <Demo withTime initial="2026-10-13T14:30" />
}`,...(x=(g=s.parameters)==null?void 0:g.docs)==null?void 0:x.source},description:{story:"`withTime`: the 184-wide time column at the right, one fixed height at every level. The list opens with 14:30 in view.",...(T=(f=s.parameters)==null?void 0:f.docs)==null?void 0:T.description}}};var k,E,O,M,j;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <Demo />
}`,...(O=(E=n.parameters)==null?void 0:E.docs)==null?void 0:O.source},description:{story:"No value yet: the calendar opens on today's month with today outlined; Apply stays off until a day is picked.",...(j=(M=n.parameters)==null?void 0:M.docs)==null?void 0:j.description}}};var R,S,Y,B,A;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'With min / max',
  render: () => <Demo initial="2026-10-12" min="2026-10-05" max="2026-11-20" />
}`,...(Y=(S=i.parameters)==null?void 0:S.docs)==null?void 0:Y.source},description:{story:"Bounds, min 5 Oct 2026 and max 20 Nov 2026: days, months and years outside grey out and do not click; the arrows stop at the bound.",...(A=(B=i.parameters)==null?void 0:B.docs)==null?void 0:A.description}}};var L,_,C,N,W;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Month level',
  render: () => <Demo initial="2026-10-13" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'October 2026, choose a month'
    }));
  }
}`,...(C=(_=m.parameters)==null?void 0:_.docs)==null?void 0:C.source},description:{story:`The month level: the title "2026" (no chevron, still a button), three columns of four months, arrows step a year. The panel keeps the day level's height.`,...(W=(N=m.parameters)==null?void 0:N.docs)==null?void 0:W.description}}};var P,z,H,$,K;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Year level',
  render: () => <Demo initial="2026-10-13" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'October 2026, choose a month'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: '2026, choose a year'
    }));
  }
}`,...(H=(z=c.parameters)==null?void 0:z.docs)==null?void 0:H.source},description:{story:'The year level: "2020 – 2039" (not a button), twenty years four across, arrows step twenty.',...(K=($=c.parameters)==null?void 0:$.docs)==null?void 0:K.description}}};var U,V,q,F,G;l.parameters={...l.parameters,docs:{...(U=l.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Date & time · month level',
  render: () => <Demo withTime initial="2026-10-13T14:30" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'October 2026, choose a month'
    }));
  }
}`,...(q=(V=l.parameters)==null?void 0:V.docs)==null?void 0:q.source},description:{story:"The month level with time: the same fixed height as the days, the time column beside it.",...(G=(F=l.parameters)==null?void 0:F.docs)==null?void 0:G.description}}};const _e=["DateOnly","DateAndTime","Empty","WithMinMax","MonthLevel","YearLevel","DateAndTimeMonthLevel"];export{s as DateAndTime,l as DateAndTimeMonthLevel,r as DateOnly,n as Empty,m as MonthLevel,i as WithMinMax,c as YearLevel,_e as __namedExportsOrder,Le as default};
//# sourceMappingURL=DatePicker.stories-BxBOyjOB.js.map
