import{j as e}from"./react-Cv3pPFrM.js";import{c as s,u as n,n as i,t as c,w as o}from"./index-DARP3MLu.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],d=s("circle-alert",l);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],x=s("circle-check",m),u=({status:t})=>e.jsx("div",{role:"status","aria-live":"polite",className:"min-h-[1.5rem]",children:t&&e.jsxs("p",{className:`flex items-start gap-2 text-sm font-medium ${t.ok?"text-ink":"text-red-700"}`,children:[t.ok?e.jsx(x,{className:"mt-0.5 h-4 w-4 shrink-0 text-brand","aria-hidden":"true"}):e.jsx(d,{className:"mt-0.5 h-4 w-4 shrink-0","aria-hidden":"true"}),t.message]})}),k=({testo:t,className:r})=>{const{t:a}=n();return e.jsxs("a",{href:o(t||a("whatsapp.message")),target:"_blank",rel:"noopener noreferrer",className:c("inline-flex items-center justify-center rounded-full border-2 border-ink px-6 py-3 font-bold text-ink transition-colors hover:border-brand hover:text-brand",r),children:[e.jsx(i,{className:"mr-2 h-5 w-5","aria-hidden":"true"})," ",a("whatsapp.button")]})},y=({value:t,onChange:r})=>e.jsx("div",{className:"absolute -left-[9999px]","aria-hidden":"true",children:e.jsxs("label",{children:["Website",e.jsx("input",{type:"text",name:"_gotcha",tabIndex:-1,autoComplete:"off",value:t,onChange:a=>r(a.target.value)})]})});export{u as F,y as T,k as W};
