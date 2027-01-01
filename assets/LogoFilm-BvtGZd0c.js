import{b as t,j as o}from"./react-Cv3pPFrM.js";import{u as L,a as _}from"./Reveal-udmHVgcU.js";import{c,u as P}from"./index-C0TnH7sx.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],E=c("pause",z);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],q=c("play",V);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],S=c("rotate-ccw",A);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],I=c("volume-2",C);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],B=c("volume-x",H),X=({file:m="logo-dream3d",etichetta:h,visibile:g=.5,larghezza:v=1600,altezza:j=900,className:k="aspect-[3/2] max-h-[100svh] w-full md:aspect-video"})=>{const{t:s}=P(),f=L(),r=t.useRef(null),n=t.useRef(null),p=_(r,{margin:"800px 0px",once:!0}),x=_(r,{amount:g}),u=t.useRef(!1),[l,y]=t.useState(!1),[i,b]=t.useState(!1),[a,N]=t.useState(!0),d=()=>{var e;return void((e=n.current)==null?void 0:e.play().catch(()=>{}))};t.useEffect(()=>{const e=n.current;e&&(x?!f&&!e.ended&&!u.current&&d():e.pause())},[x,p,f]);const $=()=>{var e;u.current=l,l?(e=n.current)==null||e.pause():d()},M=()=>{const e=n.current;e&&(e.muted=!a,N(!a),a&&!l&&(u.current=!1,d()))},w="flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-brand",R=s(i?"home.film_replay":l?"home.film_pause":"home.film_play");return o.jsxs("section",{ref:r,className:"relative overflow-hidden bg-graphite","aria-label":h??s("home.film_label"),children:[o.jsx("video",{ref:n,src:p?`/video/${m}.mp4`:void 0,poster:`/video/${m}.webp`,width:v,height:j,muted:!0,playsInline:!0,preload:"auto","aria-label":h??s("home.film_label"),onPlay:()=>{y(!0),b(!1)},onPause:()=>y(!1),onEnded:()=>b(!0),className:`block object-cover ${k}`}),o.jsxs("div",{className:"absolute bottom-3 right-3 flex gap-2 md:bottom-6 md:right-6",children:[o.jsxs("button",{type:"button",onClick:$,"aria-label":R,className:`${w} ${i?"px-4":"w-11"}`,children:[i?o.jsx(S,{className:"h-4 w-4"}):l?o.jsx(E,{className:"h-4 w-4"}):o.jsx(q,{className:"ml-0.5 h-4 w-4"}),i&&o.jsx("span",{children:s("home.film_replay")})]}),o.jsxs("button",{type:"button",onClick:M,"aria-label":s(a?"home.film_sound_on":"home.film_sound_off"),className:`${w} w-11 md:w-auto md:px-4`,children:[a?o.jsx(B,{className:"h-4 w-4"}):o.jsx(I,{className:"h-4 w-4"}),o.jsx("span",{className:"hidden md:inline",children:s(a?"home.film_sound_on":"home.film_sound_off")})]})]})]})};export{X as L,E as P,S as R,B as V,q as a,I as b};
