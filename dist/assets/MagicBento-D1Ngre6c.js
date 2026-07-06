import{r as d,j as a}from"./index-DiwOiBct.js";import{g as c}from"./index-CzGW6FVa.js";const D=12,I=300,j="132, 0, 255",T=768,B=[{color:"#120F17",title:"Analytics",description:"Track user behavior",label:"Insights"},{color:"#120F17",title:"Dashboard",description:"Centralized data view",label:"Overview"},{color:"#120F17",title:"Collaboration",description:"Work together seamlessly",label:"Teamwork"},{color:"#120F17",title:"Automation",description:"Streamline workflows",label:"Efficiency"},{color:"#120F17",title:"Integration",description:"Connect favorite tools",label:"Connectivity"},{color:"#120F17",title:"Security",description:"Enterprise-grade protection",label:"Protection"}],S=(t,g,i=j)=>{const E=document.createElement("div");return E.className="particle",E.style.cssText=`
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${i}, 1);
    box-shadow: 0 0 6px rgba(${i}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${t}px;
    top: ${g}px;
  `,E},z=t=>({proximity:t*.5,fadeDistance:t*.75}),F=(t,g,i,E,w)=>{const o=t.getBoundingClientRect(),$=(g-o.left)/o.width*100,M=(i-o.top)/o.height*100;t.style.setProperty("--glow-x",`${$}%`),t.style.setProperty("--glow-y",`${M}%`),t.style.setProperty("--glow-intensity",E.toString()),t.style.setProperty("--glow-radius",`${w}px`)},O=({children:t,className:g="",disableAnimations:i=!1,style:E,particleCount:w=D,glowColor:o=j,enableTilt:$=!0,clickEffect:M=!1,enableMagnetism:L=!1})=>{const x=d.useRef(null),r=d.useRef([]),v=d.useRef([]),_=d.useRef(!1),R=d.useRef([]),b=d.useRef(!1),X=d.useRef(null),Y=d.useCallback(()=>{if(b.current||!x.current)return;const{width:e,height:y}=x.current.getBoundingClientRect();R.current=Array.from({length:w},()=>S(Math.random()*e,Math.random()*y,o)),b.current=!0},[w,o]),C=d.useCallback(()=>{var e;v.current.forEach(clearTimeout),v.current=[],(e=X.current)==null||e.kill(),r.current.forEach(y=>{c.to(y,{scale:0,opacity:0,duration:.3,ease:"back.in(1.7)",onComplete:()=>{var p;(p=y.parentNode)==null||p.removeChild(y)}})}),r.current=[]},[]),l=d.useCallback(()=>{!x.current||!_.current||(b.current||Y(),R.current.forEach((e,y)=>{const p=setTimeout(()=>{if(!_.current||!x.current)return;const m=e.cloneNode(!0);x.current.appendChild(m),r.current.push(m),c.fromTo(m,{scale:0,opacity:0},{scale:1,opacity:1,duration:.3,ease:"back.out(1.7)"}),c.to(m,{x:(Math.random()-.5)*100,y:(Math.random()-.5)*100,rotation:Math.random()*360,duration:2+Math.random()*2,ease:"none",repeat:-1,yoyo:!0}),c.to(m,{opacity:.3,duration:1.5,ease:"power2.inOut",repeat:-1,yoyo:!0})},y*100);v.current.push(p)}))},[Y]);return d.useEffect(()=>{if(i||!x.current)return;const e=x.current,y=()=>{_.current=!0,l(),$&&c.to(e,{rotateX:5,rotateY:5,duration:.3,ease:"power2.out",transformPerspective:1e3})},p=()=>{_.current=!1,C(),$&&c.to(e,{rotateX:0,rotateY:0,duration:.3,ease:"power2.out"}),L&&c.to(e,{x:0,y:0,duration:.3,ease:"power2.out"})},m=f=>{if(!$&&!L)return;const n=e.getBoundingClientRect(),s=f.clientX-n.left,u=f.clientY-n.top,N=n.width/2,P=n.height/2;if($){const k=(u-P)/P*-10,A=(s-N)/N*10;c.to(e,{rotateX:k,rotateY:A,duration:.1,ease:"power2.out",transformPerspective:1e3})}if(L){const k=(s-N)*.05,A=(u-P)*.05;X.current=c.to(e,{x:k,y:A,duration:.3,ease:"power2.out"})}},h=f=>{if(!M)return;const n=e.getBoundingClientRect(),s=f.clientX-n.left,u=f.clientY-n.top,N=Math.max(Math.hypot(s,u),Math.hypot(s-n.width,u),Math.hypot(s,u-n.height),Math.hypot(s-n.width,u-n.height)),P=document.createElement("div");P.style.cssText=`
        position: absolute;
        width: ${N*2}px;
        height: ${N*2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${o}, 0.4) 0%, rgba(${o}, 0.2) 30%, transparent 70%);
        left: ${s-N}px;
        top: ${u-N}px;
        pointer-events: none;
        z-index: 1000;
      `,e.appendChild(P),c.fromTo(P,{scale:0,opacity:1},{scale:1,opacity:0,duration:.8,ease:"power2.out",onComplete:()=>P.remove()})};return e.addEventListener("mouseenter",y),e.addEventListener("mouseleave",p),e.addEventListener("mousemove",m),e.addEventListener("click",h),()=>{_.current=!1,e.removeEventListener("mouseenter",y),e.removeEventListener("mouseleave",p),e.removeEventListener("mousemove",m),e.removeEventListener("click",h),C()}},[l,C,i,$,L,M,o]),a.jsx("div",{ref:x,className:`${g} particle-container`,style:{...E,position:"relative",overflow:"hidden"},children:t})},G=({gridRef:t,disableAnimations:g=!1,enabled:i=!0,spotlightRadius:E=I,glowColor:w=j})=>{const o=d.useRef(null),$=d.useRef(!1);return d.useEffect(()=>{if(g||!(t!=null&&t.current)||!i)return;const M=document.createElement("div");M.className="global-spotlight",M.style.cssText=`
      position: fixed;
      width: 800px;
      height: 800px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(${w}, 0.15) 0%,
        rgba(${w}, 0.08) 15%,
        rgba(${w}, 0.04) 25%,
        rgba(${w}, 0.02) 40%,
        rgba(${w}, 0.01) 65%,
        transparent 70%
      );
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `,document.body.appendChild(M),o.current=M;const L=r=>{if(!o.current||!t.current)return;const v=t.current.closest(".bento-section"),_=v==null?void 0:v.getBoundingClientRect(),R=_&&r.clientX>=_.left&&r.clientX<=_.right&&r.clientY>=_.top&&r.clientY<=_.bottom;$.current=R||!1;const b=t.current.querySelectorAll(".magic-bento-card");if(!R){c.to(o.current,{opacity:0,duration:.3,ease:"power2.out"}),b.forEach(e=>{e.style.setProperty("--glow-intensity","0")});return}const{proximity:X,fadeDistance:Y}=z(E);let C=1/0;b.forEach(e=>{const y=e,p=y.getBoundingClientRect(),m=p.left+p.width/2,h=p.top+p.height/2,f=Math.hypot(r.clientX-m,r.clientY-h)-Math.max(p.width,p.height)/2,n=Math.max(0,f);C=Math.min(C,n);let s=0;n<=X?s=1:n<=Y&&(s=(Y-n)/(Y-X)),F(y,r.clientX,r.clientY,s,E)}),c.to(o.current,{left:r.clientX,top:r.clientY,duration:.1,ease:"power2.out"});const l=C<=X?.8:C<=Y?(Y-C)/(Y-X)*.8:0;c.to(o.current,{opacity:l,duration:l>0?.2:.5,ease:"power2.out"})},x=()=>{var r;$.current=!1,(r=t.current)==null||r.querySelectorAll(".magic-bento-card").forEach(v=>{v.style.setProperty("--glow-intensity","0")}),o.current&&c.to(o.current,{opacity:0,duration:.3,ease:"power2.out"})};return document.addEventListener("mousemove",L),document.addEventListener("mouseleave",x),()=>{var r,v;document.removeEventListener("mousemove",L),document.removeEventListener("mouseleave",x),(v=(r=o.current)==null?void 0:r.parentNode)==null||v.removeChild(o.current)}},[t,g,i,E,w]),null},U=({children:t,gridRef:g})=>a.jsx("div",{className:"card-grid bento-section",ref:g,children:t}),W=()=>{const[t,g]=d.useState(!1);return d.useEffect(()=>{const i=()=>g(window.innerWidth<=T);return i(),window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[]),t},K=({textAutoHide:t=!0,enableStars:g=!0,enableSpotlight:i=!0,enableBorderGlow:E=!0,disableAnimations:w=!1,spotlightRadius:o=I,particleCount:$=D,enableTilt:M=!1,glowColor:L=j,clickEffect:x=!0,enableMagnetism:r=!0})=>{const v=d.useRef(null),_=W(),R=w||_;return a.jsxs(a.Fragment,{children:[i&&a.jsx(G,{gridRef:v,disableAnimations:R,enabled:i,spotlightRadius:o,glowColor:L}),a.jsx(U,{gridRef:v,children:B.map((b,X)=>{const C={className:`magic-bento-card ${t?"magic-bento-card--text-autohide":""} ${E?"magic-bento-card--border-glow":""}`,style:{backgroundColor:b.color,"--glow-color":L}};return g?a.jsxs(O,{...C,disableAnimations:R,particleCount:$,glowColor:L,enableTilt:M,clickEffect:x,enableMagnetism:r,children:[a.jsx("div",{className:"magic-bento-card__header",children:a.jsx("div",{className:"magic-bento-card__label",children:b.label})}),a.jsxs("div",{className:"magic-bento-card__content",children:[a.jsx("h2",{className:"magic-bento-card__title",children:b.title}),a.jsx("p",{className:"magic-bento-card__description",children:b.description})]})]},X):a.jsxs("div",{...C,ref:l=>{if(!l)return;const e=m=>{if(R)return;const h=l.getBoundingClientRect(),f=m.clientX-h.left,n=m.clientY-h.top,s=h.width/2,u=h.height/2;if(M){const N=(n-u)/u*-10,P=(f-s)/s*10;c.to(l,{rotateX:N,rotateY:P,duration:.1,ease:"power2.out",transformPerspective:1e3})}if(r){const N=(f-s)*.05,P=(n-u)*.05;c.to(l,{x:N,y:P,duration:.3,ease:"power2.out"})}},y=()=>{R||(M&&c.to(l,{rotateX:0,rotateY:0,duration:.3,ease:"power2.out"}),r&&c.to(l,{x:0,y:0,duration:.3,ease:"power2.out"}))},p=m=>{if(!x||R)return;const h=l.getBoundingClientRect(),f=m.clientX-h.left,n=m.clientY-h.top,s=Math.max(Math.hypot(f,n),Math.hypot(f-h.width,n),Math.hypot(f,n-h.height),Math.hypot(f-h.width,n-h.height)),u=document.createElement("div");u.style.cssText=`
                    position: absolute;
                    width: ${s*2}px;
                    height: ${s*2}px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(${L}, 0.4) 0%, rgba(${L}, 0.2) 30%, transparent 70%);
                    left: ${f-s}px;
                    top: ${n-s}px;
                    pointer-events: none;
                    z-index: 1000;
                  `,l.appendChild(u),c.fromTo(u,{scale:0,opacity:1},{scale:1,opacity:0,duration:.8,ease:"power2.out",onComplete:()=>u.remove()})};l.addEventListener("mousemove",e),l.addEventListener("mouseleave",y),l.addEventListener("click",p)},children:[a.jsx("div",{className:"magic-bento-card__header",children:a.jsx("div",{className:"magic-bento-card__label",children:b.label})}),a.jsxs("div",{className:"magic-bento-card__content",children:[a.jsx("h2",{className:"magic-bento-card__title",children:b.title}),a.jsx("p",{className:"magic-bento-card__description",children:b.description})]})]},X)})})]})};export{K as default};
