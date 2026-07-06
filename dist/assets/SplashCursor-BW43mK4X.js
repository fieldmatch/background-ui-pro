var Qe=Object.defineProperty;var Ze=(_,R,B)=>R in _?Qe(_,R,{enumerable:!0,configurable:!0,writable:!0,value:B}):_[R]=B;var A=(_,R,B)=>Ze(_,typeof R!="symbol"?R+"":R,B);import{r as he,j as xe}from"./index-DiwOiBct.js";function et(){return{id:-1,texcoordX:0,texcoordY:0,prevTexcoordX:0,prevTexcoordY:0,deltaX:0,deltaY:0,down:!1,moved:!1,color:{r:0,g:0,b:0}}}function it({SIM_RESOLUTION:_=128,DYE_RESOLUTION:R=1440,CAPTURE_RESOLUTION:B=512,DENSITY_DISSIPATION:j=3.5,VELOCITY_DISSIPATION:q=2,PRESSURE:$=.1,PRESSURE_ITERATIONS:J=20,CURL:Q=3,SPLAT_RADIUS:Z=.2,SPLAT_FORCE:ee=6e3,SHADING:te=!0,COLOR_UPDATE_SPEED:re=10,BACK_COLOR:ge={r:.5,g:0,b:0},TRANSPARENT:pe=!0,RAINBOW_MODE:ie=!0,COLOR:oe="#ff0000"}){const ne=he.useRef(null);return he.useEffect(()=>{const f=ne.current;if(!f)return;let y=[et()],l={SIM_RESOLUTION:_,DYE_RESOLUTION:R,DENSITY_DISSIPATION:j,VELOCITY_DISSIPATION:q,PRESSURE:$,PRESSURE_ITERATIONS:J,CURL:Q,SPLAT_RADIUS:Z,SPLAT_FORCE:ee,SHADING:te,COLOR_UPDATE_SPEED:re,RAINBOW_MODE:ie,COLOR:oe};const{gl:t,ext:E}=Te(f);if(!t||!E)return;E.supportLinearFiltering||(l.DYE_RESOLUTION=256,l.SHADING=!1);function Te(e){const r={alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1};let i=e.getContext("webgl2",r);if(i||(i=e.getContext("webgl",r)||e.getContext("experimental-webgl",r)),!i)throw new Error("Unable to initialize WebGL.");const o="drawBuffers"in i;let n=!1,a=null;o?(i.getExtension("EXT_color_buffer_float"),n=!!i.getExtension("OES_texture_float_linear")):(a=i.getExtension("OES_texture_half_float"),n=!!i.getExtension("OES_texture_half_float_linear")),i.clearColor(0,0,0,1);const c=o?i.HALF_FLOAT:a&&a.HALF_FLOAT_OES||0;let d,h,F;return o?(d=b(i,i.RGBA16F,i.RGBA,c),h=b(i,i.RG16F,i.RG,c),F=b(i,i.R16F,i.RED,c)):(d=b(i,i.RGBA,i.RGBA,c),h=b(i,i.RGBA,i.RGBA,c),F=b(i,i.RGBA,i.RGBA,c)),{gl:i,ext:{formatRGBA:d,formatRG:h,formatR:F,halfFloatTexType:c,supportLinearFiltering:n}}}function b(e,r,i,o){if(!Re(e,r,i,o)){if("drawBuffers"in e){const n=e;switch(r){case n.R16F:return b(n,n.RG16F,n.RG,o);case n.RG16F:return b(n,n.RGBA16F,n.RGBA,o);default:return null}}return null}return{internalFormat:r,format:i}}function Re(e,r,i,o){const n=e.createTexture();if(!n)return!1;e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,r,4,4,0,i,o,null);const a=e.createFramebuffer();return a?(e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE):!1}function Ee(e){if(!e.length)return 0;let r=0;for(let i=0;i<e.length;i++)r=(r<<5)-r+e.charCodeAt(i),r|=0;return r}function Se(e,r){if(!r)return e;let i="";for(const o of r)i+=`#define ${o}
`;return i+e}function p(e,r,i=null){const o=Se(r,i),n=t.createShader(e);return n?(t.shaderSource(n,o),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)||console.trace(t.getShaderInfoLog(n)),n):null}function ae(e,r){if(!e||!r)return null;const i=t.createProgram();return i?(t.attachShader(i,e),t.attachShader(i,r),t.linkProgram(i),t.getProgramParameter(i,t.LINK_STATUS)||console.trace(t.getProgramInfoLog(i)),i):null}function ue(e){let r={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;o++){const n=t.getActiveUniform(e,o);n&&(r[n.name]=t.getUniformLocation(e,n.name))}return r}class D{constructor(r,i){A(this,"program");A(this,"uniforms");this.program=ae(r,i),this.uniforms=this.program?ue(this.program):{}}bind(){this.program&&t.useProgram(this.program)}}class ye{constructor(r,i){A(this,"vertexShader");A(this,"fragmentShaderSource");A(this,"programs");A(this,"activeProgram");A(this,"uniforms");this.vertexShader=r,this.fragmentShaderSource=i,this.programs={},this.activeProgram=null,this.uniforms={}}setKeywords(r){let i=0;for(const n of r)i+=Ee(n);let o=this.programs[i];if(o==null){const n=p(t.FRAGMENT_SHADER,this.fragmentShaderSource,r);o=ae(this.vertexShader,n),this.programs[i]=o}o!==this.activeProgram&&(o&&(this.uniforms=ue(o)),this.activeProgram=o)}bind(){this.activeProgram&&t.useProgram(this.activeProgram)}}const S=p(t.VERTEX_SHADER,`
      precision highp float;
      attribute vec2 aPosition;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform vec2 texelSize;

      void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `),De=p(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      uniform sampler2D uTexture;

      void main () {
          gl_FragColor = texture2D(uTexture, vUv);
      }
    `),Fe=p(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      uniform sampler2D uTexture;
      uniform float value;

      void main () {
          gl_FragColor = value * texture2D(uTexture, vUv);
      }
    `),_e=`
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uTexture;
      uniform sampler2D uDithering;
      uniform vec2 ditherScale;
      uniform vec2 texelSize;

      vec3 linearToGamma (vec3 color) {
          color = max(color, vec3(0));
          return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
      }

      void main () {
          vec3 c = texture2D(uTexture, vUv).rgb;
          #ifdef SHADING
              vec3 lc = texture2D(uTexture, vL).rgb;
              vec3 rc = texture2D(uTexture, vR).rgb;
              vec3 tc = texture2D(uTexture, vT).rgb;
              vec3 bc = texture2D(uTexture, vB).rgb;

              float dx = length(rc) - length(lc);
              float dy = length(tc) - length(bc);

              vec3 n = normalize(vec3(dx, dy, length(texelSize)));
              vec3 l = vec3(0.0, 0.0, 1.0);

              float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
              c *= diffuse;
          #endif

          float a = max(c.r, max(c.g, c.b));
          gl_FragColor = vec4(c, a);
      }
    `,be=p(t.FRAGMENT_SHADER,`
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;

      void main () {
          vec2 p = vUv - point.xy;
          p.x *= aspectRatio;
          vec3 splat = exp(-dot(p, p) / radius) * color;
          vec3 base = texture2D(uTarget, vUv).xyz;
          gl_FragColor = vec4(base + splat, 1.0);
      }
    `),we=p(t.FRAGMENT_SHADER,`
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform vec2 dyeTexelSize;
      uniform float dt;
      uniform float dissipation;

      vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
          vec2 st = uv / tsize - 0.5;
          vec2 iuv = floor(st);
          vec2 fuv = fract(st);

          vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
          vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
          vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
          vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);

          return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
      }

      void main () {
          #ifdef MANUAL_FILTERING
              vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
              vec4 result = bilerp(uSource, coord, dyeTexelSize);
          #else
              vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
              vec4 result = texture2D(uSource, coord);
          #endif
          float decay = 1.0 + dissipation * dt;
          gl_FragColor = result / decay;
      }
    `,E.supportLinearFiltering?null:["MANUAL_FILTERING"]),Ae=p(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;

      void main () {
          float L = texture2D(uVelocity, vL).x;
          float R = texture2D(uVelocity, vR).x;
          float T = texture2D(uVelocity, vT).y;
          float B = texture2D(uVelocity, vB).y;

          vec2 C = texture2D(uVelocity, vUv).xy;
          if (vL.x < 0.0) { L = -C.x; }
          if (vR.x > 1.0) { R = -C.x; }
          if (vT.y > 1.0) { T = -C.y; }
          if (vB.y < 0.0) { B = -C.y; }

          float div = 0.5 * (R - L + T - B);
          gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
      }
    `),Ue=p(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;

      void main () {
          float L = texture2D(uVelocity, vL).y;
          float R = texture2D(uVelocity, vR).y;
          float T = texture2D(uVelocity, vT).x;
          float B = texture2D(uVelocity, vB).x;
          float vorticity = R - L - T + B;
          gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }
    `),Le=p(t.FRAGMENT_SHADER,`
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;

      void main () {
          float L = texture2D(uCurl, vL).x;
          float R = texture2D(uCurl, vR).x;
          float T = texture2D(uCurl, vT).x;
          float B = texture2D(uCurl, vB).x;
          float C = texture2D(uCurl, vUv).x;

          vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
          force /= length(force) + 0.0001;
          force *= curl * C;
          force.y *= -1.0;

          vec2 velocity = texture2D(uVelocity, vUv).xy;
          velocity += force * dt;
          velocity = min(max(velocity, -1000.0), 1000.0);
          gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `),Be=p(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;

      void main () {
          float L = texture2D(uPressure, vL).x;
          float R = texture2D(uPressure, vR).x;
          float T = texture2D(uPressure, vT).x;
          float B = texture2D(uPressure, vB).x;
          float C = texture2D(uPressure, vUv).x;
          float divergence = texture2D(uDivergence, vUv).x;
          float pressure = (L + R + B + T - divergence) * 0.25;
          gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
      }
    `),Pe=p(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;

      void main () {
          float L = texture2D(uPressure, vL).x;
          float R = texture2D(uPressure, vR).x;
          float T = texture2D(uPressure, vT).x;
          float B = texture2D(uPressure, vB).x;
          vec2 velocity = texture2D(uVelocity, vUv).xy;
          velocity.xy -= vec2(R - L, T - B);
          gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `),g=(()=>{const e=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),t.STATIC_DRAW);const r=t.createBuffer();return t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,r),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),t.STATIC_DRAW),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.enableVertexAttribArray(0),(i,o=!1)=>{t&&(i?(t.viewport(0,0,i.width,i.height),t.bindFramebuffer(t.FRAMEBUFFER,i.fbo)):(t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.bindFramebuffer(t.FRAMEBUFFER,null)),o&&(t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)),t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}})();let x,u,I,V,w;const O=new D(S,De),C=new D(S,Fe),v=new D(S,be),s=new D(S,we),M=new D(S,Ae),G=new D(S,Ue),T=new D(S,Le),U=new D(S,Be),L=new D(S,Pe),P=new ye(S,_e);function X(e,r,i,o,n,a){t.activeTexture(t.TEXTURE0);const c=t.createTexture();t.bindTexture(t.TEXTURE_2D,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,a),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,a),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,i,e,r,0,o,n,null);const d=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,d),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,c,0),t.viewport(0,0,e,r),t.clear(t.COLOR_BUFFER_BIT);const h=1/e,F=1/r;return{texture:c,fbo:d,width:e,height:r,texelSizeX:h,texelSizeY:F,attach(z){return t.activeTexture(t.TEXTURE0+z),t.bindTexture(t.TEXTURE_2D,c),z}}}function H(e,r,i,o,n,a){const c=X(e,r,i,o,n,a),d=X(e,r,i,o,n,a);return{width:e,height:r,texelSizeX:c.texelSizeX,texelSizeY:c.texelSizeY,read:c,write:d,swap(){const h=this.read;this.read=this.write,this.write=h}}}function Xe(e,r,i,o,n,a,c){const d=X(r,i,o,n,a,c);return O.bind(),O.uniforms.uTexture&&t.uniform1i(O.uniforms.uTexture,e.attach(0)),g(d,!1),d}function ce(e,r,i,o,n,a,c){return e.width===r&&e.height===i||(e.read=Xe(e.read,r,i,o,n,a,c),e.write=X(r,i,o,n,a,c),e.width=r,e.height=i,e.texelSizeX=1/r,e.texelSizeY=1/i),e}function se(){const e=fe(l.SIM_RESOLUTION),r=fe(l.DYE_RESOLUTION),i=E.halfFloatTexType,o=E.formatRGBA,n=E.formatRG,a=E.formatR,c=E.supportLinearFiltering?t.LINEAR:t.NEAREST;t.disable(t.BLEND),x?x=ce(x,r.width,r.height,o.internalFormat,o.format,i,c):x=H(r.width,r.height,o.internalFormat,o.format,i,c),u?u=ce(u,e.width,e.height,n.internalFormat,n.format,i,c):u=H(e.width,e.height,n.internalFormat,n.format,i,c),I=X(e.width,e.height,a.internalFormat,a.format,i,t.NEAREST),V=X(e.width,e.height,a.internalFormat,a.format,i,t.NEAREST),w=H(e.width,e.height,a.internalFormat,a.format,i,t.NEAREST)}function ze(){const e=[];l.SHADING&&e.push("SHADING"),P.setKeywords(e)}function fe(e){const r=t.drawingBufferWidth,i=t.drawingBufferHeight,o=r/i;let n=o<1?1/o:o;const a=Math.round(e),c=Math.round(e*n);return r>i?{width:c,height:a}:{width:a,height:c}}function m(e){const r=window.devicePixelRatio||1;return Math.floor(e*r)}ze(),se();let le=Date.now(),Y=0;function W(){const e=Ce();Me()&&se(),Ge(e),Ye(),Ne(e),Ie(null),requestAnimationFrame(W)}function Ce(){const e=Date.now();let r=(e-le)/1e3;return r=Math.min(r,.016666),le=e,r}function Me(){const e=m(f.clientWidth),r=m(f.clientHeight);return f.width!==e||f.height!==r?(f.width=e,f.height=r,!0):!1}function Ge(e){Y+=e*l.COLOR_UPDATE_SPEED,Y>=1&&(Y=Je(Y,0,1),y.forEach(r=>{r.color=N()}))}function Ye(){for(const e of y)e.moved&&(e.moved=!1,Oe(e))}function Ne(e){t.disable(t.BLEND),G.bind(),G.uniforms.texelSize&&t.uniform2f(G.uniforms.texelSize,u.texelSizeX,u.texelSizeY),G.uniforms.uVelocity&&t.uniform1i(G.uniforms.uVelocity,u.read.attach(0)),g(V),T.bind(),T.uniforms.texelSize&&t.uniform2f(T.uniforms.texelSize,u.texelSizeX,u.texelSizeY),T.uniforms.uVelocity&&t.uniform1i(T.uniforms.uVelocity,u.read.attach(0)),T.uniforms.uCurl&&t.uniform1i(T.uniforms.uCurl,V.attach(1)),T.uniforms.curl&&t.uniform1f(T.uniforms.curl,l.CURL),T.uniforms.dt&&t.uniform1f(T.uniforms.dt,e),g(u.write),u.swap(),M.bind(),M.uniforms.texelSize&&t.uniform2f(M.uniforms.texelSize,u.texelSizeX,u.texelSizeY),M.uniforms.uVelocity&&t.uniform1i(M.uniforms.uVelocity,u.read.attach(0)),g(I),C.bind(),C.uniforms.uTexture&&t.uniform1i(C.uniforms.uTexture,w.read.attach(0)),C.uniforms.value&&t.uniform1f(C.uniforms.value,l.PRESSURE),g(w.write),w.swap(),U.bind(),U.uniforms.texelSize&&t.uniform2f(U.uniforms.texelSize,u.texelSizeX,u.texelSizeY),U.uniforms.uDivergence&&t.uniform1i(U.uniforms.uDivergence,I.attach(0));for(let i=0;i<l.PRESSURE_ITERATIONS;i++)U.uniforms.uPressure&&t.uniform1i(U.uniforms.uPressure,w.read.attach(1)),g(w.write),w.swap();L.bind(),L.uniforms.texelSize&&t.uniform2f(L.uniforms.texelSize,u.texelSizeX,u.texelSizeY),L.uniforms.uPressure&&t.uniform1i(L.uniforms.uPressure,w.read.attach(0)),L.uniforms.uVelocity&&t.uniform1i(L.uniforms.uVelocity,u.read.attach(1)),g(u.write),u.swap(),s.bind(),s.uniforms.texelSize&&t.uniform2f(s.uniforms.texelSize,u.texelSizeX,u.texelSizeY),!E.supportLinearFiltering&&s.uniforms.dyeTexelSize&&t.uniform2f(s.uniforms.dyeTexelSize,u.texelSizeX,u.texelSizeY);const r=u.read.attach(0);s.uniforms.uVelocity&&t.uniform1i(s.uniforms.uVelocity,r),s.uniforms.uSource&&t.uniform1i(s.uniforms.uSource,r),s.uniforms.dt&&t.uniform1f(s.uniforms.dt,e),s.uniforms.dissipation&&t.uniform1f(s.uniforms.dissipation,l.VELOCITY_DISSIPATION),g(u.write),u.swap(),!E.supportLinearFiltering&&s.uniforms.dyeTexelSize&&t.uniform2f(s.uniforms.dyeTexelSize,x.texelSizeX,x.texelSizeY),s.uniforms.uVelocity&&t.uniform1i(s.uniforms.uVelocity,u.read.attach(0)),s.uniforms.uSource&&t.uniform1i(s.uniforms.uSource,x.read.attach(1)),s.uniforms.dissipation&&t.uniform1f(s.uniforms.dissipation,l.DENSITY_DISSIPATION),g(x.write),x.swap()}function Ie(e){t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.enable(t.BLEND),Ve(e)}function Ve(e){const r=t.drawingBufferWidth,i=t.drawingBufferHeight;P.bind(),l.SHADING&&P.uniforms.texelSize&&t.uniform2f(P.uniforms.texelSize,1/r,1/i),P.uniforms.uTexture&&t.uniform1i(P.uniforms.uTexture,x.read.attach(0)),g(e,!1)}function Oe(e){const r=e.deltaX*l.SPLAT_FORCE,i=e.deltaY*l.SPLAT_FORCE;ve(e.texcoordX,e.texcoordY,r,i,e.color)}function He(e){const r=N();r.r*=10,r.g*=10,r.b*=10;const i=10*(Math.random()-.5),o=30*(Math.random()-.5);ve(e.texcoordX,e.texcoordY,i,o,r)}function ve(e,r,i,o,n){v.bind(),v.uniforms.uTarget&&t.uniform1i(v.uniforms.uTarget,u.read.attach(0)),v.uniforms.aspectRatio&&t.uniform1f(v.uniforms.aspectRatio,f.width/f.height),v.uniforms.point&&t.uniform2f(v.uniforms.point,e,r),v.uniforms.color&&t.uniform3f(v.uniforms.color,i,o,0),v.uniforms.radius&&t.uniform1f(v.uniforms.radius,We(l.SPLAT_RADIUS/100)),g(u.write),u.swap(),v.uniforms.uTarget&&t.uniform1i(v.uniforms.uTarget,x.read.attach(0)),v.uniforms.color&&t.uniform3f(v.uniforms.color,n.r,n.g,n.b),g(x.write),x.swap()}function We(e){const r=f.width/f.height;return r>1&&(e*=r),e}function k(e,r,i,o){e.id=r,e.down=!0,e.moved=!1,e.texcoordX=i/f.width,e.texcoordY=1-o/f.height,e.prevTexcoordX=e.texcoordX,e.prevTexcoordY=e.texcoordY,e.deltaX=0,e.deltaY=0,e.color=N()}function K(e,r,i,o){e.prevTexcoordX=e.texcoordX,e.prevTexcoordY=e.texcoordY,e.texcoordX=r/f.width,e.texcoordY=1-i/f.height,e.deltaX=Ke(e.texcoordX-e.prevTexcoordX),e.deltaY=je(e.texcoordY-e.prevTexcoordY),e.moved=Math.abs(e.deltaX)>0||Math.abs(e.deltaY)>0,e.color=o}function ke(e){e.down=!1}function Ke(e){const r=f.width/f.height;return r<1&&(e*=r),e}function je(e){const r=f.width/f.height;return r>1&&(e/=r),e}function qe(e){let r=e.replace("#","");r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]);const i=parseInt(r.slice(0,2),16)/255,o=parseInt(r.slice(2,4),16)/255,n=parseInt(r.slice(4,6),16)/255;return{r:i*.15,g:o*.15,b:n*.15}}function N(){if(!l.RAINBOW_MODE)return qe(l.COLOR);const e=$e(Math.random(),1,1);return e.r*=.15,e.g*=.15,e.b*=.15,e}function $e(e,r,i){let o=0,n=0,a=0;const c=Math.floor(e*6),d=e*6-c,h=i*(1-r),F=i*(1-d*r),z=i*(1-(1-d)*r);switch(c%6){case 0:o=i,n=z,a=h;break;case 1:o=F,n=i,a=h;break;case 2:o=h,n=i,a=z;break;case 3:o=h,n=F,a=i;break;case 4:o=z,n=h,a=i;break;case 5:o=i,n=h,a=F;break}return{r:o,g:n,b:a}}function Je(e,r,i){const o=i-r;return(e-r)%o+r}window.addEventListener("mousedown",e=>{const r=y[0],i=m(e.clientX),o=m(e.clientY);k(r,-1,i,o),He(r)});function me(e){const r=y[0],i=m(e.clientX),o=m(e.clientY),n=N();W(),K(r,i,o,n),document.body.removeEventListener("mousemove",me)}document.body.addEventListener("mousemove",me),window.addEventListener("mousemove",e=>{const r=y[0],i=m(e.clientX),o=m(e.clientY),n=r.color;K(r,i,o,n)});function de(e){const r=e.targetTouches,i=y[0];for(let o=0;o<r.length;o++){const n=m(r[o].clientX),a=m(r[o].clientY);W(),k(i,r[o].identifier,n,a)}document.body.removeEventListener("touchstart",de)}document.body.addEventListener("touchstart",de),window.addEventListener("touchstart",e=>{const r=e.targetTouches,i=y[0];for(let o=0;o<r.length;o++){const n=m(r[o].clientX),a=m(r[o].clientY);k(i,r[o].identifier,n,a)}},!1),window.addEventListener("touchmove",e=>{const r=e.targetTouches,i=y[0];for(let o=0;o<r.length;o++){const n=m(r[o].clientX),a=m(r[o].clientY);K(i,n,a,i.color)}},!1),window.addEventListener("touchend",e=>{const r=e.changedTouches,i=y[0];for(let o=0;o<r.length;o++)ke(i)})},[_,R,B,j,q,$,J,Q,Z,ee,te,re,ge,pe,ie,oe]),xe.jsx("div",{style:{position:"fixed",top:0,left:0,zIndex:50,pointerEvents:"none",width:"100%",height:"100%"},children:xe.jsx("canvas",{ref:ne,id:"fluid",style:{width:"100vw",height:"100vh",display:"block"}})})}export{it as default};
