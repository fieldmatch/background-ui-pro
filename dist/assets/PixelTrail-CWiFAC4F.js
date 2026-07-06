import{r as f,X as y,j as o,f as p,N as v,Y as m,s as C}from"./index-DiwOiBct.js";import{a as M,C as T,u as g}from"./react-three-fiber.esm-DZJdf01T.js";import{s as j}from"./shaderMaterial-Cw5LuVWz.js";function b(l,t,e=.9){return t*e+l*(1-e)}const z=l=>Math.sqrt(1-Math.pow(l-1,2));class S{constructor({size:t=256,maxAge:e=750,radius:s=.3,intensity:r=.2,interpolate:a=0,smoothing:c=0,minForce:i=.3,blend:n="screen",ease:h=z}={}){this.size=t,this.maxAge=e,this.radius=s,this.intensity=r,this.ease=h,this.interpolate=a,this.smoothing=c,this.minForce=i,this.blend=n,this.trail=[],this.force=0,this.initTexture()}initTexture(){this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=this.size;const t=this.canvas.getContext("2d");if(t===null)throw new Error("2D not available");this.ctx=t,this.ctx.fillStyle="black",this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height),this.texture=new y(this.canvas),this.canvas.id="touchTexture",this.canvas.style.width=this.canvas.style.height=`${this.canvas.width}px`}update(t){this.clear(),this.trail.forEach((e,s)=>{e.age+=t*1e3,e.age>this.maxAge&&this.trail.splice(s,1)}),this.trail.length||(this.force=0),this.trail.forEach(e=>{this.drawTouch(e)}),this.texture.needsUpdate=!0}clear(){this.ctx.globalCompositeOperation="source-over",this.ctx.fillStyle="black",this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height)}addTouch(t){const e=this.trail[this.trail.length-1];if(e){const s=e.x-t.x,r=e.y-t.y,a=s*s+r*r,c=Math.max(this.minForce,Math.min(a*1e4,1));if(this.force=b(c,this.force,this.smoothing),this.interpolate){const i=Math.ceil(a/Math.pow(this.radius*.5/this.interpolate,2));if(i>1)for(let n=1;n<i;n++)this.trail.push({x:e.x-s/i*n,y:e.y-r/i*n,age:0,force:c})}}this.trail.push({x:t.x,y:t.y,age:0,force:this.force})}drawTouch(t){const e={x:t.x*this.size,y:(1-t.y)*this.size};let s=1;t.age<this.maxAge*.3?s=this.ease(t.age/(this.maxAge*.3)):s=this.ease(1-(t.age-this.maxAge*.3)/(this.maxAge*.7)),s*=t.force,this.ctx.globalCompositeOperation=this.blend;const r=this.size*this.radius*s,a=this.ctx.createRadialGradient(e.x,e.y,Math.max(0,r*.25),e.x,e.y,Math.max(0,r));a.addColorStop(0,`rgba(255, 255, 255, ${this.intensity})`),a.addColorStop(1,"rgba(0, 0, 0, 0.0)"),this.ctx.beginPath(),this.ctx.fillStyle=a,this.ctx.arc(e.x,e.y,Math.max(0,r),0,Math.PI*2),this.ctx.fill()}}function U(l={}){const{size:t,maxAge:e,radius:s,intensity:r,interpolate:a,smoothing:c,minForce:i,blend:n,ease:h}=l,u=f.useMemo(()=>new S(l),[t,e,s,r,a,c,i,n,h]);M((x,w)=>void u.update(w));const d=f.useCallback(x=>u.addTouch(x.uv),[u]);return[u.texture,d]}const A=({id:l="goo-filter",strength:t=10})=>o.jsx("svg",{className:"goo-filter-container",children:o.jsx("defs",{children:o.jsxs("filter",{id:l,children:[o.jsx("feGaussianBlur",{in:"SourceGraphic",stdDeviation:t,result:"blur"}),o.jsx("feColorMatrix",{in:"blur",type:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9",result:"goo"}),o.jsx("feComposite",{in:"SourceGraphic",in2:"goo",operator:"atop"})]})})}),E=j({resolution:new C,mouseTrail:null,gridSize:100,pixelColor:new p("#ffffff")},`
    varying vec2 vUv;
    void main() {
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,`
    uniform vec2 resolution;
    uniform sampler2D mouseTrail;
    uniform float gridSize;
    uniform vec3 pixelColor;

    vec2 coverUv(vec2 uv) {
      vec2 s = resolution.xy / max(resolution.x, resolution.y);
      vec2 newUv = (uv - 0.5) * s + 0.5;
      return clamp(newUv, 0.0, 1.0);
    }

    float sdfCircle(vec2 p, float r) {
        return length(p - 0.5) - r;
    }

    void main() {
      vec2 screenUv = gl_FragCoord.xy / resolution;
      vec2 uv = coverUv(screenUv);

      vec2 gridUv = fract(uv * gridSize);
      vec2 gridUvCenter = (floor(uv * gridSize) + 0.5) / gridSize;

      float trail = texture2D(mouseTrail, gridUvCenter).r;

      gl_FragColor = vec4(pixelColor, trail);
    }
  `);function F({gridSize:l,trailSize:t,maxAge:e,interpolate:s,easingFunction:r,pixelColor:a}){const c=g(x=>x.size),i=g(x=>x.viewport),n=f.useMemo(()=>new E,[]);n.uniforms.pixelColor.value=new p(a);const[h,u]=U({size:512,radius:t,maxAge:e,interpolate:s||.1,ease:r||(x=>x)});h&&(h.minFilter=v,h.magFilter=v,h.wrapS=m,h.wrapT=m);const d=Math.max(i.width,i.height)/2;return o.jsxs("mesh",{scale:[d,d,1],onPointerMove:u,children:[o.jsx("planeGeometry",{args:[2,2]}),o.jsx("primitive",{object:n,gridSize:l,resolution:[c.width*i.dpr,c.height*i.dpr],mouseTrail:h})]})}function N({gridSize:l=40,trailSize:t=.1,maxAge:e=250,interpolate:s=5,easingFunction:r=u=>u,canvasProps:a={},glProps:c={antialias:!1,powerPreference:"high-performance",alpha:!0},gooeyFilter:i,color:n="#ffffff",className:h=""}){return o.jsxs(o.Fragment,{children:[i&&o.jsx(A,{id:i.id,strength:i.strength}),o.jsx(T,{...a,gl:c,className:`pixel-canvas ${h}`,style:i?{filter:`url(#${i.id})`}:void 0,children:o.jsx(F,{gridSize:l,trailSize:t,maxAge:e,interpolate:s,easingFunction:r,pixelColor:n})})]})}export{N as default};
