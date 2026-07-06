import{r as M,j as X}from"./index-DiwOiBct.js";import{R as q,P as L,M as w}from"./Mesh-DA-8kwgy.js";import{T as j}from"./Triangle-B8iEg8FO.js";import{T as G}from"./Texture-BkQWYNP2.js";import{C as $}from"./Color-YRkaOI4u.js";class Y{constructor(e,{width:i=e.canvas.width,height:r=e.canvas.height,target:d=e.FRAMEBUFFER,color:a=1,depth:f=!0,stencil:h=!1,depthTexture:p=!1,wrapS:E=e.CLAMP_TO_EDGE,wrapT:R=e.CLAMP_TO_EDGE,wrapR:T=e.CLAMP_TO_EDGE,minFilter:m=e.LINEAR,magFilter:x=m,type:D=e.UNSIGNED_BYTE,format:g=e.RGBA,internalFormat:C=g,unpackAlignment:S,premultiplyAlpha:B}={}){this.gl=e,this.width=i,this.height=r,this.depth=f,this.stencil=h,this.buffer=this.gl.createFramebuffer(),this.target=d,this.gl.renderer.bindFramebuffer(this),this.textures=[];const b=[];for(let n=0;n<a;n++)this.textures.push(new G(e,{width:i,height:r,wrapS:E,wrapT:R,wrapR:T,minFilter:m,magFilter:x,type:D,format:g,internalFormat:C,unpackAlignment:S,premultiplyAlpha:B,flipY:!1,generateMipmaps:!1})),this.textures[n].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+n,this.gl.TEXTURE_2D,this.textures[n].texture,0),b.push(this.gl.COLOR_ATTACHMENT0+n);b.length>1&&this.gl.renderer.drawBuffers(b),this.texture=this.textures[0],p&&(this.gl.renderer.isWebgl2||this.gl.renderer.getExtension("WEBGL_depth_texture"))?(this.depthTexture=new G(e,{width:i,height:r,minFilter:this.gl.NEAREST,magFilter:this.gl.NEAREST,format:this.stencil?this.gl.DEPTH_STENCIL:this.gl.DEPTH_COMPONENT,internalFormat:e.renderer.isWebgl2?this.stencil?this.gl.DEPTH24_STENCIL8:this.gl.DEPTH_COMPONENT16:this.gl.DEPTH_COMPONENT,type:this.stencil?this.gl.UNSIGNED_INT_24_8:this.gl.UNSIGNED_INT}),this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.stencil?this.gl.DEPTH_STENCIL_ATTACHMENT:this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(f&&!h&&(this.depthBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,i,r),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.RENDERBUFFER,this.depthBuffer)),h&&!f&&(this.stencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,i,r),this.gl.framebufferRenderbuffer(this.target,this.gl.STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.stencilBuffer)),f&&h&&(this.depthStencilBuffer=this.gl.createRenderbuffer(),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,i,r),this.gl.framebufferRenderbuffer(this.target,this.gl.DEPTH_STENCIL_ATTACHMENT,this.gl.RENDERBUFFER,this.depthStencilBuffer))),this.gl.renderer.bindFramebuffer({target:this.target})}setSize(e,i){if(!(this.width===e&&this.height===i)){this.width=e,this.height=i,this.gl.renderer.bindFramebuffer(this);for(let r=0;r<this.textures.length;r++)this.textures[r].width=e,this.textures[r].height=i,this.textures[r].needsUpdate=!0,this.textures[r].update(),this.gl.framebufferTexture2D(this.target,this.gl.COLOR_ATTACHMENT0+r,this.gl.TEXTURE_2D,this.textures[r].texture,0);this.depthTexture?(this.depthTexture.width=e,this.depthTexture.height=i,this.depthTexture.needsUpdate=!0,this.depthTexture.update(),this.gl.framebufferTexture2D(this.target,this.gl.DEPTH_ATTACHMENT,this.gl.TEXTURE_2D,this.depthTexture.texture,0)):(this.depthBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_COMPONENT16,e,i)),this.stencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.stencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.STENCIL_INDEX8,e,i)),this.depthStencilBuffer&&(this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,this.depthStencilBuffer),this.gl.renderbufferStorage(this.gl.RENDERBUFFER,this.gl.DEPTH_STENCIL,e,i))),this.gl.renderer.bindFramebuffer({target:this.target})}}}const I=12,_=8,k=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,V=`#version 300 es
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColors[${_}];
uniform int uColorCount;
uniform int uStrandCount;
uniform float uSpeed;
uniform float uAmplitude;
uniform float uWaviness;
uniform float uThickness;
uniform float uGlow;
uniform float uTaper;
uniform float uSpread;
uniform float uHueShift;
uniform float uIntensity;
uniform float uOpacity;
uniform float uScale;
uniform float uSaturation;

out vec4 fragColor;

const float PI = 3.14159265;

vec3 spectrum(float t) {
  return 0.5 + 0.5 * cos(2.0 * PI * (t + vec3(0.00, 0.33, 0.67)));
}

vec3 samplePalette(float t) {
  t = fract(t);
  float scaled = t * float(uColorCount);
  int idx = int(floor(scaled));
  float blend = fract(scaled);
  int nextIdx = idx + 1;
  if (nextIdx >= uColorCount) nextIdx = 0;
  return mix(uColors[idx], uColors[nextIdx], blend);
}

vec3 strandColor(float t) {
  if (uColorCount > 0) return samplePalette(t);
  return spectrum(t);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  uv /= max(uScale, 0.0001);

  float e = 0.06 + uIntensity * 0.94;
  float env = pow(max(cos(uv.x * PI * 1.3), 0.0), uTaper);

  vec3 col = vec3(0.0);

  for (int i = 0; i < ${I}; i++) {
    if (i >= uStrandCount) break;

    float fi = float(i);
    float ph = fi * 1.7 * uSpread;
    float freq = (2.0 + fi * 0.35) * uWaviness;
    float spd = 1.4 + fi * 1.2;

    float tt = uTime * uSpeed;
    float w = sin(uv.x * freq + tt * spd + ph) * 0.60
            + sin(uv.x * freq * 1.1 - tt * spd * 0.7 + ph * 1.7) * 0.40;

    float amp = (0.1 + 0.02 * e) * env * uAmplitude;
    float y = w * amp;

    float d = abs(uv.y - y);
    float thick = (0.001 + 0.05 * e) * (0.35 + env) * uThickness;
    float g = thick / (d + thick * 0.45);
    g = g * g;

    float h = fi / float(uStrandCount) + uv.x * 0.30 + uTime * 0.04 + uHueShift;
    col += strandColor(h) * g * env;
  }

  col *= 0.45 + 0.7 * e;
  col = 1.0 - exp(-col * uGlow);

  float gray = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = max(mix(vec3(gray), col, uSaturation), 0.0);

  float lum = max(max(col.r, col.g), col.b);
  float alpha = clamp(lum, 0.0, 1.0) * uOpacity;

  fragColor = vec4(col * uOpacity, alpha);
}
`,J=`#version 300 es
precision highp float;

uniform sampler2D uScene;
uniform vec2 uResolution;
uniform float uRadius;
uniform float uRefraction;
uniform float uDispersion;

out vec4 fragColor;

vec2 toUv(vec2 p) {
  return p * (uResolution.y / uResolution) + 0.5;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  float d = length(p);
  float r = uRadius;

  float edge = fwidth(d) * 1.5;
  float mask = 1.0 - smoothstep(r - edge, r + edge, d);
  if (mask <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }

  // sphere height: 0 at the rim, 1 at the center
  float z = sqrt(max(r * r - d * d, 0.0)) / r;
  float nd = d / r; // 0 at the center, 1 at the rim

  // refraction is confined to a narrow band near the rim; the rest stays undistorted
  vec2 dir = d > 0.0 ? p / d : vec2(0.0);
  float lens = smoothstep(0.85, 1.0, nd) * pow(nd, 6.0);
  vec2 offset = -dir * lens * uRefraction * 0.15;
  vec2 disp = -dir * lens * uDispersion * 0.012;

  vec3 light;
  light.r = texture(uScene, toUv(p + offset - disp)).r;
  light.g = texture(uScene, toUv(p + offset)).g;
  light.b = texture(uScene, toUv(p + offset + disp)).b;

  // neutral fresnel rim (no color tint so the glass stays clear)
  float fres = pow(1.0 - z, 3.0);
  vec3 rim = vec3(1.0) * fres * 0.18;

  // specular highlight from the upper-left
  vec2 lightDir = normalize(vec2(-0.55, 0.6));
  float spec = pow(max(dot(p / max(r, 1e-4), lightDir), 0.0), 6.0);
  spec *= smoothstep(r, r * 0.55, d);

  vec3 emissive = light + rim + vec3(spec) * 0.4;
  float emissiveA = clamp(max(max(emissive.r, emissive.g), emissive.b), 0.0, 1.0);

  // almost clear glass body: only a faint neutral darkening, mostly near the rim
  float bodyA = 0.05 + fres * 0.05;

  // composite emissive light over the clear body (premultiplied)
  float outA = emissiveA + bodyA * (1.0 - emissiveA);
  vec3 outRGB = emissive;

  outRGB *= mask;
  outA *= mask;

  fragColor = vec4(outRGB, outA);
}
`,W=c=>{const e=c&&c.length?c:["#ffffff"],i=[];for(let r=0;r<_;r++){const d=e[r]??e[e.length-1],a=new $(d);i.push([a.r,a.g,a.b])}return i};function re({colors:c=["#FF4242","#7C3AED","#06B6D4","#EAB308"],count:e=3,speed:i=.5,amplitude:r=1,waviness:d=1,thickness:a=.7,glow:f=2.6,taper:h=3,spread:p=1,hueShift:E=0,intensity:R=.6,saturation:T=1.5,opacity:m=1,scale:x=1.5,glass:D=!1,refraction:g=1,dispersion:C=1,glassSize:S=1,className:B="",style:b}){const n=M.useRef({colors:c,count:e,speed:i,amplitude:r,waviness:d,thickness:a,glow:f,taper:h,spread:p,hueShift:E,intensity:R,saturation:T,opacity:m,scale:x,glass:D,refraction:g,dispersion:C,glassSize:S});n.current={colors:c,count:e,speed:i,amplitude:r,waviness:d,thickness:a,glow:f,taper:h,spread:p,hueShift:E,intensity:R,saturation:T,opacity:m,scale:x,glass:D,refraction:g,dispersion:C,glassSize:S};const U=M.useRef(null);return M.useEffect(()=>{const o=U.current;if(!o)return;const N=new q({alpha:!0,premultipliedAlpha:!0,antialias:!0}),u=N.gl;u.clearColor(0,0,0,0),u.enable(u.BLEND),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),u.canvas.style.backgroundColor="transparent";const A=new j(u);A.attributes.uv&&delete A.attributes.uv;const s=new L(u,{vertex:k,fragment:V,uniforms:{uTime:{value:0},uResolution:{value:[o.offsetWidth,o.offsetHeight]},uColors:{value:W(n.current.colors)},uColorCount:{value:Math.min(n.current.colors.length,_)},uStrandCount:{value:Math.min(n.current.count,I)},uSpeed:{value:i},uAmplitude:{value:r},uWaviness:{value:d},uThickness:{value:a},uGlow:{value:f},uTaper:{value:h},uSpread:{value:p},uHueShift:{value:E},uIntensity:{value:R},uOpacity:{value:m},uScale:{value:x},uSaturation:{value:T}}}),y=new w(u,{geometry:A,program:s}),F=new Y(u,{width:o.offsetWidth,height:o.offsetHeight}),v=new L(u,{vertex:k,fragment:J,uniforms:{uScene:{value:F.texture},uResolution:{value:[o.offsetWidth,o.offsetHeight]},uRadius:{value:.46*S},uRefraction:{value:g},uDispersion:{value:C}}}),z=new w(u,{geometry:A,program:v});o.appendChild(u.canvas);function P(){if(!o)return;const l=o.offsetWidth,t=o.offsetHeight;N.setSize(l,t),s.uniforms.uResolution.value=[l,t],F.setSize(l,t),v.uniforms.uResolution.value=[l,t]}window.addEventListener("resize",P),P();let H=0;const O=l=>{H=requestAnimationFrame(O);const t=n.current;s.uniforms.uTime.value=l*.001,s.uniforms.uColors.value=W(t.colors),s.uniforms.uColorCount.value=Math.min(t.colors.length,_),s.uniforms.uStrandCount.value=Math.min(Math.max(Math.round(t.count),1),I),s.uniforms.uSpeed.value=t.speed,s.uniforms.uAmplitude.value=t.amplitude,s.uniforms.uWaviness.value=t.waviness,s.uniforms.uThickness.value=t.thickness,s.uniforms.uGlow.value=t.glow,s.uniforms.uTaper.value=t.taper,s.uniforms.uSpread.value=t.spread,s.uniforms.uHueShift.value=t.hueShift,s.uniforms.uIntensity.value=t.intensity,s.uniforms.uOpacity.value=t.opacity,s.uniforms.uScale.value=t.scale,s.uniforms.uSaturation.value=t.saturation,t.glass?(N.render({scene:y,target:F}),v.uniforms.uScene.value=F.texture,v.uniforms.uRefraction.value=t.refraction,v.uniforms.uDispersion.value=t.dispersion,v.uniforms.uRadius.value=.46*t.glassSize,N.render({scene:z})):N.render({scene:y})};return H=requestAnimationFrame(O),()=>{var l;cancelAnimationFrame(H),window.removeEventListener("resize",P),o&&u.canvas.parentNode===o&&o.removeChild(u.canvas),(l=u.getExtension("WEBGL_lose_context"))==null||l.loseContext()}},[]),X.jsx("div",{ref:U,className:`strands-container ${B}`,style:b})}export{re as default};
