var z=Object.defineProperty;var S=(a,t,e)=>t in a?z(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var i=(a,t,e)=>S(a,typeof t!="symbol"?t+"":t,e);import{r as v,j as w,P as E,S as C,C as F,N as R,a as T,b as I,M as B,W as P}from"./index-DiwOiBct.js";const A=`
varying vec2 vUv;
uniform float uTime;
uniform float mouse;
uniform float uEnableWaves;

void main() {
    vUv = uv;
    float time = uTime * 5.;

    float waveFactor = uEnableWaves;

    vec3 transformed = position;

    transformed.x += sin(time + position.y) * 0.5 * waveFactor;
    transformed.y += cos(time + position.z) * 0.15 * waveFactor;
    transformed.z += sin(time + position.x) * waveFactor;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}
`,W=`
varying vec2 vUv;
uniform float mouse;
uniform float uTime;
uniform sampler2D uTexture;

void main() {
    float time = uTime;
    vec2 pos = vUv;
    
    float move = sin(time + mouse) * 0.01;
    float r = texture2D(uTexture, pos + cos(time * 2. - time + pos.x) * .01).r;
    float g = texture2D(uTexture, pos + tan(time * .5 + pos.x - time) * .01).g;
    float b = texture2D(uTexture, pos - cos(time * 2. + time + pos.y) * .01).b;
    float a = texture2D(uTexture, pos).a;
    gl_FragColor = vec4(r, g, b, a);
}
`;function M(a,t,e,s,n){return(a-t)/(e-t)*(n-s)+s}const b=typeof window<"u"?window.devicePixelRatio:1;class j{constructor(t,{fontSize:e,fontFamily:s,charset:n,invert:o}={}){i(this,"renderer");i(this,"domElement");i(this,"pre");i(this,"canvas");i(this,"context");i(this,"deg");i(this,"invert");i(this,"fontSize");i(this,"fontFamily");i(this,"charset");i(this,"width",0);i(this,"height",0);i(this,"center",{x:0,y:0});i(this,"mouse",{x:0,y:0});i(this,"cols",0);i(this,"rows",0);this.renderer=t,this.domElement=document.createElement("div"),this.domElement.style.position="absolute",this.domElement.style.top="0",this.domElement.style.left="0",this.domElement.style.width="100%",this.domElement.style.height="100%",this.pre=document.createElement("pre"),this.domElement.appendChild(this.pre),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d"),this.domElement.appendChild(this.canvas),this.deg=0,this.invert=o??!0,this.fontSize=e??12,this.fontFamily=s??"'Courier New', monospace",this.charset=n??" .'`^\",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",this.context&&(this.context.imageSmoothingEnabled=!1,this.context.imageSmoothingEnabled=!1),this.onMouseMove=this.onMouseMove.bind(this),document.addEventListener("mousemove",this.onMouseMove)}setSize(t,e){this.width=t,this.height=e,this.renderer.setSize(t,e),this.reset(),this.center={x:t/2,y:e/2},this.mouse={x:this.center.x,y:this.center.y}}reset(){if(this.context){this.context.font=`${this.fontSize}px ${this.fontFamily}`;const t=this.context.measureText("A").width;this.cols=Math.floor(this.width/(this.fontSize*(t/this.fontSize))),this.rows=Math.floor(this.height/this.fontSize),this.canvas.width=this.cols,this.canvas.height=this.rows,this.pre.style.fontFamily=this.fontFamily,this.pre.style.fontSize=`${this.fontSize}px`,this.pre.style.margin="0",this.pre.style.padding="0",this.pre.style.lineHeight="1em",this.pre.style.position="absolute",this.pre.style.left="50%",this.pre.style.top="50%",this.pre.style.transform="translate(-50%, -50%)",this.pre.style.zIndex="9",this.pre.style.backgroundAttachment="fixed",this.pre.style.mixBlendMode="difference"}}render(t,e){this.renderer.render(t,e);const s=this.canvas.width,n=this.canvas.height;this.context&&(this.context.clearRect(0,0,s,n),this.context.drawImage(this.renderer.domElement,0,0,s,n),this.asciify(this.context,s,n),this.hue())}onMouseMove(t){this.mouse={x:t.clientX*b,y:t.clientY*b}}get dx(){return this.mouse.x-this.center.x}get dy(){return this.mouse.y-this.center.y}hue(){const t=Math.atan2(this.dy,this.dx)*180/Math.PI;this.deg+=(t-this.deg)*.075,this.domElement.style.filter=`hue-rotate(${this.deg.toFixed(1)}deg)`}asciify(t,e,s){const n=t.getImageData(0,0,e,s).data;let o="";for(let h=0;h<s;h++){for(let r=0;r<e;r++){const c=r*4+h*4*e,[l,f,g,y]=[n[c],n[c+1],n[c+2],n[c+3]];if(y===0){o+=" ";continue}let x=(.3*l+.6*f+.1*g)/255,m=Math.floor((1-x)*(this.charset.length-1));this.invert&&(m=this.charset.length-m-1),o+=this.charset[m]}o+=`
`}this.pre.innerHTML=o}dispose(){document.removeEventListener("mousemove",this.onMouseMove)}}class D{constructor(t,{fontSize:e=200,fontFamily:s="Arial",color:n="#fdf9f3"}={}){i(this,"canvas");i(this,"context");i(this,"txt");i(this,"fontSize");i(this,"fontFamily");i(this,"color");i(this,"font");this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d"),this.txt=t,this.fontSize=e,this.fontFamily=s,this.color=n,this.font=`600 ${this.fontSize}px ${this.fontFamily}`}resize(){if(this.context){this.context.font=this.font;const t=this.context.measureText(this.txt),e=Math.ceil(t.width)+20,s=Math.ceil(t.actualBoundingBoxAscent+t.actualBoundingBoxDescent)+20;this.canvas.width=e,this.canvas.height=s}}render(){if(this.context){this.context.clearRect(0,0,this.canvas.width,this.canvas.height),this.context.fillStyle=this.color,this.context.font=this.font;const e=10+this.context.measureText(this.txt).actualBoundingBoxAscent;this.context.fillText(this.txt,10,e)}}get width(){return this.canvas.width}get height(){return this.canvas.height}get texture(){return this.canvas}}class L{constructor({text:t,asciiFontSize:e,textFontSize:s,textColor:n,planeBaseHeight:o,enableWaves:h},r,c,l){i(this,"textString");i(this,"asciiFontSize");i(this,"textFontSize");i(this,"textColor");i(this,"planeBaseHeight");i(this,"container");i(this,"width");i(this,"height");i(this,"enableWaves");i(this,"camera");i(this,"scene");i(this,"mouse");i(this,"textCanvas");i(this,"texture");i(this,"geometry");i(this,"material");i(this,"mesh");i(this,"renderer");i(this,"filter");i(this,"center",{x:0,y:0});i(this,"animationFrameId",0);this.textString=t,this.asciiFontSize=e,this.textFontSize=s,this.textColor=n,this.planeBaseHeight=o,this.container=r,this.width=c,this.height=l,this.enableWaves=h,this.camera=new E(45,this.width/this.height,1,1e3),this.camera.position.z=30,this.scene=new C,this.mouse={x:this.width/2,y:this.height/2},this.onMouseMove=this.onMouseMove.bind(this)}async init(){try{await document.fonts.load('600 200px "IBM Plex Mono"'),await document.fonts.load('500 12px "IBM Plex Mono"')}catch{}await document.fonts.ready,this.setMesh(),this.setRenderer()}setMesh(){this.textCanvas=new D(this.textString,{fontSize:this.textFontSize,fontFamily:"IBM Plex Mono",color:this.textColor}),this.textCanvas.resize(),this.textCanvas.render(),this.texture=new F(this.textCanvas.texture),this.texture.minFilter=R;const t=this.textCanvas.width/this.textCanvas.height,e=this.planeBaseHeight,s=e*t,n=e;this.geometry=new T(s,n,36,36),this.material=new I({vertexShader:A,fragmentShader:W,transparent:!0,uniforms:{uTime:{value:0},mouse:{value:1},uTexture:{value:this.texture},uEnableWaves:{value:this.enableWaves?1:0}}}),this.mesh=new B(this.geometry,this.material),this.scene.add(this.mesh)}setRenderer(){this.renderer=new P({antialias:!1,alpha:!0}),this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.filter=new j(this.renderer,{fontFamily:"IBM Plex Mono",fontSize:this.asciiFontSize,invert:!0}),this.container.appendChild(this.filter.domElement),this.setSize(this.width,this.height),this.container.addEventListener("mousemove",this.onMouseMove),this.container.addEventListener("touchmove",this.onMouseMove)}setSize(t,e){this.width=t,this.height=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.filter.setSize(t,e),this.center={x:t/2,y:e/2}}load(){this.animate()}onMouseMove(t){const e=t.touches?t.touches[0]:t,s=this.container.getBoundingClientRect(),n=e.clientX-s.left,o=e.clientY-s.top;this.mouse={x:n,y:o}}animate(){const t=()=>{this.animationFrameId=requestAnimationFrame(t),this.render()};t()}render(){const t=new Date().getTime()*.001;this.textCanvas.render(),this.texture.needsUpdate=!0,this.mesh.material.uniforms.uTime.value=Math.sin(t),this.updateRotation(),this.filter.render(this.scene,this.camera)}updateRotation(){const t=M(this.mouse.y,0,this.height,.5,-.5),e=M(this.mouse.x,0,this.width,-.5,.5);this.mesh.rotation.x+=(t-this.mesh.rotation.x)*.05,this.mesh.rotation.y+=(e-this.mesh.rotation.y)*.05}clear(){this.scene.traverse(t=>{const e=t;e.isMesh&&([e.material].flat().forEach(s=>{s.dispose(),Object.keys(s).forEach(n=>{const o=s[n];o&&typeof o=="object"&&"dispose"in o&&typeof o.dispose=="function"&&o.dispose()})}),e.geometry.dispose())}),this.scene.clear()}dispose(){cancelAnimationFrame(this.animationFrameId),this.filter&&(this.filter.dispose(),this.filter.domElement.parentNode&&this.container.removeChild(this.filter.domElement)),this.container.removeEventListener("mousemove",this.onMouseMove),this.container.removeEventListener("touchmove",this.onMouseMove),this.clear(),this.renderer&&(this.renderer.dispose(),this.renderer.forceContextLoss())}}function $({text:a="David!",asciiFontSize:t=8,textFontSize:e=200,textColor:s="#fdf9f3",planeBaseHeight:n=8,enableWaves:o=!0}){const h=v.useRef(null),r=v.useRef(null);return v.useEffect(()=>{if(!h.current)return;let c=!1,l=null,f=null;const g=async(x,m,d)=>{const u=new L({text:a,asciiFontSize:t,textFontSize:e,textColor:s,planeBaseHeight:n,enableWaves:o},x,m,d);return await u.init(),u};return(async()=>{const{width:x,height:m}=h.current.getBoundingClientRect();if(x===0||m===0){l=new IntersectionObserver(async([d])=>{if(!c&&d.isIntersecting&&d.boundingClientRect.width>0&&d.boundingClientRect.height>0){const{width:u,height:p}=d.boundingClientRect;l==null||l.disconnect(),l=null,c||(r.current=await g(h.current,u,p),!c&&r.current&&r.current.load())}},{threshold:.1}),l.observe(h.current);return}r.current=await g(h.current,x,m),!c&&r.current&&(r.current.load(),f=new ResizeObserver(d=>{if(!d[0]||!r.current)return;const{width:u,height:p}=d[0].contentRect;u>0&&p>0&&r.current.setSize(u,p)}),f.observe(h.current))})(),()=>{c=!0,l&&l.disconnect(),f&&f.disconnect(),r.current&&(r.current.dispose(),r.current=null)}},[a,t,e,s,n,o]),w.jsx("div",{ref:h,className:"ascii-text-container",style:{position:"absolute",width:"100%",height:"100%"},children:w.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&display=swap');

        .ascii-text-container canvas {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          image-rendering: optimizeSpeed;
          image-rendering: -moz-crisp-edges;
          image-rendering: -o-crisp-edges;
          image-rendering: -webkit-optimize-contrast;
          image-rendering: optimize-contrast;
          image-rendering: crisp-edges;
          image-rendering: pixelated;
        }

        .ascii-text-container pre {
          margin: 0;
          user-select: none;
          padding: 0;
          line-height: 1em;
          text-align: left;
          position: absolute;
          left: 0;
          top: 0;
          background-image: radial-gradient(circle, #ff6188 0%, #fc9867 50%, #ffd866 100%);
          background-attachment: fixed;
          -webkit-text-fill-color: transparent;
          -webkit-background-clip: text;
          z-index: 9;
          mix-blend-mode: difference;
        }
      `})})}export{$ as default};
