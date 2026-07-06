var Me=Object.defineProperty;var Fe=(p,h,f)=>h in p?Me(p,h,{enumerable:!0,configurable:!0,writable:!0,value:f}):p[h]=f;var i=(p,h,f)=>Fe(p,typeof h!="symbol"?h+"":h,f);import{r as m,j as Ae,f as ie,at as Ee,h as Re,ae as H,Y as O,W as ke,u as Be,s as u,S as se,au as re,M as q,a as J,K as G,J as Ie,H as Le,ad as Ve,x as Ue,v as He,I as Oe,av as Ge,D as Ye}from"./index-DiwOiBct.js";const Xe=["#5227FF","#FF9FFC","#B497CF"];function $e({mouseForce:p=20,cursorSize:h=100,isViscous:f=!1,viscous:z=30,iterationsViscous:C=32,iterationsPoisson:M=32,dt:F=.014,BFECC:A=!0,resolution:w=.5,isBounce:E=!1,colors:K=Xe,style:oe={},className:ne="",autoDemo:R=!0,autoSpeed:k=.5,autoIntensity:B=2.2,takeoverDuration:I=.25,autoResumeDelay:L=1e3,autoRampDuration:V=.6}){const Y=m.useRef(null),l=m.useRef(null),X=m.useRef(null),_=m.useRef(null),N=m.useRef(null),Q=m.useRef(!0),W=m.useRef(null);return m.useEffect(()=>{if(!Y.current)return;function v(o){let e;Array.isArray(o)&&o.length>0?e=o.length===1?[o[0],o[0]]:o:e=["#ffffff","#ffffff"];const t=e.length,s=new Uint8Array(t*4);for(let n=0;n<t;n++){const a=new ie(e[n]);s[n*4+0]=Math.round(a.r*255),s[n*4+1]=Math.round(a.g*255),s[n*4+2]=Math.round(a.b*255),s[n*4+3]=255}const r=new Ee(s,t,1,Re);return r.magFilter=H,r.minFilter=H,r.wrapS=O,r.wrapT=O,r.generateMipmaps=!1,r.needsUpdate=!0,r}const b=v(K),j=new Ie(0,0,0,0);class U{constructor(){i(this,"width",0);i(this,"height",0);i(this,"aspect",1);i(this,"pixelRatio",1);i(this,"isMobile",!1);i(this,"breakpoint",768);i(this,"fboWidth",null);i(this,"fboHeight",null);i(this,"time",0);i(this,"delta",0);i(this,"container",null);i(this,"renderer",null);i(this,"clock",null)}init(e){this.container=e,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.resize(),this.renderer=new ke({antialias:!0,alpha:!0}),this.renderer.autoClear=!1,this.renderer.setClearColor(new ie(0),0),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height);const t=this.renderer.domElement;t.style.width="100%",t.style.height="100%",t.style.display="block",this.clock=new Be,this.clock.start()}resize(){if(!this.container)return;const e=this.container.getBoundingClientRect();this.width=Math.max(1,Math.floor(e.width)),this.height=Math.max(1,Math.floor(e.height)),this.aspect=this.width/this.height,this.renderer&&this.renderer.setSize(this.width,this.height,!1)}update(){this.clock&&(this.delta=this.clock.getDelta(),this.time+=this.delta)}}const c=new U;class ae{constructor(){i(this,"mouseMoved",!1);i(this,"coords",new u);i(this,"coords_old",new u);i(this,"diff",new u);i(this,"timer",null);i(this,"container",null);i(this,"docTarget",null);i(this,"listenerTarget",null);i(this,"isHoverInside",!1);i(this,"hasUserControl",!1);i(this,"isAutoActive",!1);i(this,"autoIntensity",2);i(this,"takeoverActive",!1);i(this,"takeoverStartTime",0);i(this,"takeoverDuration",.25);i(this,"takeoverFrom",new u);i(this,"takeoverTo",new u);i(this,"onInteract",null);i(this,"_onMouseMove",this.onDocumentMouseMove.bind(this));i(this,"_onTouchStart",this.onDocumentTouchStart.bind(this));i(this,"_onTouchMove",this.onDocumentTouchMove.bind(this));i(this,"_onTouchEnd",this.onTouchEnd.bind(this));i(this,"_onDocumentLeave",this.onDocumentLeave.bind(this))}init(e){var s,r;this.container=e,this.docTarget=e.ownerDocument||null;const t=((s=this.docTarget)==null?void 0:s.defaultView)||(typeof window<"u"?window:null);t&&(this.listenerTarget=t,this.listenerTarget.addEventListener("mousemove",this._onMouseMove),this.listenerTarget.addEventListener("touchstart",this._onTouchStart,{passive:!0}),this.listenerTarget.addEventListener("touchmove",this._onTouchMove,{passive:!0}),this.listenerTarget.addEventListener("touchend",this._onTouchEnd),(r=this.docTarget)==null||r.addEventListener("mouseleave",this._onDocumentLeave))}dispose(){this.listenerTarget&&(this.listenerTarget.removeEventListener("mousemove",this._onMouseMove),this.listenerTarget.removeEventListener("touchstart",this._onTouchStart),this.listenerTarget.removeEventListener("touchmove",this._onTouchMove),this.listenerTarget.removeEventListener("touchend",this._onTouchEnd)),this.docTarget&&this.docTarget.removeEventListener("mouseleave",this._onDocumentLeave),this.listenerTarget=null,this.docTarget=null,this.container=null}isPointInside(e,t){if(!this.container)return!1;const s=this.container.getBoundingClientRect();return s.width===0||s.height===0?!1:e>=s.left&&e<=s.right&&t>=s.top&&t<=s.bottom}updateHoverState(e,t){return this.isHoverInside=this.isPointInside(e,t),this.isHoverInside}setCoords(e,t){if(!this.container)return;this.timer&&window.clearTimeout(this.timer);const s=this.container.getBoundingClientRect();if(s.width===0||s.height===0)return;const r=(e-s.left)/s.width,n=(t-s.top)/s.height;this.coords.set(r*2-1,-(n*2-1)),this.mouseMoved=!0,this.timer=window.setTimeout(()=>{this.mouseMoved=!1},100)}setNormalized(e,t){this.coords.set(e,t),this.mouseMoved=!0}onDocumentMouseMove(e){if(this.updateHoverState(e.clientX,e.clientY)){if(this.onInteract&&this.onInteract(),this.isAutoActive&&!this.hasUserControl&&!this.takeoverActive){if(!this.container)return;const t=this.container.getBoundingClientRect(),s=(e.clientX-t.left)/t.width,r=(e.clientY-t.top)/t.height;this.takeoverFrom.copy(this.coords),this.takeoverTo.set(s*2-1,-(r*2-1)),this.takeoverStartTime=performance.now(),this.takeoverActive=!0,this.hasUserControl=!0,this.isAutoActive=!1;return}this.setCoords(e.clientX,e.clientY),this.hasUserControl=!0}}onDocumentTouchStart(e){if(e.touches.length!==1)return;const t=e.touches[0];this.updateHoverState(t.clientX,t.clientY)&&(this.onInteract&&this.onInteract(),this.setCoords(t.clientX,t.clientY),this.hasUserControl=!0)}onDocumentTouchMove(e){if(e.touches.length!==1)return;const t=e.touches[0];this.updateHoverState(t.clientX,t.clientY)&&(this.onInteract&&this.onInteract(),this.setCoords(t.clientX,t.clientY))}onTouchEnd(){this.isHoverInside=!1}onDocumentLeave(){this.isHoverInside=!1}update(){if(this.takeoverActive){const e=(performance.now()-this.takeoverStartTime)/(this.takeoverDuration*1e3);if(e>=1)this.takeoverActive=!1,this.coords.copy(this.takeoverTo),this.coords_old.copy(this.coords),this.diff.set(0,0);else{const t=e*e*(3-2*e);this.coords.copy(this.takeoverFrom).lerp(this.takeoverTo,t)}}this.diff.subVectors(this.coords,this.coords_old),this.coords_old.copy(this.coords),this.coords_old.x===0&&this.coords_old.y===0&&this.diff.set(0,0),this.isAutoActive&&!this.takeoverActive&&this.diff.multiplyScalar(this.autoIntensity)}}const d=new ae;class ce{constructor(e,t,s){i(this,"mouse");i(this,"manager");i(this,"enabled");i(this,"speed");i(this,"resumeDelay");i(this,"rampDurationMs");i(this,"active",!1);i(this,"current",new u(0,0));i(this,"target",new u);i(this,"lastTime",performance.now());i(this,"activationTime",0);i(this,"margin",.2);i(this,"_tmpDir",new u);this.mouse=e,this.manager=t,this.enabled=s.enabled,this.speed=s.speed,this.resumeDelay=s.resumeDelay||3e3,this.rampDurationMs=(s.rampDuration||0)*1e3,this.pickNewTarget()}pickNewTarget(){const e=Math.random;this.target.set((e()*2-1)*(1-this.margin),(e()*2-1)*(1-this.margin))}forceStop(){this.active=!1,this.mouse.isAutoActive=!1}update(){if(!this.enabled)return;const e=performance.now();if(e-this.manager.lastUserInteraction<this.resumeDelay){this.active&&this.forceStop();return}if(this.mouse.isHoverInside){this.active&&this.forceStop();return}if(this.active||(this.active=!0,this.current.copy(this.mouse.coords),this.lastTime=e,this.activationTime=e),!this.active)return;this.mouse.isAutoActive=!0;let s=(e-this.lastTime)/1e3;this.lastTime=e,s>.2&&(s=.016);const r=this._tmpDir.subVectors(this.target,this.current),n=r.length();if(n<.01){this.pickNewTarget();return}r.normalize();let a=1;if(this.rampDurationMs>0){const T=Math.min(1,(e-this.activationTime)/this.rampDurationMs);a=T*T*(3-2*T)}const y=this.speed*s*a,g=Math.min(y,n);this.current.addScaledVector(r,g),this.mouse.setNormalized(this.current.x,this.current.y)}}const S=`
	attribute vec3 position;
	uniform vec2 px;
	uniform vec2 boundarySpace;
	varying vec2 uv;
	precision highp float;
	void main(){
	vec3 pos = position;
	vec2 scale = 1.0 - boundarySpace * 2.0;
	pos.xy = pos.xy * scale;
	uv = vec2(0.5)+(pos.xy)*0.5;
	gl_Position = vec4(pos, 1.0);
}
`,ue=`
	attribute vec3 position;
	uniform vec2 px;
	precision highp float;
	varying vec2 uv;
	void main(){
	vec3 pos = position;
	uv = 0.5 + pos.xy * 0.5;
	vec2 n = sign(pos.xy);
	pos.xy = abs(pos.xy) - px * 1.0;
	pos.xy *= n;
	gl_Position = vec4(pos, 1.0);
}
`,le=`
		precision highp float;
		attribute vec3 position;
		attribute vec2 uv;
		uniform vec2 center;
		uniform vec2 scale;
		uniform vec2 px;
		varying vec2 vUv;
		void main(){
		vec2 pos = position.xy * scale * 2.0 * px + center;
		vUv = uv;
		gl_Position = vec4(pos, 0.0, 1.0);
}
`,Z=`
		precision highp float;
		uniform sampler2D velocity;
		uniform float dt;
		uniform bool isBFECC;
		uniform vec2 fboSize;
		uniform vec2 px;
		varying vec2 uv;
		void main(){
		vec2 ratio = max(fboSize.x, fboSize.y) / fboSize;
		if(isBFECC == false){
				vec2 vel = texture2D(velocity, uv).xy;
				vec2 uv2 = uv - vel * dt * ratio;
				vec2 newVel = texture2D(velocity, uv2).xy;
				gl_FragColor = vec4(newVel, 0.0, 0.0);
		} else {
				vec2 spot_new = uv;
				vec2 vel_old = texture2D(velocity, uv).xy;
				vec2 spot_old = spot_new - vel_old * dt * ratio;
				vec2 vel_new1 = texture2D(velocity, spot_old).xy;
				vec2 spot_new2 = spot_old + vel_new1 * dt * ratio;
				vec2 error = spot_new2 - spot_new;
				vec2 spot_new3 = spot_new - error / 2.0;
				vec2 vel_2 = texture2D(velocity, spot_new3).xy;
				vec2 spot_old2 = spot_new3 - vel_2 * dt * ratio;
				vec2 newVel2 = texture2D(velocity, spot_old2).xy; 
				gl_FragColor = vec4(newVel2, 0.0, 0.0);
		}
}
`,he=`
		precision highp float;
		uniform sampler2D velocity;
		uniform sampler2D palette;
		uniform vec4 bgColor;
		varying vec2 uv;
		void main(){
		vec2 vel = texture2D(velocity, uv).xy;
		float lenv = clamp(length(vel), 0.0, 1.0);
		vec3 c = texture2D(palette, vec2(lenv, 0.5)).rgb;
		vec3 outRGB = mix(bgColor.rgb, c, lenv);
		float outA = mix(bgColor.a, 1.0, lenv);
		gl_FragColor = vec4(outRGB, outA);
}
`,ve=`
		precision highp float;
		uniform sampler2D velocity;
		uniform float dt;
		uniform vec2 px;
		varying vec2 uv;
		void main(){
		float x0 = texture2D(velocity, uv-vec2(px.x, 0.0)).x;
		float x1 = texture2D(velocity, uv+vec2(px.x, 0.0)).x;
		float y0 = texture2D(velocity, uv-vec2(0.0, px.y)).y;
		float y1 = texture2D(velocity, uv+vec2(0.0, px.y)).y;
		float divergence = (x1 - x0 + y1 - y0) / 2.0;
		gl_FragColor = vec4(divergence / dt);
}
`,de=`
		precision highp float;
		uniform vec2 force;
		uniform vec2 center;
		uniform vec2 scale;
		uniform vec2 px;
		varying vec2 vUv;
		void main(){
		vec2 circle = (vUv - 0.5) * 2.0;
		float d = 1.0 - min(length(circle), 1.0);
		d *= d;
		gl_FragColor = vec4(force * d, 0.0, 1.0);
}
`,pe=`
		precision highp float;
		uniform sampler2D pressure;
		uniform sampler2D divergence;
		uniform vec2 px;
		varying vec2 uv;
		void main(){
		float p0 = texture2D(pressure, uv + vec2(px.x * 2.0, 0.0)).r;
		float p1 = texture2D(pressure, uv - vec2(px.x * 2.0, 0.0)).r;
		float p2 = texture2D(pressure, uv + vec2(0.0, px.y * 2.0)).r;
		float p3 = texture2D(pressure, uv - vec2(0.0, px.y * 2.0)).r;
		float div = texture2D(divergence, uv).r;
		float newP = (p0 + p1 + p2 + p3) / 4.0 - div;
		gl_FragColor = vec4(newP);
}
`,fe=`
		precision highp float;
		uniform sampler2D pressure;
		uniform sampler2D velocity;
		uniform vec2 px;
		uniform float dt;
		varying vec2 uv;
		void main(){
		float step = 1.0;
		float p0 = texture2D(pressure, uv + vec2(px.x * step, 0.0)).r;
		float p1 = texture2D(pressure, uv - vec2(px.x * step, 0.0)).r;
		float p2 = texture2D(pressure, uv + vec2(0.0, px.y * step)).r;
		float p3 = texture2D(pressure, uv - vec2(0.0, px.y * step)).r;
		vec2 v = texture2D(velocity, uv).xy;
		vec2 gradP = vec2(p0 - p1, p2 - p3) * 0.5;
		v = v - gradP * dt;
		gl_FragColor = vec4(v, 0.0, 1.0);
}
`,me=`
		precision highp float;
		uniform sampler2D velocity;
		uniform sampler2D velocity_new;
		uniform float v;
		uniform vec2 px;
		uniform float dt;
		varying vec2 uv;
		void main(){
		vec2 old = texture2D(velocity, uv).xy;
		vec2 new0 = texture2D(velocity_new, uv + vec2(px.x * 2.0, 0.0)).xy;
		vec2 new1 = texture2D(velocity_new, uv - vec2(px.x * 2.0, 0.0)).xy;
		vec2 new2 = texture2D(velocity_new, uv + vec2(0.0, px.y * 2.0)).xy;
		vec2 new3 = texture2D(velocity_new, uv - vec2(0.0, px.y * 2.0)).xy;
		vec2 newv = 4.0 * old + v * dt * (new0 + new1 + new2 + new3);
		newv /= 4.0 * (1.0 + v * dt);
		gl_FragColor = vec4(newv, 0.0, 0.0);
}
`;class D{constructor(e){i(this,"props");i(this,"uniforms");i(this,"scene",null);i(this,"camera",null);i(this,"material",null);i(this,"geometry",null);i(this,"plane",null);var t;this.props=e||{},this.uniforms=(t=this.props.material)==null?void 0:t.uniforms}init(...e){this.scene=new se,this.camera=new re,this.uniforms&&(this.material=new G(this.props.material),this.geometry=new J(2,2),this.plane=new q(this.geometry,this.material),this.scene.add(this.plane))}update(...e){!c.renderer||!this.scene||!this.camera||(c.renderer.setRenderTarget(this.props.output||null),c.renderer.render(this.scene,this.camera),c.renderer.setRenderTarget(null))}}class ye extends D{constructor(t){super({material:{vertexShader:S,fragmentShader:Z,uniforms:{boundarySpace:{value:t.cellScale},px:{value:t.cellScale},fboSize:{value:t.fboSize},velocity:{value:t.src.texture},dt:{value:t.dt},isBFECC:{value:!0}}},output:t.dst});i(this,"line");this.uniforms=this.props.material.uniforms,this.init()}init(){super.init(),this.createBoundary()}createBoundary(){const t=new He,s=new Float32Array([-1,-1,0,-1,1,0,-1,1,0,1,1,0,1,1,0,1,-1,0,1,-1,0,-1,-1,0]);t.setAttribute("position",new Oe(s,3));const r=new G({vertexShader:ue,fragmentShader:Z,uniforms:this.uniforms});this.line=new Ge(t,r),this.scene.add(this.line)}update(...t){const{dt:s,isBounce:r,BFECC:n}=t[0]||{};this.uniforms&&(typeof s=="number"&&(this.uniforms.dt.value=s),typeof r=="boolean"&&(this.line.visible=r),typeof n=="boolean"&&(this.uniforms.isBFECC.value=n),super.update())}}class ge extends D{constructor(t){super({output:t.dst});i(this,"mouse");this.init(t)}init(t){super.init();const s=new J(1,1),r=new G({vertexShader:le,fragmentShader:de,blending:Ye,depthWrite:!1,uniforms:{px:{value:t.cellScale},force:{value:new u(0,0)},center:{value:new u(0,0)},scale:{value:new u(t.cursor_size,t.cursor_size)}}});this.mouse=new q(s,r),this.scene.add(this.mouse)}update(...t){const s=t[0]||{},r=d.diff.x/2*(s.mouse_force||0),n=d.diff.y/2*(s.mouse_force||0),a=s.cellScale||{x:1,y:1},y=s.cursor_size||0,g=y*a.x,T=y*a.y,ze=Math.min(Math.max(d.coords.x,-1+g+a.x*2),1-g-a.x*2),Ce=Math.min(Math.max(d.coords.y,-1+T+a.y*2),1-T-a.y*2),$=this.mouse.material.uniforms;$.force.value.set(r,n),$.center.value.set(ze,Ce),$.scale.value.set(y,y),super.update()}}class xe extends D{constructor(e){super({material:{vertexShader:S,fragmentShader:me,uniforms:{boundarySpace:{value:e.boundarySpace},velocity:{value:e.src.texture},velocity_new:{value:e.dst_.texture},v:{value:e.viscous},px:{value:e.cellScale},dt:{value:e.dt}}},output:e.dst,output0:e.dst_,output1:e.dst}),this.init()}update(...e){const{viscous:t,iterations:s,dt:r}=e[0]||{};if(!this.uniforms)return;let n,a;typeof t=="number"&&(this.uniforms.v.value=t);const y=s??0;for(let g=0;g<y;g++)g%2===0?(n=this.props.output0,a=this.props.output1):(n=this.props.output1,a=this.props.output0),this.uniforms.velocity_new.value=n.texture,this.props.output=a,typeof r=="number"&&(this.uniforms.dt.value=r),super.update();return a}}class we extends D{constructor(e){super({material:{vertexShader:S,fragmentShader:ve,uniforms:{boundarySpace:{value:e.boundarySpace},velocity:{value:e.src.texture},px:{value:e.cellScale},dt:{value:e.dt}}},output:e.dst}),this.init()}update(...e){const{vel:t}=e[0]||{};this.uniforms&&t&&(this.uniforms.velocity.value=t.texture),super.update()}}class _e extends D{constructor(e){super({material:{vertexShader:S,fragmentShader:pe,uniforms:{boundarySpace:{value:e.boundarySpace},pressure:{value:e.dst_.texture},divergence:{value:e.src.texture},px:{value:e.cellScale}}},output:e.dst,output0:e.dst_,output1:e.dst}),this.init()}update(...e){const{iterations:t}=e[0]||{};let s,r;const n=t??0;for(let a=0;a<n;a++)a%2===0?(s=this.props.output0,r=this.props.output1):(s=this.props.output1,r=this.props.output0),this.uniforms&&(this.uniforms.pressure.value=s.texture),this.props.output=r,super.update();return r}}class be extends D{constructor(e){super({material:{vertexShader:S,fragmentShader:fe,uniforms:{boundarySpace:{value:e.boundarySpace},pressure:{value:e.src_p.texture},velocity:{value:e.src_v.texture},px:{value:e.cellScale},dt:{value:e.dt}}},output:e.dst}),this.init()}update(...e){const{vel:t,pressure:s}=e[0]||{};this.uniforms&&t&&s&&(this.uniforms.velocity.value=t.texture,this.uniforms.pressure.value=s.texture),super.update()}}class Se{constructor(e){i(this,"options");i(this,"fbos",{vel_0:null,vel_1:null,vel_viscous0:null,vel_viscous1:null,div:null,pressure_0:null,pressure_1:null});i(this,"fboSize",new u);i(this,"cellScale",new u);i(this,"boundarySpace",new u);i(this,"advection");i(this,"externalForce");i(this,"viscous");i(this,"divergence");i(this,"poisson");i(this,"pressure");this.options={iterations_poisson:32,iterations_viscous:32,mouse_force:20,resolution:.5,cursor_size:100,viscous:30,isBounce:!1,dt:.014,isViscous:!1,BFECC:!0,...e},this.init()}init(){this.calcSize(),this.createAllFBO(),this.createShaderPass()}getFloatType(){return/(iPad|iPhone|iPod)/i.test(navigator.userAgent)?Le:Ve}createAllFBO(){const t={type:this.getFloatType(),depthBuffer:!1,stencilBuffer:!1,minFilter:H,magFilter:H,wrapS:O,wrapT:O};for(const s in this.fbos)this.fbos[s]=new Ue(this.fboSize.x,this.fboSize.y,t)}createShaderPass(){this.advection=new ye({cellScale:this.cellScale,fboSize:this.fboSize,dt:this.options.dt,src:this.fbos.vel_0,dst:this.fbos.vel_1}),this.externalForce=new ge({cellScale:this.cellScale,cursor_size:this.options.cursor_size,dst:this.fbos.vel_1}),this.viscous=new xe({cellScale:this.cellScale,boundarySpace:this.boundarySpace,viscous:this.options.viscous,src:this.fbos.vel_1,dst:this.fbos.vel_viscous1,dst_:this.fbos.vel_viscous0,dt:this.options.dt}),this.divergence=new we({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src:this.fbos.vel_viscous0,dst:this.fbos.div,dt:this.options.dt}),this.poisson=new _e({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src:this.fbos.div,dst:this.fbos.pressure_1,dst_:this.fbos.pressure_0}),this.pressure=new be({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src_p:this.fbos.pressure_0,src_v:this.fbos.vel_viscous0,dst:this.fbos.vel_0,dt:this.options.dt})}calcSize(){const e=Math.max(1,Math.round(this.options.resolution*c.width)),t=Math.max(1,Math.round(this.options.resolution*c.height));this.cellScale.set(1/e,1/t),this.fboSize.set(e,t)}resize(){this.calcSize();for(const e in this.fbos)this.fbos[e].setSize(this.fboSize.x,this.fboSize.y)}update(){this.options.isBounce?this.boundarySpace.set(0,0):this.boundarySpace.copy(this.cellScale),this.advection.update({dt:this.options.dt,isBounce:this.options.isBounce,BFECC:this.options.BFECC}),this.externalForce.update({cursor_size:this.options.cursor_size,mouse_force:this.options.mouse_force,cellScale:this.cellScale});let e=this.fbos.vel_1;this.options.isViscous&&(e=this.viscous.update({viscous:this.options.viscous,iterations:this.options.iterations_viscous,dt:this.options.dt})),this.divergence.update({vel:e});const t=this.poisson.update({iterations:this.options.iterations_poisson});this.pressure.update({vel:e,pressure:t})}}class De{constructor(){i(this,"simulation");i(this,"scene");i(this,"camera");i(this,"output");this.simulation=new Se,this.scene=new se,this.camera=new re,this.output=new q(new J(2,2),new G({vertexShader:S,fragmentShader:he,transparent:!0,depthWrite:!1,uniforms:{velocity:{value:this.simulation.fbos.vel_0.texture},boundarySpace:{value:new u},palette:{value:b},bgColor:{value:j}}})),this.scene.add(this.output)}resize(){this.simulation.resize()}render(){c.renderer&&(c.renderer.setRenderTarget(null),c.renderer.render(this.scene,this.camera))}update(){this.simulation.update(),this.render()}}class Te{constructor(e){i(this,"props");i(this,"output");i(this,"autoDriver");i(this,"lastUserInteraction",performance.now());i(this,"running",!1);i(this,"_loop",this.loop.bind(this));i(this,"_resize",this.resize.bind(this));i(this,"_onVisibility");this.props=e,c.init(e.$wrapper),d.init(e.$wrapper),d.autoIntensity=e.autoIntensity,d.takeoverDuration=e.takeoverDuration,d.onInteract=()=>{this.lastUserInteraction=performance.now(),this.autoDriver&&this.autoDriver.forceStop()},this.autoDriver=new ce(d,this,{enabled:e.autoDemo,speed:e.autoSpeed,resumeDelay:e.autoResumeDelay,rampDuration:e.autoRampDuration}),this.init(),window.addEventListener("resize",this._resize),this._onVisibility=()=>{document.hidden?this.pause():Q.current&&this.start()},document.addEventListener("visibilitychange",this._onVisibility)}init(){c.renderer&&(this.props.$wrapper.prepend(c.renderer.domElement),this.output=new De)}resize(){c.resize(),this.output.resize()}render(){this.autoDriver&&this.autoDriver.update(),d.update(),c.update(),this.output.update()}loop(){this.running&&(this.render(),_.current=requestAnimationFrame(this._loop))}start(){this.running||(this.running=!0,this._loop())}pause(){this.running=!1,_.current&&(cancelAnimationFrame(_.current),_.current=null)}dispose(){try{if(window.removeEventListener("resize",this._resize),this._onVisibility&&document.removeEventListener("visibilitychange",this._onVisibility),d.dispose(),c.renderer){const e=c.renderer.domElement;e&&e.parentNode&&e.parentNode.removeChild(e),c.renderer.dispose(),c.renderer.forceContextLoss()}}catch{}}}const x=Y.current;x.style.position=x.style.position||"relative",x.style.overflow=x.style.overflow||"hidden";const P=new Te({$wrapper:x,autoDemo:R,autoSpeed:k,autoIntensity:B,takeoverDuration:I,autoResumeDelay:L,autoRampDuration:V});l.current=P,(()=>{var t;if(!l.current)return;const o=(t=l.current.output)==null?void 0:t.simulation;if(!o)return;const e=o.options.resolution;Object.assign(o.options,{mouse_force:p,cursor_size:h,isViscous:f,viscous:z,iterations_viscous:C,iterations_poisson:M,dt:F,BFECC:A,resolution:w,isBounce:E}),w!==e&&o.resize()})(),P.start();const ee=new IntersectionObserver(o=>{const e=o[0],t=e.isIntersecting&&e.intersectionRatio>0;Q.current=t,l.current&&(t&&!document.hidden?l.current.start():l.current.pause())},{threshold:[0,.01,.1]});ee.observe(x),N.current=ee;const te=new ResizeObserver(()=>{l.current&&(W.current&&cancelAnimationFrame(W.current),W.current=requestAnimationFrame(()=>{l.current&&l.current.resize()}))});return te.observe(x),X.current=te,()=>{if(_.current&&cancelAnimationFrame(_.current),X.current)try{X.current.disconnect()}catch{}if(N.current)try{N.current.disconnect()}catch{}l.current&&l.current.dispose(),l.current=null}},[A,h,F,E,f,M,C,p,w,z,K,R,k,B,I,L,V]),m.useEffect(()=>{var U;const v=l.current;if(!v)return;const b=(U=v.output)==null?void 0:U.simulation;if(!b)return;const j=b.options.resolution;Object.assign(b.options,{mouse_force:p,cursor_size:h,isViscous:f,viscous:z,iterations_viscous:C,iterations_poisson:M,dt:F,BFECC:A,resolution:w,isBounce:E}),v.autoDriver&&(v.autoDriver.enabled=R,v.autoDriver.speed=k,v.autoDriver.resumeDelay=L,v.autoDriver.rampDurationMs=V*1e3,v.autoDriver.mouse&&(v.autoDriver.mouse.autoIntensity=B,v.autoDriver.mouse.takeoverDuration=I)),w!==j&&b.resize()},[p,h,f,z,C,M,F,A,w,E,R,k,B,I,L,V]),Ae.jsx("div",{ref:Y,className:`liquid-ether-container ${ne||""}`,style:oe})}export{$e as default};
