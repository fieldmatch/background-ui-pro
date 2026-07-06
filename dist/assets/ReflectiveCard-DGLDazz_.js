import{r as i,j as e}from"./index-DiwOiBct.js";/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=(...s)=>s.filter((t,r,a)=>!!t&&t.trim()!==""&&a.indexOf(t)===r).join(" ").trim();/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,r,a)=>a?a.toUpperCase():r.toLowerCase());/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=s=>{const t=E(s);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var y={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=s=>{for(const t in s)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},L=i.createContext({}),R=()=>i.useContext(L),D=i.forwardRef(({color:s,size:t,strokeWidth:r,absoluteStrokeWidth:a,className:c="",children:n,iconNode:p,...h},f)=>{const{size:l=24,strokeWidth:o=2,absoluteStrokeWidth:x=!1,color:m="currentColor",className:d=""}=R()??{},N=a??x?Number(r??o)*24/Number(t??l):r??o;return i.createElement("svg",{ref:f,...y,width:t??l??y.width,height:t??l??y.height,stroke:s??m,strokeWidth:N,className:A("lucide",d,c),...!n&&!S(h)&&{"aria-hidden":"true"},...h},[...p.map(([v,j])=>i.createElement(v,j)),...Array.isArray(n)?n:[n]])});/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=(s,t)=>{const r=i.forwardRef(({className:a,...c},n)=>i.createElement(D,{ref:n,iconNode:t,className:A(`lucide-${w(k(s))}`,`lucide-${s}`,a),...c}));return r.displayName=k(s),r};/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],$=C("activity",W);/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]],_=C("fingerprint-pattern",z);/**
 * @license lucide-react v1.23.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],P=C("lock",O),U=({blurStrength:s=12,color:t="white",metalness:r=1,roughness:a=.4,overlayColor:c="rgba(255, 255, 255, 0.1)",displacementStrength:n=20,noiseScale:p=1,specularConstant:h=1.2,grayscale:f=1,glassDistortion:l=0,useWebcam:o=!0,className:x="",style:m={}})=>{const d=i.useRef(null),[N,v]=i.useState(!1);i.useEffect(()=>{let u=null;return o&&(async()=>{try{u=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}}),d.current&&(d.current.srcObject=u,v(!0))}catch(g){console.error("Error accessing webcam:",g)}})(),()=>{u&&u.getTracks().forEach(g=>g.stop())}},[o]);const j=.03/Math.max(.1,p),M=1-Math.max(0,Math.min(1,f)),b={"--blur-strength":`${s}px`,"--metalness":r,"--roughness":a,"--overlay-color":c,"--text-color":t,"--saturation":M};return e.jsxs("div",{className:`reflective-card-container ${x}`,style:{...m,...b},children:[e.jsx("svg",{className:"reflective-svg-filters","aria-hidden":"true",children:e.jsx("defs",{children:e.jsxs("filter",{id:"metallic-displacement",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feTurbulence",{type:"turbulence",baseFrequency:j,numOctaves:"2",result:"noise"}),e.jsx("feColorMatrix",{in:"noise",type:"luminanceToAlpha",result:"noiseAlpha"}),e.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"noise",scale:n,xChannelSelector:"R",yChannelSelector:"G",result:"rippled"}),e.jsx("feSpecularLighting",{in:"noiseAlpha",surfaceScale:n,specularConstant:h,specularExponent:"20",lightingColor:"#ffffff",result:"light",children:e.jsx("fePointLight",{x:"0",y:"0",z:"300"})}),e.jsx("feComposite",{in:"light",in2:"rippled",operator:"in",result:"light-effect"}),e.jsx("feBlend",{in:"light-effect",in2:"rippled",mode:"screen",result:"metallic-result"}),e.jsx("feColorMatrix",{in:"SourceAlpha",type:"matrix",values:"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",result:"solidAlpha"}),e.jsx("feMorphology",{in:"solidAlpha",operator:"erode",radius:"45",result:"erodedAlpha"}),e.jsx("feGaussianBlur",{in:"erodedAlpha",stdDeviation:"10",result:"blurredMap"}),e.jsx("feComponentTransfer",{in:"blurredMap",result:"glassMap",children:e.jsx("feFuncA",{type:"linear",slope:"0.5",intercept:"0"})}),e.jsx("feDisplacementMap",{in:"metallic-result",in2:"glassMap",scale:l,xChannelSelector:"A",yChannelSelector:"A",result:"final"})]})})}),e.jsx("video",{ref:d,autoPlay:!0,playsInline:!0,muted:!0,className:"reflective-video"}),e.jsx("div",{className:"reflective-noise"}),e.jsx("div",{className:"reflective-sheen"}),e.jsx("div",{className:"reflective-border"}),e.jsxs("div",{className:"reflective-content",children:[e.jsxs("div",{className:"card-header",children:[e.jsxs("div",{className:"security-badge",children:[e.jsx(P,{size:14,className:"security-icon"}),e.jsx("span",{children:"SECURE ACCESS"})]}),e.jsx($,{className:"status-icon",size:20})]}),e.jsx("div",{className:"card-body",children:e.jsxs("div",{className:"user-info",children:[e.jsx("h2",{className:"user-name",children:"ALEXANDER DOE"}),e.jsx("p",{className:"user-role",children:"SENIOR DEVELOPER"})]})}),e.jsxs("div",{className:"card-footer",children:[e.jsxs("div",{className:"id-section",children:[e.jsx("span",{className:"label",children:"ID NUMBER"}),e.jsx("span",{className:"value",children:"8901-2345-6789"})]}),e.jsx("div",{className:"fingerprint-section",children:e.jsx(_,{size:32,className:"fingerprint-icon"})})]})]})]})};export{U as default};
