import{r as a,j as Z}from"./index-DiwOiBct.js";import{R as k,P as J,M as K}from"./Mesh-DA-8kwgy.js";import{T as Q}from"./Texture-BkQWYNP2.js";import{T as $}from"./Triangle-B8iEg8FO.js";const ee=`#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}
`,te=`#version 300 es
precision highp float;
precision highp int;

out vec4 fragColor;

uniform vec2  uResolution;
uniform float uTime;

uniform float uIntensity;
uniform float uSpeed;
uniform int   uAnimType;
uniform vec2  uMouse;
uniform int   uColorCount;
uniform float uDistort;
uniform vec2  uOffset;
uniform sampler2D uGradient;
uniform float uNoiseAmount;
uniform int   uRayCount;

float hash21(vec2 p){
    p = floor(p);
    float f = 52.9829189 * fract(dot(p, vec2(0.065, 0.005)));
    return fract(f);
}

mat2 rot30(){ return mat2(0.8, -0.5, 0.5, 0.8); }

float layeredNoise(vec2 fragPx){
    vec2 p = mod(fragPx + vec2(uTime * 30.0, -uTime * 21.0), 1024.0);
    vec2 q = rot30() * p;
    float n = 0.0;
    n += 0.40 * hash21(q);
    n += 0.25 * hash21(q * 2.0 + 17.0);
    n += 0.20 * hash21(q * 4.0 + 47.0);
    n += 0.10 * hash21(q * 8.0 + 113.0);
    n += 0.05 * hash21(q * 16.0 + 191.0);
    return n;
}

vec3 rayDir(vec2 frag, vec2 res, vec2 offset, float dist){
    float focal = res.y * max(dist, 1e-3);
    return normalize(vec3(2.0 * (frag - offset) - res, focal));
}

float edgeFade(vec2 frag, vec2 res, vec2 offset){
    vec2 toC = frag - 0.5 * res - offset;
    float r = length(toC) / (0.5 * min(res.x, res.y));
    float x = clamp(r, 0.0, 1.0);
    float q = x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
    float s = q * 0.5;
    s = pow(s, 1.5);
    float tail = 1.0 - pow(1.0 - s, 2.0);
    s = mix(s, tail, 0.2);
    float dn = (layeredNoise(frag * 0.15) - 0.5) * 0.0015 * s;
    return clamp(s + dn, 0.0, 1.0);
}

mat3 rotX(float a){ float c = cos(a), s = sin(a); return mat3(1.0,0.0,0.0, 0.0,c,-s, 0.0,s,c); }
mat3 rotY(float a){ float c = cos(a), s = sin(a); return mat3(c,0.0,s, 0.0,1.0,0.0, -s,0.0,c); }
mat3 rotZ(float a){ float c = cos(a), s = sin(a); return mat3(c,-s,0.0, s,c,0.0, 0.0,0.0,1.0); }

vec3 sampleGradient(float t){
    t = clamp(t, 0.0, 1.0);
    return texture(uGradient, vec2(t, 0.5)).rgb;
}

vec2 rot2(vec2 v, float a){
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c) * v;
}

float bendAngle(vec3 q, float t){
    float a = 0.8 * sin(q.x * 0.55 + t * 0.6)
            + 0.7 * sin(q.y * 0.50 - t * 0.5)
            + 0.6 * sin(q.z * 0.60 + t * 0.7);
    return a;
}

void main(){
    vec2 frag = gl_FragCoord.xy;
    float t = uTime * uSpeed;
    float jitterAmp = 0.1 * clamp(uNoiseAmount, 0.0, 1.0);
    vec3 dir = rayDir(frag, uResolution, uOffset, 1.0);
    float marchT = 0.0;
    vec3 col = vec3(0.0);
    float n = layeredNoise(frag);
    vec4 c = cos(t * 0.2 + vec4(0.0, 33.0, 11.0, 0.0));
    mat2 M2 = mat2(c.x, c.y, c.z, c.w);
    float amp = clamp(uDistort, 0.0, 50.0) * 0.15;

    mat3 rot3dMat = mat3(1.0);
    if(uAnimType == 1){
      vec3 ang = vec3(t * 0.31, t * 0.21, t * 0.17);
      rot3dMat = rotZ(ang.z) * rotY(ang.y) * rotX(ang.x);
    }
    mat3 hoverMat = mat3(1.0);
    if(uAnimType == 2){
      vec2 m = uMouse * 2.0 - 1.0;
      vec3 ang = vec3(m.y * 0.6, m.x * 0.6, 0.0);
      hoverMat = rotY(ang.y) * rotX(ang.x);
    }

    for (int i = 0; i < 44; ++i) {
        vec3 P = marchT * dir;
        P.z -= 2.0;
        float rad = length(P);
        vec3 Pl = P * (10.0 / max(rad, 1e-6));

        if(uAnimType == 0){
            Pl.xz *= M2;
        } else if(uAnimType == 1){
      Pl = rot3dMat * Pl;
        } else {
      Pl = hoverMat * Pl;
        }

        float stepLen = min(rad - 0.3, n * jitterAmp) + 0.1;

        float grow = smoothstep(0.35, 3.0, marchT);
        float a1 = amp * grow * bendAngle(Pl * 0.6, t);
        float a2 = 0.5 * amp * grow * bendAngle(Pl.zyx * 0.5 + 3.1, t * 0.9);
        vec3 Pb = Pl;
        Pb.xz = rot2(Pb.xz, a1);
        Pb.xy = rot2(Pb.xy, a2);

        float rayPattern = smoothstep(
            0.5, 0.7,
            sin(Pb.x + cos(Pb.y) * cos(Pb.z)) *
            sin(Pb.z + sin(Pb.y) * cos(Pb.x + t))
        );

        if (uRayCount > 0) {
            float ang = atan(Pb.y, Pb.x);
            float comb = 0.5 + 0.5 * cos(float(uRayCount) * ang);
            comb = pow(comb, 3.0);
            rayPattern *= smoothstep(0.15, 0.95, comb);
        }

        vec3 spectralDefault = 1.0 + vec3(
            cos(marchT * 3.0 + 0.0),
            cos(marchT * 3.0 + 1.0),
            cos(marchT * 3.0 + 2.0)
        );

        float saw = fract(marchT * 0.25);
        float tRay = saw * saw * (3.0 - 2.0 * saw);
        vec3 userGradient = 2.0 * sampleGradient(tRay);
        vec3 spectral = (uColorCount > 0) ? userGradient : spectralDefault;
        vec3 base = (0.05 / (0.4 + stepLen))
                  * smoothstep(5.0, 0.0, rad)
                  * spectral;

        col += base * rayPattern;
        marchT += stepLen;
    }

    col *= edgeFade(frag, uResolution, uOffset);
    col *= uIntensity;

    fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,re=m=>{let n=m.trim();if(n.startsWith("#")&&(n=n.slice(1)),n.length===3){const l=n[0],R=n[1],b=n[2];n=l+l+R+R+b+b}const u=parseInt(n,16);if(isNaN(u)||n.length!==6&&n.length!==8)return[1,1,1];const x=(u>>16&255)/255,w=(u>>8&255)/255,P=(u&255)/255;return[x,w,P]},B=m=>{if(m==null)return 0;if(typeof m=="number")return m;const n=String(m).trim(),u=parseFloat(n.replace("px",""));return isNaN(u)?0:u},ie=({intensity:m=2,speed:n=.5,animationType:u="rotate3d",colors:x,distort:w=0,paused:P=!1,offset:l={x:0,y:0},hoverDampness:R=0,rayCount:b,mixBlendMode:g="lighten"})=>{const F=a.useRef(null),E=a.useRef(null),T=a.useRef(null),S=a.useRef([.5,.5]),H=a.useRef([.5,.5]),_=a.useRef(P),M=a.useRef(null),Y=a.useRef(R),U=a.useRef(!0),C=a.useRef(null),D=a.useRef(null);return a.useEffect(()=>{_.current=P},[P]),a.useEffect(()=>{Y.current=R},[R]),a.useEffect(()=>{const e=F.current;if(!e)return;const d=Math.min(window.devicePixelRatio||1,2),t=new k({dpr:d,alpha:!1,antialias:!1});T.current=t;const r=t.gl;r.canvas.style.position="absolute",r.canvas.style.inset="0",r.canvas.style.width="100%",r.canvas.style.height="100%",r.canvas.style.mixBlendMode=g&&g!=="none"?g:"",e.appendChild(r.canvas);const G=new Uint8Array([255,255,255,255]),h=new Q(r,{image:G,width:1,height:1,generateMipmaps:!1,flipY:!1});h.minFilter=r.LINEAR,h.magFilter=r.LINEAR,h.wrapS=r.CLAMP_TO_EDGE,h.wrapT=r.CLAMP_TO_EDGE,M.current=h;const i=new J(r,{vertex:ee,fragment:te,uniforms:{uResolution:{value:[1,1]},uTime:{value:0},uIntensity:{value:1},uSpeed:{value:1},uAnimType:{value:0},uMouse:{value:[.5,.5]},uColorCount:{value:0},uDistort:{value:0},uOffset:{value:[0,0]},uGradient:{value:h},uNoiseAmount:{value:.8},uRayCount:{value:0}}});E.current=i;const v=new $(r),z=new K(r,{geometry:v,program:i});D.current=v,C.current=z;const f=()=>{const s=e.clientWidth||1,c=e.clientHeight||1;t.setSize(s,c),i.uniforms.uResolution.value=[r.drawingBufferWidth,r.drawingBufferHeight]};let o=null;"ResizeObserver"in window?(o=new ResizeObserver(f),o.observe(e)):window.addEventListener("resize",f),f();const L=s=>{const c=e.getBoundingClientRect(),p=(s.clientX-c.left)/Math.max(c.width,1),O=(s.clientY-c.top)/Math.max(c.height,1);S.current=[Math.min(Math.max(p,0),1),Math.min(Math.max(O,0),1)]};e.addEventListener("pointermove",L,{passive:!0});let y=null;"IntersectionObserver"in window&&(y=new IntersectionObserver(s=>{s[0]&&(U.current=s[0].isIntersecting)},{root:null,threshold:.01}),y.observe(e));const N=()=>{};document.addEventListener("visibilitychange",N);let q=0,j=performance.now(),X=0;const I=s=>{const c=Math.max(0,s-j)*.001;j=s;const p=U.current&&!document.hidden;if(_.current||(X+=c),!p){q=requestAnimationFrame(I);return}const O=.02+Math.max(0,Math.min(1,Y.current))*.5,V=1-Math.exp(-c/O),W=S.current,A=H.current;A[0]+=(W[0]-A[0])*V,A[1]+=(W[1]-A[1])*V,i.uniforms.uMouse.value=A,i.uniforms.uTime.value=X,t.render({scene:C.current}),q=requestAnimationFrame(I)};return q=requestAnimationFrame(I),()=>{var s,c;cancelAnimationFrame(q),e.removeEventListener("pointermove",L),o==null||o.disconnect(),o||window.removeEventListener("resize",f),y==null||y.disconnect(),document.removeEventListener("visibilitychange",N);try{e.removeChild(r.canvas)}catch{}C.current=null,D.current=null,E.current=null;try{const p=(s=T.current)==null?void 0:s.gl;p&&((c=M.current)!=null&&c.texture)&&p.deleteTexture(M.current.texture)}catch{}E.current=null,T.current=null,M.current=null,C.current=null,D.current=null}},[]),a.useEffect(()=>{var d,t;const e=(t=(d=T.current)==null?void 0:d.gl)==null?void 0:t.canvas;e&&(e.style.mixBlendMode=g&&g!=="none"?g:"")},[g]),a.useEffect(()=>{const e=E.current,d=T.current,t=M.current;if(!e||!d||!t)return;e.uniforms.uIntensity.value=m??1,e.uniforms.uSpeed.value=n??1;const r={rotate:0,rotate3d:1,hover:2};e.uniforms.uAnimType.value=r[u??"rotate"],e.uniforms.uDistort.value=typeof w=="number"?w:0;const G=B(l==null?void 0:l.x),h=B(l==null?void 0:l.y);e.uniforms.uOffset.value=[G,h],e.uniforms.uRayCount.value=Math.max(0,Math.floor(b??0));let i=0;if(Array.isArray(x)&&x.length>0){const v=d.gl,z=x.slice(0,64);i=z.length;const f=new Uint8Array(i*4);for(let o=0;o<i;o++){const[L,y,N]=re(z[o]);f[o*4+0]=Math.round(L*255),f[o*4+1]=Math.round(y*255),f[o*4+2]=Math.round(N*255),f[o*4+3]=255}t.image=f,t.width=i,t.height=1,t.minFilter=v.LINEAR,t.magFilter=v.LINEAR,t.wrapS=v.CLAMP_TO_EDGE,t.wrapT=v.CLAMP_TO_EDGE,t.flipY=!1,t.generateMipmaps=!1,t.format=v.RGBA,t.type=v.UNSIGNED_BYTE,t.needsUpdate=!0}else i=0;e.uniforms.uColorCount.value=i},[m,n,u,x,w,l,b]),Z.jsx("div",{className:"prismatic-burst-container",ref:F})};export{ie as default};
