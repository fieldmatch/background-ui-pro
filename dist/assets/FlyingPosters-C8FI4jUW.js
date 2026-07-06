var x=Object.defineProperty;var y=(n,e,t)=>e in n?x(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var i=(n,e,t)=>y(n,typeof e!="symbol"?e+"":e,t);import{r as d,j as w}from"./index-DiwOiBct.js";import{R as z,T as E,P as S,M as T}from"./Mesh-DA-8kwgy.js";import{C as M}from"./Camera-TVH5y2O5.js";import{P as L}from"./Plane-DqGVorLl.js";import{T as P}from"./Texture-BkQWYNP2.js";const R=`
precision highp float;

attribute vec3 position;
attribute vec2 uv;
attribute vec3 normal;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;

uniform float uPosition;
uniform float uTime;
uniform float uSpeed;
uniform vec3 distortionAxis;
uniform vec3 rotationAxis;
uniform float uDistortion;

varying vec2 vUv;
varying vec3 vNormal;

float PI = 3.141592653589793238;
mat4 rotationMatrix(vec3 axis, float angle) {
    axis = normalize(axis);
    float s = sin(angle);
    float c = cos(angle);
    float oc = 1.0 - c;
    
    return mat4(
      oc * axis.x * axis.x + c,         oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,  0.0,
      oc * axis.x * axis.y + axis.z * s,oc * axis.y * axis.y + c,           oc * axis.y * axis.z - axis.x * s,  0.0,
      oc * axis.z * axis.x - axis.y * s,oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c,           0.0,
      0.0,                              0.0,                                0.0,                                1.0
    );
}

vec3 rotate(vec3 v, vec3 axis, float angle) {
  mat4 m = rotationMatrix(axis, angle);
  return (m * vec4(v, 1.0)).xyz;
}

float qinticInOut(float t) {
  return t < 0.5
    ? 16.0 * pow(t, 5.0)
    : -0.5 * abs(pow(2.0 * t - 2.0, 5.0)) + 1.0;
}

void main() {
  vUv = uv;
  
  float norm = 0.5;
  vec3 newpos = position;
  float offset = (dot(distortionAxis, position) + norm / 2.) / norm;
  float localprogress = clamp(
    (fract(uPosition * 5.0 * 0.01) - 0.01 * uDistortion * offset) / (1. - 0.01 * uDistortion),
    0.,
    2.
  );
  localprogress = qinticInOut(localprogress) * PI;
  newpos = rotate(newpos, rotationAxis, localprogress);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(newpos, 1.0);
}
`,D=`
precision highp float;

uniform vec2 uImageSize;
uniform vec2 uPlaneSize;
uniform sampler2D tMap;

varying vec2 vUv;

void main() {
  vec2 imageSize = uImageSize;
  vec2 planeSize = uPlaneSize;

  float imageAspect = imageSize.x / imageSize.y;
  float planeAspect = planeSize.x / planeSize.y;
  vec2 scale = vec2(1.0, 1.0);

  if (planeAspect > imageAspect) {
      scale.x = imageAspect / planeAspect;
  } else {
      scale.y = planeAspect / imageAspect;
  }

  vec2 uv = vUv * scale + (1.0 - scale) * 0.5;

  gl_FragColor = texture2D(tMap, uv);
}
`;function A(n,{include:e,exclude:t}={}){const r=s=>{const o=new Set;do for(const a of Reflect.ownKeys(s))o.add([s,a]);while((s=Reflect.getPrototypeOf(s))&&s!==Object.prototype);return o},h=s=>{const o=a=>typeof a=="string"?s===a:a.test(s.toString());return e?e.some(o):t?!t.some(o):!0};for(const[s,o]of r(n.constructor.prototype)){if(o==="constructor"||!h(o))continue;const a=Reflect.getOwnPropertyDescriptor(s,o);a&&typeof a.value=="function"&&(n[o]=n[o].bind(n))}return n}function W(n,e,t){return n+(e-n)*t}function I(n,e,t,r,h,s=!1){const a=(n-e)/(t-e)*(h-r)+r;return s?Math.round(a):a}class H{constructor({gl:e,geometry:t,scene:r,screen:h,viewport:s,image:o,length:a,index:p,planeWidth:c,planeHeight:l,distortion:u}){i(this,"gl");i(this,"geometry");i(this,"scene");i(this,"screen");i(this,"viewport");i(this,"image");i(this,"length");i(this,"index");i(this,"planeWidth");i(this,"planeHeight");i(this,"distortion");i(this,"program");i(this,"plane");i(this,"extra",0);i(this,"padding",0);i(this,"height",0);i(this,"heightTotal",0);i(this,"y",0);this.gl=e,this.geometry=t,this.scene=r,this.screen=h,this.viewport=s,this.image=o,this.length=a,this.index=p,this.planeWidth=c,this.planeHeight=l,this.distortion=u,this.createShader(),this.createMesh(),this.onResize()}createShader(){const e=new P(this.gl,{generateMipmaps:!1});this.program=new S(this.gl,{depthTest:!1,depthWrite:!1,fragment:D,vertex:R,uniforms:{tMap:{value:e},uPosition:{value:0},uPlaneSize:{value:[0,0]},uImageSize:{value:[0,0]},uSpeed:{value:0},rotationAxis:{value:[0,1,0]},distortionAxis:{value:[1,1,0]},uDistortion:{value:this.distortion},uViewportSize:{value:[this.viewport.width,this.viewport.height]},uTime:{value:0}},cullFace:!1});const t=new Image;t.crossOrigin="anonymous",t.src=this.image,t.onload=()=>{e.image=t,this.program.uniforms.uImageSize.value=[t.naturalWidth,t.naturalHeight]}}createMesh(){this.plane=new T(this.gl,{geometry:this.geometry,program:this.program}),this.plane.setParent(this.scene)}setScale(){this.plane.scale.x=this.viewport.width*this.planeWidth/this.screen.width,this.plane.scale.y=this.viewport.height*this.planeHeight/this.screen.height,this.plane.position.x=0,this.program.uniforms.uPlaneSize.value=[this.plane.scale.x,this.plane.scale.y]}onResize({screen:e,viewport:t}={}){e&&(this.screen=e),t&&(this.viewport=t,this.program.uniforms.uViewportSize.value=[t.width,t.height]),this.setScale(),this.padding=5,this.height=this.plane.scale.y+this.padding,this.heightTotal=this.height*this.length,this.y=-this.heightTotal/2+(this.index+.5)*this.height}update(e){this.plane.position.y=this.y-e.current-this.extra;const t=I(this.plane.position.y,-this.viewport.height,this.viewport.height,5,15);this.program.uniforms.uPosition.value=t,this.program.uniforms.uTime.value+=.04,this.program.uniforms.uSpeed.value=e.current;const r=this.plane.scale.y,h=this.viewport.height,s=this.plane.position.y+r/2,o=this.plane.position.y-r/2;s<-h/2?this.extra-=this.heightTotal:o>h/2&&(this.extra+=this.heightTotal)}}class U{constructor({container:e,canvas:t,items:r,planeWidth:h,planeHeight:s,distortion:o,scrollEase:a,cameraFov:p,cameraZ:c}){i(this,"container");i(this,"canvas");i(this,"items");i(this,"planeWidth");i(this,"planeHeight");i(this,"distortion");i(this,"scroll");i(this,"cameraFov");i(this,"cameraZ");i(this,"renderer");i(this,"gl");i(this,"camera");i(this,"scene");i(this,"planeGeometry");i(this,"medias");i(this,"screen");i(this,"viewport");i(this,"isDown",!1);i(this,"start",0);i(this,"loaded",0);this.container=e,this.canvas=t,this.items=r,this.planeWidth=h,this.planeHeight=s,this.distortion=o,this.scroll={ease:a,current:0,target:0,last:0},this.cameraFov=p,this.cameraZ=c,A(this),this.createRenderer(),this.createCamera(),this.createScene(),this.onResize(),this.createGeometry(),this.createMedias(),this.update(),this.addEventListeners(),this.createPreloader()}createRenderer(){this.renderer=new z({canvas:this.canvas,alpha:!0,antialias:!0,dpr:Math.min(window.devicePixelRatio,2)}),this.gl=this.renderer.gl}createCamera(){this.camera=new M(this.gl),this.camera.fov=this.cameraFov,this.camera.position.z=this.cameraZ}createScene(){this.scene=new E}createGeometry(){this.planeGeometry=new L(this.gl,{heightSegments:1,widthSegments:100})}createMedias(){this.medias=this.items.map((e,t)=>new H({gl:this.gl,geometry:this.planeGeometry,scene:this.scene,screen:this.screen,viewport:this.viewport,image:e,length:this.items.length,index:t,planeWidth:this.planeWidth,planeHeight:this.planeHeight,distortion:this.distortion}))}createPreloader(){this.loaded=0,this.items.forEach(e=>{const t=new Image;t.crossOrigin="anonymous",t.src=e,t.onload=()=>{++this.loaded===this.items.length&&(document.documentElement.classList.remove("loading"),document.documentElement.classList.add("loaded"))}})}onResize(){var s;const e=this.container.getBoundingClientRect();this.screen={width:e.width,height:e.height},this.renderer.setSize(this.screen.width,this.screen.height),this.camera.perspective({aspect:this.gl.canvas.width/this.gl.canvas.height});const t=this.camera.fov*Math.PI/180,r=2*Math.tan(t/2)*this.camera.position.z,h=r*this.camera.aspect;this.viewport={width:h,height:r},(s=this.medias)==null||s.forEach(o=>o.onResize({screen:this.screen,viewport:this.viewport}))}onTouchDown(e){this.isDown=!0,this.scroll.position=this.scroll.current,this.start=e instanceof TouchEvent?e.touches[0].clientY:e.clientY}onTouchMove(e){if(!this.isDown||!this.scroll.position)return;const t=e instanceof TouchEvent?e.touches[0].clientY:e.clientY,r=(this.start-t)*.1;this.scroll.target=this.scroll.position+r}onTouchUp(){this.isDown=!1}onWheel(e){this.scroll.target+=e.deltaY*.005}update(){var e;this.scroll.current=W(this.scroll.current,this.scroll.target,this.scroll.ease),(e=this.medias)==null||e.forEach(t=>t.update(this.scroll)),this.renderer.render({scene:this.scene,camera:this.camera}),this.scroll.last=this.scroll.current,requestAnimationFrame(this.update)}addEventListeners(){window.addEventListener("resize",this.onResize),window.addEventListener("wheel",this.onWheel),window.addEventListener("mousedown",this.onTouchDown),window.addEventListener("mousemove",this.onTouchMove),window.addEventListener("mouseup",this.onTouchUp),window.addEventListener("touchstart",this.onTouchDown),window.addEventListener("touchmove",this.onTouchMove),window.addEventListener("touchend",this.onTouchUp)}destroy(){window.removeEventListener("resize",this.onResize),window.removeEventListener("wheel",this.onWheel),window.removeEventListener("mousedown",this.onTouchDown),window.removeEventListener("mousemove",this.onTouchMove),window.removeEventListener("mouseup",this.onTouchUp),window.removeEventListener("touchstart",this.onTouchDown),window.removeEventListener("touchmove",this.onTouchMove),window.removeEventListener("touchend",this.onTouchUp)}}function j({items:n=[],planeWidth:e=320,planeHeight:t=320,distortion:r=3,scrollEase:h=.01,cameraFov:s=45,cameraZ:o=20,className:a,...p}){const c=d.useRef(null),l=d.useRef(null),u=d.useRef(null);return d.useEffect(()=>{if(!(!c.current||!l.current))return u.current=new U({container:c.current,canvas:l.current,items:n,planeWidth:e,planeHeight:t,distortion:r,scrollEase:h,cameraFov:s,cameraZ:o}),()=>{var m;(m=u.current)==null||m.destroy(),u.current=null}},[n,e,t,r,h,s,o]),d.useEffect(()=>{if(!l.current)return;const m=l.current,g=v=>{v.preventDefault(),u.current&&u.current.onWheel(v)},f=v=>{v.preventDefault()};return m.addEventListener("wheel",g,{passive:!1}),m.addEventListener("touchmove",f,{passive:!1}),()=>{m.removeEventListener("wheel",g),m.removeEventListener("touchmove",f)}},[]),w.jsx("div",{ref:c,className:`posters-container ${a??""}`,...p,children:w.jsx("canvas",{ref:l,className:"posters-canvas"})})}export{j as default};
