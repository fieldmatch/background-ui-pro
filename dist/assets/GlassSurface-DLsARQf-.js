import{r,j as t}from"./index-DiwOiBct.js";const q=({children:D,width:l=200,height:o=80,borderRadius:a=20,borderWidth:p=.07,brightness:x=50,opacity:g=.93,blur:m=11,displace:$=0,backgroundOpacity:F=0,saturation:k=1,distortionScale:h=-180,redOffset:v=0,greenOffset:y=10,blueOffset:b=20,xChannel:R="R",yChannel:j="G",mixBlendMode:w="difference",className:z="",style:_={}})=>{const f=r.useId(),d=`glass-filter-${f}`,G=`red-grad-${f}`,S=`blue-grad-${f}`,[N,T]=r.useState(!1),i=r.useRef(null),C=r.useRef(null),A=r.useRef(null),E=r.useRef(null),B=r.useRef(null),I=r.useRef(null),H=()=>{var M;const e=(M=i.current)==null?void 0:M.getBoundingClientRect(),s=(e==null?void 0:e.width)||400,n=(e==null?void 0:e.height)||200,c=Math.min(s,n)*(p*.5),V=`
      <svg viewBox="0 0 ${s} ${n}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${G}" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#0000"/>
            <stop offset="100%" stop-color="red"/>
          </linearGradient>
          <linearGradient id="${S}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0000"/>
            <stop offset="100%" stop-color="blue"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="${s}" height="${n}" fill="black"></rect>
        <rect x="0" y="0" width="${s}" height="${n}" rx="${a}" fill="url(#${G})" />
        <rect x="0" y="0" width="${s}" height="${n}" rx="${a}" fill="url(#${S})" style="mix-blend-mode: ${w}" />
        <rect x="${c}" y="${c}" width="${s-c*2}" height="${n-c*2}" rx="${a}" fill="hsl(0 0% ${x}% / ${g})" style="filter:blur(${m}px)" />
      </svg>
    `;return`data:image/svg+xml,${encodeURIComponent(V)}`},u=()=>{var e;(e=C.current)==null||e.setAttribute("href",H())};r.useEffect(()=>{var e;u(),[{ref:A,offset:v},{ref:E,offset:y},{ref:B,offset:b}].forEach(({ref:s,offset:n})=>{s.current&&(s.current.setAttribute("scale",(h+n).toString()),s.current.setAttribute("xChannelSelector",R),s.current.setAttribute("yChannelSelector",j))}),(e=I.current)==null||e.setAttribute("stdDeviation",$.toString())},[l,o,a,p,x,g,m,$,h,v,y,b,R,j,w]),r.useEffect(()=>{if(!i.current)return;const e=new ResizeObserver(()=>{setTimeout(u,0)});return e.observe(i.current),()=>{e.disconnect()}},[]),r.useEffect(()=>{if(!i.current)return;const e=new ResizeObserver(()=>{setTimeout(u,0)});return e.observe(i.current),()=>{e.disconnect()}},[]),r.useEffect(()=>{setTimeout(u,0)},[l,o]),r.useEffect(()=>{T(O())},[]);const O=()=>{if(typeof window>"u"||typeof document>"u")return!1;const e=/Safari/.test(navigator.userAgent)&&!/Chrome/.test(navigator.userAgent),s=/Firefox/.test(navigator.userAgent);if(e||s)return!1;const n=document.createElement("div");return n.style.backdropFilter=`url(#${d})`,n.style.backdropFilter!==""},U={..._,width:typeof l=="number"?`${l}px`:l,height:typeof o=="number"?`${o}px`:o,borderRadius:`${a}px`,"--glass-frost":F,"--glass-saturation":k,"--filter-id":`url(#${d})`};return t.jsxs("div",{ref:i,className:`glass-surface ${N?"glass-surface--svg":"glass-surface--fallback"} ${z}`,style:U,children:[t.jsx("svg",{className:"glass-surface__filter",xmlns:"http://www.w3.org/2000/svg",children:t.jsx("defs",{children:t.jsxs("filter",{id:d,colorInterpolationFilters:"sRGB",x:"0%",y:"0%",width:"100%",height:"100%",children:[t.jsx("feImage",{ref:C,x:"0",y:"0",width:"100%",height:"100%",preserveAspectRatio:"none",result:"map"}),t.jsx("feDisplacementMap",{ref:A,in:"SourceGraphic",in2:"map",id:"redchannel",result:"dispRed"}),t.jsx("feColorMatrix",{in:"dispRed",type:"matrix",values:`1 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 1 0`,result:"red"}),t.jsx("feDisplacementMap",{ref:E,in:"SourceGraphic",in2:"map",id:"greenchannel",result:"dispGreen"}),t.jsx("feColorMatrix",{in:"dispGreen",type:"matrix",values:`0 0 0 0 0
                      0 1 0 0 0
                      0 0 0 0 0
                      0 0 0 1 0`,result:"green"}),t.jsx("feDisplacementMap",{ref:B,in:"SourceGraphic",in2:"map",id:"bluechannel",result:"dispBlue"}),t.jsx("feColorMatrix",{in:"dispBlue",type:"matrix",values:`0 0 0 0 0
                      0 0 0 0 0
                      0 0 1 0 0
                      0 0 0 1 0`,result:"blue"}),t.jsx("feBlend",{in:"red",in2:"green",mode:"screen",result:"rg"}),t.jsx("feBlend",{in:"rg",in2:"blue",mode:"screen",result:"output"}),t.jsx("feGaussianBlur",{ref:I,in:"output",stdDeviation:"0.7"})]})})}),t.jsx("div",{className:"glass-surface__content",children:D})]})};export{q as default};
