import{r as O,j as I}from"./index-DiwOiBct.js";import{G as J,P as K,M as Q,V as w,R as Z,T as $}from"./Mesh-DA-8kwgy.js";import{C as H}from"./Color-YRkaOI4u.js";function tt(r,t){return r[0]=t[0],r[1]=t[1],r}function et(r,t,e){return r[0]=t,r[1]=e,r}function G(r,t,e){return r[0]=t[0]+e[0],r[1]=t[1]+e[1],r}function b(r,t,e){return r[0]=t[0]-e[0],r[1]=t[1]-e[1],r}function rt(r,t,e){return r[0]=t[0]*e[0],r[1]=t[1]*e[1],r}function nt(r,t,e){return r[0]=t[0]/e[0],r[1]=t[1]/e[1],r}function S(r,t,e){return r[0]=t[0]*e,r[1]=t[1]*e,r}function it(r,t){var e=t[0]-r[0],n=t[1]-r[1];return Math.sqrt(e*e+n*n)}function st(r,t){var e=t[0]-r[0],n=t[1]-r[1];return e*e+n*n}function _(r){var t=r[0],e=r[1];return Math.sqrt(t*t+e*e)}function ot(r){var t=r[0],e=r[1];return t*t+e*e}function at(r,t){return r[0]=-t[0],r[1]=-t[1],r}function ct(r,t){return r[0]=1/t[0],r[1]=1/t[1],r}function ut(r,t){var e=t[0],n=t[1],o=e*e+n*n;return o>0&&(o=1/Math.sqrt(o)),r[0]=t[0]*o,r[1]=t[1]*o,r}function ht(r,t){return r[0]*t[0]+r[1]*t[1]}function k(r,t){return r[0]*t[1]-r[1]*t[0]}function lt(r,t,e,n){var o=t[0],s=t[1];return r[0]=o+n*(e[0]-o),r[1]=s+n*(e[1]-s),r}function vt(r,t,e,n,o){const s=Math.exp(-n*o);let m=t[0],d=t[1];return r[0]=e[0]+(m-e[0])*s,r[1]=e[1]+(d-e[1])*s,r}function pt(r,t,e){var n=t[0],o=t[1];return r[0]=e[0]*n+e[3]*o+e[6],r[1]=e[1]*n+e[4]*o+e[7],r}function ft(r,t,e){let n=t[0],o=t[1];return r[0]=e[0]*n+e[4]*o+e[12],r[1]=e[1]*n+e[5]*o+e[13],r}function dt(r,t){return r[0]===t[0]&&r[1]===t[1]}class L extends Array{constructor(t=0,e=t){return super(t,e),this}get x(){return this[0]}get y(){return this[1]}set x(t){this[0]=t}set y(t){this[1]=t}set(t,e=t){return t.length?this.copy(t):(et(this,t,e),this)}copy(t){return tt(this,t),this}add(t,e){return e?G(this,t,e):G(this,this,t),this}sub(t,e){return e?b(this,t,e):b(this,this,t),this}multiply(t){return t.length?rt(this,this,t):S(this,this,t),this}divide(t){return t.length?nt(this,this,t):S(this,this,1/t),this}inverse(t=this){return ct(this,t),this}len(){return _(this)}distance(t){return t?it(this,t):_(this)}squaredLen(){return this.squaredDistance()}squaredDistance(t){return t?st(this,t):ot(this)}negate(t=this){return at(this,t),this}cross(t,e){return e?k(t,e):k(this,t)}scale(t){return S(this,this,t),this}normalize(){return ut(this,this),this}dot(t){return ht(this,t)}equals(t){return dt(this,t)}applyMatrix3(t){return pt(this,this,t),this}applyMatrix4(t){return ft(this,this,t),this}lerp(t,e){return lt(this,this,t,e),this}smoothLerp(t,e,n){return vt(this,this,t,e,n),this}clone(){return new L(this[0],this[1])}fromArray(t,e=0){return this[0]=t[e],this[1]=t[e+1],this}toArray(t=[],e=0){return t[e]=this[0],t[e+1]=this[1],t}}const g=new w;class mt{constructor(t,{points:e,vertex:n=yt,fragment:o=xt,uniforms:s={},attributes:m={}}){this.gl=t,this.points=e,this.count=e.length,this.position=new Float32Array(this.count*3*2),this.prev=new Float32Array(this.count*3*2),this.next=new Float32Array(this.count*3*2);const d=new Float32Array(this.count*1*2),E=new Float32Array(this.count*2*2),y=new Uint16Array((this.count-1)*3*2);for(let v=0;v<this.count;v++){d.set([-1,1],v*2);const a=v/(this.count-1);if(E.set([0,a,1,a],v*4),v===this.count-1)continue;const h=v*2;y.set([h+0,h+1,h+2],(h+0)*3),y.set([h+2,h+1,h+3],(h+1)*3)}const P=this.geometry=new J(t,Object.assign(m,{position:{size:3,data:this.position},prev:{size:3,data:this.prev},next:{size:3,data:this.next},side:{size:1,data:d},uv:{size:2,data:E},index:{size:1,data:y}}));this.updateGeometry(),s.uResolution||(this.resolution=s.uResolution={value:new L}),s.uDPR||(this.dpr=s.uDPR={value:1}),s.uThickness||(this.thickness=s.uThickness={value:1}),s.uColor||(this.color=s.uColor={value:new H("#000")}),s.uMiter||(this.miter=s.uMiter={value:1}),this.resize();const f=this.program=new K(t,{vertex:n,fragment:o,uniforms:s});this.mesh=new Q(t,{geometry:P,program:f})}updateGeometry(){this.points.forEach((t,e)=>{t.toArray(this.position,e*3*2),t.toArray(this.position,e*3*2+3),e?(t.toArray(this.next,(e-1)*3*2),t.toArray(this.next,(e-1)*3*2+3)):(g.copy(t).sub(this.points[e+1]).add(t),g.toArray(this.prev,e*3*2),g.toArray(this.prev,e*3*2+3)),e===this.points.length-1?(g.copy(t).sub(this.points[e-1]).add(t),g.toArray(this.next,e*3*2),g.toArray(this.next,e*3*2+3)):(t.toArray(this.prev,(e+1)*3*2),t.toArray(this.prev,(e+1)*3*2+3))}),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.prev.needsUpdate=!0,this.geometry.attributes.next.needsUpdate=!0}resize(){this.resolution&&this.resolution.value.set(this.gl.canvas.width,this.gl.canvas.height),this.dpr&&(this.dpr.value=this.gl.renderer.dpr)}}const yt=`
    precision highp float;

    attribute vec3 position;
    attribute vec3 next;
    attribute vec3 prev;
    attribute vec2 uv;
    attribute float side;

    uniform mat4 modelViewMatrix;
    uniform mat4 projectionMatrix;
    uniform vec2 uResolution;
    uniform float uDPR;
    uniform float uThickness;
    uniform float uMiter;

    varying vec2 vUv;

    vec4 getPosition() {
        mat4 mvp = projectionMatrix * modelViewMatrix;
        vec4 current = mvp * vec4(position, 1);
        vec4 nextPos = mvp * vec4(next, 1);
        vec4 prevPos = mvp * vec4(prev, 1);

        vec2 aspect = vec2(uResolution.x / uResolution.y, 1);    
        vec2 currentScreen = current.xy / current.w * aspect;
        vec2 nextScreen = nextPos.xy / nextPos.w * aspect;
        vec2 prevScreen = prevPos.xy / prevPos.w * aspect;
    
        vec2 dir1 = normalize(currentScreen - prevScreen);
        vec2 dir2 = normalize(nextScreen - currentScreen);
        vec2 dir = normalize(dir1 + dir2);
    
        vec2 normal = vec2(-dir.y, dir.x);
        normal /= mix(1.0, max(0.3, dot(normal, vec2(-dir1.y, dir1.x))), uMiter);
        normal /= aspect;

        float pixelWidthRatio = 1.0 / (uResolution.y / uDPR);
        float pixelWidth = current.w * pixelWidthRatio;
        normal *= pixelWidth * uThickness;
        current.xy -= normal * side;
    
        return current;
    }

    void main() {
        vUv = uv;
        gl_Position = getPosition();
    }
`,xt=`
    precision highp float;

    uniform vec3 uColor;
    
    varying vec2 vUv;

    void main() {
        gl_FragColor.rgb = uColor;
        gl_FragColor.a = 1.0;
    }
`,Rt=({colors:r=["#ff9346","#7cff67","#ffee51","#5227FF"],baseSpring:t=.03,baseFriction:e=.9,baseThickness:n=30,offsetFactor:o=.05,maxAge:s=500,pointCount:m=50,speedMultiplier:d=.6,enableFade:E=!1,enableShaderEffect:y=!1,effectAmplitude:P=2,backgroundColor:f=[0,0,0,0]})=>{const v=O.useRef(null);return O.useEffect(()=>{const a=v.current;if(!a)return;const h=new Z({dpr:window.devicePixelRatio||2,alpha:!0}),l=h.gl;Array.isArray(f)&&f.length===4?l.clearColor(f[0],f[1],f[2],f[3]):l.clearColor(0,0,0,0),l.canvas.style.position="absolute",l.canvas.style.top="0",l.canvas.style.left="0",l.canvas.style.width="100%",l.canvas.style.height="100%",a.appendChild(l.canvas);const V=new $,z=[],N=`
      precision highp float;
      
      attribute vec3 position;
      attribute vec3 next;
      attribute vec3 prev;
      attribute vec2 uv;
      attribute float side;
      
      uniform vec2 uResolution;
      uniform float uDPR;
      uniform float uThickness;
      uniform float uTime;
      uniform float uEnableShaderEffect;
      uniform float uEffectAmplitude;
      
      varying vec2 vUV;
      
      vec4 getPosition() {
          vec4 current = vec4(position, 1.0);
          vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
          vec2 nextScreen = next.xy * aspect;
          vec2 prevScreen = prev.xy * aspect;
          vec2 tangent = normalize(nextScreen - prevScreen);
          vec2 normal = vec2(-tangent.y, tangent.x);
          normal /= aspect;
          normal *= mix(1.0, 0.1, pow(abs(uv.y - 0.5) * 2.0, 2.0));
          float dist = length(nextScreen - prevScreen);
          normal *= smoothstep(0.0, 0.02, dist);
          float pixelWidthRatio = 1.0 / (uResolution.y / uDPR);
          float pixelWidth = current.w * pixelWidthRatio;
          normal *= pixelWidth * uThickness;
          current.xy -= normal * side;
          if(uEnableShaderEffect > 0.5) {
            current.xy += normal * sin(uTime + current.x * 10.0) * uEffectAmplitude;
          }
          return current;
      }
      
      void main() {
          vUV = uv;
          gl_Position = getPosition();
      }
    `,X=`
      precision highp float;
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uEnableFade;
      varying vec2 vUV;
      void main() {
          float fadeFactor = 1.0;
          if(uEnableFade > 0.5) {
              fadeFactor = 1.0 - smoothstep(0.0, 1.0, vUV.y);
          }
          gl_FragColor = vec4(uColor, uOpacity * fadeFactor);
      }
    `;function T(){if(!a)return;const c=a.clientWidth,p=a.clientHeight;h.setSize(c,p),z.forEach(i=>i.polyline.resize())}window.addEventListener("resize",T);const Y=(r.length-1)/2;r.forEach((c,p)=>{const i=t+(Math.random()-.5)*.05,u=e+(Math.random()-.5)*.05,R=n+(Math.random()-.5)*3,M=new w((p-Y)*o+(Math.random()-.5)*.01,(Math.random()-.5)*.1,0),A={spring:i,friction:u,mouseVelocity:new w,mouseOffset:M,points:[],polyline:{}},B=m,F=[];for(let j=0;j<B;j++)F.push(new w);A.points=F,A.polyline=new mt(l,{points:F,vertex:N,fragment:X,uniforms:{uColor:{value:new H(c)},uThickness:{value:R},uOpacity:{value:1},uTime:{value:0},uEnableShaderEffect:{value:y?1:0},uEffectAmplitude:{value:P},uEnableFade:{value:E?1:0}}}),A.polyline.mesh.setParent(V),z.push(A)}),T();const q=new w;function x(c){let p,i;if(!a)return;const u=a.getBoundingClientRect();"changedTouches"in c&&c.changedTouches.length?(p=c.changedTouches[0].clientX-u.left,i=c.changedTouches[0].clientY-u.top):c instanceof MouseEvent?(p=c.clientX-u.left,i=c.clientY-u.top):(p=0,i=0);const R=a.clientWidth,M=a.clientHeight;q.set(p/R*2-1,i/M*-2+1,0)}a.addEventListener("mousemove",x),a.addEventListener("touchstart",x),a.addEventListener("touchmove",x);const U=new w;let C,D=performance.now();function W(){C=requestAnimationFrame(W);const c=performance.now(),p=c-D;D=c,z.forEach(i=>{U.copy(q).add(i.mouseOffset).sub(i.points[0]).multiply(i.spring),i.mouseVelocity.add(U).multiply(i.friction),i.points[0].add(i.mouseVelocity);for(let u=1;u<i.points.length;u++)if(isFinite(s)&&s>0){const R=s/(i.points.length-1),M=Math.min(1,p*d/R);i.points[u].lerp(i.points[u-1],M)}else i.points[u].lerp(i.points[u-1],.9);i.polyline.mesh.program.uniforms.uTime&&(i.polyline.mesh.program.uniforms.uTime.value=c*.001),i.polyline.updateGeometry()}),h.render({scene:V})}return W(),()=>{window.removeEventListener("resize",T),a.removeEventListener("mousemove",x),a.removeEventListener("touchstart",x),a.removeEventListener("touchmove",x),cancelAnimationFrame(C),l.canvas&&l.canvas.parentNode===a&&a.removeChild(l.canvas)}},[r,t,e,n,o,s,m,d,E,y,P,f]),I.jsx("div",{ref:v,className:"ribbons-container"})};export{Rt as default};
