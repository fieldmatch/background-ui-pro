import{r as n,j as y}from"./index-DiwOiBct.js";const O=(l,a)=>{const s=a.x-l.x,c=a.y-l.y;return Math.sqrt(s*s+c*c)},w=(l,a,s,c)=>{const m=c-Math.abs(c*l/a);return Math.max(s,m+s)},P=(l,a)=>{let s;return(...c)=>{clearTimeout(s),s=setTimeout(()=>{l.apply(void 0,c)},a)}},J=({text:l="Compressa",fontFamily:a="Roboto Flex",fontUrl:s="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&display=swap",width:c=!0,weight:m=!0,italic:S=!0,alpha:v=!1,flex:b=!0,stroke:R=!1,scale:M=!1,textColor:p="#FFFFFF",strokeColor:$="#FF0000",className:C="",minFontSize:F=24})=>{const x=n.useRef(null),h=n.useRef(null),j=n.useRef([]),u=n.useRef({x:0,y:0}),d=n.useRef({x:0,y:0}),[T,Y]=n.useState(F),[q,k]=n.useState(1),[H,z]=n.useState(1),E=l.split("");n.useEffect(()=>{const t=e=>{d.current.x=e.clientX,d.current.y=e.clientY},i=e=>{const r=e.touches[0];d.current.x=r.clientX,d.current.y=r.clientY};if(window.addEventListener("mousemove",t),window.addEventListener("touchmove",i,{passive:!0}),x.current){const{left:e,top:r,width:o,height:f}=x.current.getBoundingClientRect();u.current.x=e+o/2,u.current.y=r+f/2,d.current.x=u.current.x,d.current.y=u.current.y}return()=>{window.removeEventListener("mousemove",t),window.removeEventListener("touchmove",i)}},[]);const L=n.useCallback(()=>{if(!x.current||!h.current)return;const{width:t,height:i}=x.current.getBoundingClientRect();let e=t/(E.length/2);e=Math.max(e,F),Y(e),k(1),z(1),requestAnimationFrame(()=>{if(!h.current)return;const r=h.current.getBoundingClientRect();if(M&&r.height>0){const o=i/r.height;k(o),z(o)}})},[E.length,F,M]);n.useEffect(()=>{const t=P(L,100);return t(),window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[L]),n.useEffect(()=>{let t;const i=()=>{if(u.current.x+=(d.current.x-u.current.x)/15,u.current.y+=(d.current.y-u.current.y)/15,h.current){const r=h.current.getBoundingClientRect().width/2;j.current.forEach(o=>{if(!o)return;const f=o.getBoundingClientRect(),N={x:f.x+f.width/2,y:f.y+f.height/2},g=O(u.current,N),W=c?Math.floor(w(g,r,5,200)):100,X=m?Math.floor(w(g,r,100,900)):400,D=S?w(g,r,0,1).toFixed(2):"0",B=v?w(g,r,0,1).toFixed(2):"1",A=`'wght' ${X}, 'wdth' ${W}, 'ital' ${D}`;o.style.fontVariationSettings!==A&&(o.style.fontVariationSettings=A),v&&o.style.opacity!==B&&(o.style.opacity=B)})}t=requestAnimationFrame(i)};return i(),()=>cancelAnimationFrame(t)},[c,m,S,v]);const V=n.useMemo(()=>y.jsx("style",{children:`
        @import url('${s}');

        .flex {
          display: flex;
          justify-content: space-between;
        }

        .stroke span {
          position: relative;
          color: ${p};
        }
        .stroke span::after {
          content: attr(data-char);
          position: absolute;
          left: 0;
          top: 0;
          color: transparent;
          z-index: -1;
          -webkit-text-stroke-width: 3px;
          -webkit-text-stroke-color: ${$};
        }

        .text-pressure-title {
          color: ${p};
        }
      `}),[a,s,b,R,p,$]),I=[C,b?"flex":"",R?"stroke":""].filter(Boolean).join(" ");return y.jsxs("div",{ref:x,style:{position:"relative",width:"100%",height:"100%",background:"transparent"},children:[V,y.jsx("h1",{ref:h,className:`text-pressure-title ${I}`,style:{fontFamily:a,textTransform:"uppercase",fontSize:T,lineHeight:H,transform:`scale(1, ${q})`,transformOrigin:"center top",margin:0,textAlign:"center",userSelect:"none",whiteSpace:"nowrap",fontWeight:100,width:"100%"},children:E.map((t,i)=>y.jsx("span",{ref:e=>{j.current[i]=e},"data-char":t,style:{display:"inline-block",color:R?void 0:p},children:t},i))})]})};export{J as default};
