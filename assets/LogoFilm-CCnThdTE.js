import{b as t,j as s}from"./react-CLVttN6E.js";import{u as E,a as w}from"./Reveal-lpNMMCRs.js";import{c as d,u as L}from"./index-D3sCr1Gr.js";import{V as M,a as V}from"./volume-x-DAsM3XVA.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],C=d("pause",S);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],z=d("play",I);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],B=d("rotate-ccw",q),A=({file:m="logo-dream3d",etichetta:f,visibile:_=.5,larghezza:v=1600,altezza:j=900,className:N="aspect-[3/2] max-h-[100svh] w-full md:aspect-video"})=>{const{t:o}=L(),h=E(),r=t.useRef(null),n=t.useRef(null),p=w(r,{margin:"800px 0px",once:!0}),x=w(r,{amount:_}),c=t.useRef(!1),[l,b]=t.useState(!1),[i,y]=t.useState(!1),[a,k]=t.useState(!0),u=()=>{var e;return void((e=n.current)==null?void 0:e.play().catch(()=>{}))};t.useEffect(()=>{const e=n.current;e&&(x?!h&&!e.ended&&!c.current&&u():e.pause())},[x,p,h]);const R=()=>{var e;c.current=l,l?(e=n.current)==null||e.pause():u()},$=()=>{const e=n.current;e&&(e.muted=!a,k(!a),a&&!l&&(c.current=!1,u()))},g="flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-brand",P=o(i?"home.film_replay":l?"home.film_pause":"home.film_play");return s.jsxs("section",{ref:r,className:"relative overflow-hidden bg-graphite","aria-label":f??o("home.film_label"),children:[s.jsx("video",{ref:n,src:p?`/video/${m}.mp4`:void 0,poster:`/video/${m}.webp`,width:v,height:j,muted:!0,playsInline:!0,preload:"auto","aria-label":f??o("home.film_label"),onPlay:()=>{b(!0),y(!1)},onPause:()=>b(!1),onEnded:()=>y(!0),className:`block object-cover ${N}`}),s.jsxs("div",{className:"absolute bottom-3 right-3 flex gap-2 md:bottom-6 md:right-6",children:[s.jsxs("button",{type:"button",onClick:R,"aria-label":P,className:`${g} ${i?"px-4":"w-11"}`,children:[i?s.jsx(B,{className:"h-4 w-4"}):l?s.jsx(C,{className:"h-4 w-4"}):s.jsx(z,{className:"ml-0.5 h-4 w-4"}),i&&s.jsx("span",{children:o("home.film_replay")})]}),s.jsxs("button",{type:"button",onClick:$,"aria-label":o(a?"home.film_sound_on":"home.film_sound_off"),className:`${g} w-11 md:w-auto md:px-4`,children:[a?s.jsx(M,{className:"h-4 w-4"}):s.jsx(V,{className:"h-4 w-4"}),s.jsx("span",{className:"hidden md:inline",children:o(a?"home.film_sound_on":"home.film_sound_off")})]})]})]})};export{A as L,C as P,B as R,z as a};
