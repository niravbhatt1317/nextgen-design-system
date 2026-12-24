import{j as a}from"./iframe-6-aljJHg.js";import{T as b}from"./TrendLine-DHqv1XrH.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BARkj9Z8.js";import"./EChart-XZkgA4jF.js";import"./chartFormat-BOSPnXVm.js";import"./weight-Gladly2-.js";const i=e=>String(e).padStart(2,"0"),N=Date.UTC(2026,10,4,17,0),U=1800*1e3,x=e=>{const t=new Date(e);return`${i(t.getUTCHours())}:${i(t.getUTCMinutes())}`},s=Array.from({length:48},(e,t)=>({t:N+t*U,v:t===47?50.9:50+.9*t/47+(t*13%5-2)*.03})),$=s.map((e,t)=>({t:e.t,v:[30,31,32].includes(t)?96.4+(t-30)*.4:98.9+t*7%5/10})),I={title:"New Components/Chart/Trend line",component:b,parameters:{layout:"padded",docs:{description:{component:["A reading over time: a line, a pale wash under it, a three-step side scale and a hover","on every point. Drawn by ECharts, and **prop-for-prop identical** to the CSS version it","replaces — a page upgrades by taking the new version, not by being rewritten.","","What changes under it: the hover is the engine’s crosshair. What is lost: each point was","a focusable element, so its hover opened from the keyboard; the engine draws one `<svg>`","and nothing inside it takes focus."].join(`
`)}}},args:{points:s,lo:0,hi:60,tone:"good",axis:["17:00","05:00","Now"],tip:(e,t)=>`${t===47?"Now":x(e.t)} · ${e.v.toFixed(1)}%`},decorators:[e=>a.jsx("div",{className:"mdt-w-[720px]",children:a.jsx(e,{})})]},o={},n={args:{points:$,lo:95,hi:100,tone:"info"}},r={args:{points:s.map(e=>({t:e.t,v:e.v*8})),lo:0,hi:480,unit:"ms",tone:"info",tip:e=>`${x(e.t)} · ${String(Math.round(e.v))}ms`}};var p,c,d,m,h;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(d=(c=o.parameters)==null?void 0:c.docs)==null?void 0:d.source},description:{story:"On the current version, in the good green.",...(h=(m=o.parameters)==null?void 0:m.docs)==null?void 0:h.description}}};var l,u,g,v,f;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    points: SENDING,
    lo: 95,
    hi: 100,
    tone: 'info'
  }
}`,...(g=(u=n.parameters)==null?void 0:u.docs)==null?void 0:g.source},description:{story:"The neutral blue, on a zoomed scale.",...(f=(v=n.parameters)==null?void 0:v.docs)==null?void 0:f.description}}};var w,S,T,y,O;r.parameters={...r.parameters,docs:{...(w=r.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    points: ROLLOUT.map(p => ({
      t: p.t,
      v: p.v * 8
    })),
    lo: 0,
    hi: 480,
    unit: 'ms',
    tone: 'info',
    tip: (p: TrendPoint) => \`\${timeOf(p.t)} · \${String(Math.round(p.v))}ms\`
  }
}`,...(T=(S=r.parameters)==null?void 0:S.docs)==null?void 0:T.source},description:{story:"A reading that is not a percentage: the unit follows every number on the scale.",...(O=(y=r.parameters)==null?void 0:y.docs)==null?void 0:O.description}}};const _=["Default","Info","OtherUnit"];export{o as Default,n as Info,r as OtherUnit,_ as __namedExportsOrder,I as default};
//# sourceMappingURL=TrendLine.stories-xe9KeDSy.js.map
