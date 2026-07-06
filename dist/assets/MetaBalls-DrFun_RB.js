import{r as H,j as ot}from"./index-DiwOiBct.js";import{R as nt,V as w,P as it,M as at,T as st}from"./Mesh-DA-8kwgy.js";import{C as rt}from"./Camera-TVH5y2O5.js";import{T as lt}from"./Triangle-B8iEg8FO.js";function $(n){const t=n.replace("#",""),i=parseInt(t.substring(0,2),16)/255,u=parseInt(t.substring(2,4),16)/255,l=parseInt(t.substring(4,6),16)/255;return[i,u,l]}function y(n){return n-Math.floor(n)}function ct(n){let t=[n*.1031,n*.103,n*.0973].map(y);const i=[t[1],t[2],t[0]],u=t[0]*(i[0]+33.33)+t[1]*(i[1]+33.33)+t[2]*(i[2]+33.33);for(let l=0;l<3;l++)t[l]=y(t[l]+u);return t}function ft(n){let t=[n[0]*.1031,n[1]*.103,n[2]*.0973].map(y);const i=[t[1],t[0],t[2]],u=t[0]*(i[0]+33.33)+t[1]*(i[1]+33.33)+t[2]*(i[2]+33.33);for(let a=0;a<3;a++)t[a]=y(t[a]+u);const l=[t[0],t[0],t[1]],x=[t[1],t[0],t[0]],h=[t[2],t[1],t[0]],C=[];for(let a=0;a<3;a++)C[a]=y((l[a]+x[a])*h[a]);return C}const ut=`#version 300 es
precision highp float;
layout(location = 0) in vec2 position;
void main() {
    gl_Position = vec4(position, 0.0, 1.0);
}
`,mt=`#version 300 es
precision highp float;
uniform vec3 iResolution;
uniform float iTime;
uniform vec3 iMouse;
uniform vec3 iColor;
uniform vec3 iCursorColor;
uniform float iAnimationSize;
uniform int iBallCount;
uniform float iCursorBallSize;
uniform vec3 iMetaBalls[50];
uniform float iClumpFactor;
uniform bool enableTransparency;
out vec4 outColor;
const float PI = 3.14159265359;
 
float getMetaBallValue(vec2 c, float r, vec2 p) {
    vec2 d = p - c;
    float dist2 = dot(d, d);
    return (r * r) / dist2;
}
 
void main() {
    vec2 fc = gl_FragCoord.xy;
    float scale = iAnimationSize / iResolution.y;
    vec2 coord = (fc - iResolution.xy * 0.5) * scale;
    vec2 mouseW = (iMouse.xy - iResolution.xy * 0.5) * scale;
    float m1 = 0.0;
    for (int i = 0; i < 50; i++) {
        if (i >= iBallCount) break;
        m1 += getMetaBallValue(iMetaBalls[i].xy, iMetaBalls[i].z, coord);
    }
    float m2 = getMetaBallValue(mouseW, iCursorBallSize, coord);
    float total = m1 + m2;
    float f = smoothstep(-1.0, 1.0, (total - 1.3) / min(1.0, fwidth(total)));
    vec3 cFinal = vec3(0.0);
    if (total > 0.0) {
        float alpha1 = m1 / total;
        float alpha2 = m2 / total;
        cFinal = iColor * alpha1 + iCursorColor * alpha2;
    }
    outColor = vec4(cFinal * f, enableTransparency ? f : 1.0);
}
`,xt=({color:n="#ffffff",speed:t=.3,enableMouseInteraction:i=!0,hoverSmoothness:u=.05,animationSize:l=30,ballCount:x=15,clumpFactor:h=1,cursorBallSize:C=3,cursorBallColor:a="#ffffff",enableTransparency:B=!1})=>{const T=H.useRef(null);return H.useEffect(()=>{const s=T.current;if(!s)return;const E=1,P=new nt({dpr:E,alpha:!0,premultipliedAlpha:!1}),e=P.gl;e.clearColor(0,0,0,B?0:1),s.appendChild(e.canvas);const _=new rt(e,{left:-1,right:1,top:1,bottom:-1,near:.1,far:10});_.position.z=1;const k=new lt(e),[G,N,U]=$(n),[D,J,K]=$(a),z=[];for(let o=0;o<50;o++)z.push(new w(0,0,0));const M=new it(e,{vertex:ut,fragment:mt,uniforms:{iTime:{value:0},iResolution:{value:new w(0,0,0)},iMouse:{value:new w(0,0,0)},iColor:{value:new w(G,N,U)},iCursorColor:{value:new w(D,J,K)},iAnimationSize:{value:l},iBallCount:{value:x},iCursorBallSize:{value:C},iMetaBalls:{value:z},iClumpFactor:{value:h},enableTransparency:{value:B}}}),O=new at(e,{geometry:k,program:M}),V=new st;O.setParent(V);const A=Math.min(x,50),I=[];for(let o=0;o<A;o++){const r=o+1,c=ct(r),v=c[0]*(2*Math.PI),m=.1*Math.PI+c[1]*(.4*Math.PI-.1*Math.PI),f=5+c[1]*5,p=ft(c),g=Math.floor(p[0]*2),F=.5+p[2]*(2-.5);I.push({st:v,dtFactor:m,baseScale:f,toggle:g,radius:F})}const d={x:0,y:0};let R=!1,S=0,W=0;function b(){if(!s)return;const o=s.clientWidth,r=s.clientHeight;P.setSize(o*E,r*E),e.canvas.style.width=`${o}px`,e.canvas.style.height=`${r}px`,M.uniforms.iResolution.value.set(e.canvas.width,e.canvas.height,0)}window.addEventListener("resize",b),b();function X(o){if(!i||!s)return;const r=s.getBoundingClientRect(),c=o.clientX-r.left,v=o.clientY-r.top;S=c/r.width*e.canvas.width,W=(1-v/r.height)*e.canvas.height}function Y(){i&&(R=!0)}function j(){i&&(R=!1)}s.addEventListener("pointermove",X),s.addEventListener("pointerenter",Y),s.addEventListener("pointerleave",j);const Q=performance.now();let L;function q(o){L=requestAnimationFrame(q);const r=(o-Q)*.001;M.uniforms.iTime.value=r;for(let m=0;m<A;m++){const f=I[m],p=r*t*f.dtFactor,g=f.st+p,F=Math.cos(g),Z=Math.sin(g+p*f.toggle),tt=F*f.baseScale*h,et=Z*f.baseScale*h;z[m].set(tt,et,f.radius)}let c,v;if(R)c=S,v=W;else{const m=e.canvas.width*.5,f=e.canvas.height*.5,p=e.canvas.width*.15,g=e.canvas.height*.15;c=m+Math.cos(r*t)*p,v=f+Math.sin(r*t)*g}d.x+=(c-d.x)*u,d.y+=(v-d.y)*u,M.uniforms.iMouse.value.set(d.x,d.y,0),P.render({scene:V,camera:_})}return L=requestAnimationFrame(q),()=>{var o;cancelAnimationFrame(L),window.removeEventListener("resize",b),s.removeEventListener("pointermove",X),s.removeEventListener("pointerenter",Y),s.removeEventListener("pointerleave",j),s.removeChild(e.canvas),(o=e.getExtension("WEBGL_lose_context"))==null||o.loseContext()}},[n,a,t,i,u,l,x,h,C,B]),ot.jsx("div",{ref:T,className:"metaballs-container"})};export{xt as default};
