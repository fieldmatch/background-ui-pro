import{r as P,S as L,l as I,W,a as j,b as k,s as c,M as T,j as D,G as F}from"./index-DiwOiBct.js";const G=`
varying vec2 v_texcoord;
void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    v_texcoord = uv;
}
`,q=`
varying vec2 v_texcoord;

uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform float u_pixelRatio;

uniform float u_shapeSize;
uniform float u_roundness;
uniform float u_borderSize;
uniform float u_circleSize;
uniform float u_circleEdge;

#ifndef PI
#define PI 3.1415926535897932384626433832795
#endif
#ifndef TWO_PI
#define TWO_PI 6.2831853071795864769252867665590
#endif

#ifndef VAR
#define VAR 0
#endif

#ifndef FNC_COORD
#define FNC_COORD
vec2 coord(in vec2 p) {
    p = p / u_resolution.xy;
    if (u_resolution.x > u_resolution.y) {
        p.x *= u_resolution.x / u_resolution.y;
        p.x += (u_resolution.y - u_resolution.x) / u_resolution.y / 2.0;
    } else {
        p.y *= u_resolution.y / u_resolution.x;
        p.y += (u_resolution.x - u_resolution.y) / u_resolution.x / 2.0;
    }
    p -= 0.5;
    p *= vec2(-1.0, 1.0);
    return p;
}
#endif

#define st0 coord(gl_FragCoord.xy)
#define mx coord(u_mouse * u_pixelRatio)

float sdRoundRect(vec2 p, vec2 b, float r) {
    vec2 d = abs(p - 0.5) * 4.2 - b + vec2(r);
    return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r;
}
float sdCircle(in vec2 st, in vec2 center) {
    return length(st - center) * 2.0;
}
float sdPoly(in vec2 p, in float w, in int sides) {
    float a = atan(p.x, p.y) + PI;
    float r = TWO_PI / float(sides);
    float d = cos(floor(0.5 + a / r) * r - a) * length(max(abs(p) * 1.0, 0.0));
    return d * 2.0 - w;
}

float aastep(float threshold, float value) {
    float afwidth = length(vec2(dFdx(value), dFdy(value))) * 0.70710678118654757;
    return smoothstep(threshold - afwidth, threshold + afwidth, value);
}
float fill(in float x) { return 1.0 - aastep(0.0, x); }
float fill(float x, float size, float edge) {
    return 1.0 - smoothstep(size - edge, size + edge, x);
}
float stroke(in float d, in float t) { return (1.0 - aastep(t, abs(d))); }
float stroke(float x, float size, float w, float edge) {
    float d = smoothstep(size - edge, size + edge, x + w * 0.5) - smoothstep(size - edge, size + edge, x - w * 0.5);
    return clamp(d, 0.0, 1.0);
}

float strokeAA(float x, float size, float w, float edge) {
    float afwidth = length(vec2(dFdx(x), dFdy(x))) * 0.70710678;
    float d = smoothstep(size - edge - afwidth, size + edge + afwidth, x + w * 0.5)
            - smoothstep(size - edge - afwidth, size + edge + afwidth, x - w * 0.5);
    return clamp(d, 0.0, 1.0);
}

void main() {
    vec2 st = st0 + 0.5;
    vec2 posMouse = mx * vec2(1., -1.) + 0.5;

    float size = u_shapeSize;
    float roundness = u_roundness;
    float borderSize = u_borderSize;
    float circleSize = u_circleSize;
    float circleEdge = u_circleEdge;

    float sdfCircle = fill(
        sdCircle(st, posMouse),
        circleSize,
        circleEdge
    );

    float sdf;
    if (VAR == 0) {
        sdf = sdRoundRect(st, vec2(size), roundness);
        sdf = strokeAA(sdf, 0.0, borderSize, sdfCircle) * 4.0;
    } else if (VAR == 1) {
        sdf = sdCircle(st, vec2(0.5));
        sdf = fill(sdf, 0.6, sdfCircle) * 1.2;
    } else if (VAR == 2) {
        sdf = sdCircle(st, vec2(0.5));
        sdf = strokeAA(sdf, 0.58, 0.02, sdfCircle) * 4.0;
    } else if (VAR == 3) {
        sdf = sdPoly(st - vec2(0.5, 0.45), 0.3, 3);
        sdf = fill(sdf, 0.05, sdfCircle) * 1.4;
    }

    vec3 color = vec3(1.0);
    float alpha = sdf;
    gl_FragColor = vec4(color.rgb, alpha);
}
`,N=({className:O="",variation:m=0,pixelRatioProp:v=2,shapeSize:p=1.2,roundness:x=.4,borderSize:h=.05,circleSize:_=.3,circleEdge:g=.5})=>{const w=P.useRef(null);return P.useEffect(()=>{const e=w.current;if(!e)return;let l=!0,z,f=0,R=0;const u=new c,n=new c,y=new c;let i=1,r=1;const C=new L,s=new I;s.position.z=1;const t=new W({alpha:!0});if(t.setClearColor(0,0),!e)return;e.appendChild(t.domElement);const V=new j(1,1),S=new k({vertexShader:G,fragmentShader:q,uniforms:{u_mouse:{value:n},u_resolution:{value:y},u_pixelRatio:{value:v},u_shapeSize:{value:p},u_roundness:{value:x},u_borderSize:{value:h},u_circleSize:{value:_},u_circleEdge:{value:g}},defines:{VAR:m},transparent:!0}),E=new T(V,S);C.add(E);const a=o=>{if(!e)return;const M=e.getBoundingClientRect();u.set(o.clientX-M.left,o.clientY-M.top)};document.addEventListener("mousemove",a),document.addEventListener("pointermove",a);const d=()=>{if(!l)return;i=e.clientWidth,r=e.clientHeight;const o=Math.min(window.devicePixelRatio,2);t.setSize(i,r),t.setPixelRatio(o),s.left=-i/2,s.right=i/2,s.top=r/2,s.bottom=-r/2,s.updateProjectionMatrix(),E.scale.set(i,r,1),y.set(i,r).multiplyScalar(o),S.uniforms.u_pixelRatio.value=o};d(),window.addEventListener("resize",d);const b=new ResizeObserver(()=>{l&&d()});b.observe(e);const A=()=>{if(!l)return;f=performance.now()*.001;const o=f-R;R=f,n.x=F.damp(n.x,u.x,8,o),n.y=F.damp(n.y,u.y,8,o),t.render(C,s),z=requestAnimationFrame(A)};return A(),()=>{l=!1,cancelAnimationFrame(z),window.removeEventListener("resize",d),b.disconnect(),document.removeEventListener("mousemove",a),document.removeEventListener("pointermove",a),e.contains(t.domElement)&&e.removeChild(t.domElement),t.dispose(),t.forceContextLoss()}},[m,v,p,x,h,_,g]),D.jsx("div",{className:O,ref:w,style:{width:"100%",height:"100%"}})};export{N as default};
