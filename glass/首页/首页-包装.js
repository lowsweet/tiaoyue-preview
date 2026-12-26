import*as d from"./vendor/three-foil-160.js";const I=2.2,H=3.6,ce=I/2,R=H/2,ee=e=>Math.min(1,Math.max(0,e));function N(e,t,l){const r=ee((l-e)/(t-e));return r*r*(3-2*r)}const O=e=>2*Math.abs(e-2*Math.floor((e+1)/2))-1,te=e=>1.18+.04*O(e*21+.3)+.022*Math.sin(57*e+2)+.028*Math.sin(8.7*e+1.1),oe=e=>Math.pow(Math.max(0,1-Math.pow(Math.abs(e/ce),2.6)),.55);function fe(e,t){const l=R-Math.abs(t),r=.008*(1+Math.sin(e*78))*(1-N(.14,.3,l)),m=Math.sin(7.3*e+2.1*t)*Math.sin(5.7*t-1.7*e)+.6*Math.sin(17*e+9*t)*Math.sin(13*t-5*e);return .004+r+(.26+.0035*m)*oe(e)*N(.16,1.15,l)}function ue(e,t){const l=t?8:56,r=200,m=new d.PlaneGeometry(I,H,r,l),{position:s,uv:x}=m.attributes,U=new Float32Array(s.count);for(let c=0;c<s.count;c++){const u=e*s.getX(c),E=te(u),g=t?E:-R+.018*O(u*50+.7),F=t?R+.018*O(u*50):E,y=g+(F-g)*x.getY(c);s.setXYZ(c,u,y,e*fe(u,y)),x.setY(c,(y+R)/H),U[c]=e*.16*oe(u)*N(-.52,1.28,y)}s.setUsage(d.DynamicDrawUsage),m.computeVertexNormals();const M=s.array.slice();function W(c,u,E){const g=u*I*(c-.5),F=te(g),y=.55+.5*c+E*.45,p=s.array;for(let A=0,n=0;A<s.count;A++,n+=3){if(!t){p[n+2]=M[n+2]+U[A]*c;continue}const S=(g-M[n])*u;if(S<=0){p[n]=M[n],p[n+1]=M[n+1],p[n+2]=M[n+2];continue}const L=1.7*(1-Math.exp(-y*S/1.7)),w=Math.cos(L),C=Math.sin(L),D=M[n+1]-F;p[n]=g+u*(D*C-S*w),p[n+1]=F+S*C+D*w,p[n+2]=M[n+2]+S*.12*c}s.needsUpdate=!0,m.computeVertexNormals()}return{geo:m,deform:W}}const pe=`
  varying vec2 paper;
  varying vec3 surface;
  varying vec3 eye;
  void main() {
    paper=uv;
    surface=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    eye=-p.xyz;
    gl_Position=projectionMatrix*p;
  }`,de=`
  uniform sampler2D studio;
  uniform sampler2D artwork;
  uniform vec3 crest, base, shade;
  uniform float glint, titleSweep;
  varying vec2 paper;
  varying vec3 surface;
  varying vec3 eye;
  vec3 lightAt(float cell, vec2 p) {
    vec2 origin=vec2(mod(cell,4.),floor(cell*.25));
    // The cell id changes abruptly at the printed edges, unlike the normal.
    // Stay on the base level to keep adjacent illumination samples separate.
    return texture2D(studio,(origin+p)*vec2(.25,.5),-12.).rgb;
  }
  void main() {
    vec3 ray=reflect(-normalize(eye),normalize(surface));
    vec2 spot=normalize(ray+vec3(0.,0.,1.0001)).xy*.496+.5;
    if(!gl_FrontFacing) {
      gl_FragColor=vec4(lightAt(7.,spot),1.);
      return;
    }
    float f=dot(vec2(paper.x,1.-paper.y),vec2(.272,.728));
    vec3 foil=mix(mix(crest,base,min(f*2.,1.)),shade,max(0.,2.*f-1.));
    float line=mod(paper.x-.18*(1.-paper.y)-.08,.14);
    foil+=step(line,.068)*.04*(1.-foil);
    vec4 label=texture2D(artwork,paper);
    vec3 ink=6.*mix(foil,label.rgb,label.a);
    vec3 lo=min(floor(ink),vec3(5.));
    vec3 dark=vec3(lightAt(lo.r,spot).r,lightAt(lo.g,spot).g,lightAt(lo.b,spot).b);
    vec3 bright=vec3(lightAt(lo.r+1.,spot).r,lightAt(lo.g+1.,spot).g,lightAt(lo.b+1.,spot).b);
    vec3 color=mix(dark,bright,ink-lo);
    if(glint>0. && paper.y>.89){
      float stripe=paper.x+.28*(1.-paper.y)+.32-glint*1.7;
      float spec=exp(-stripe*stripe*32.)*smoothstep(.89,.97,paper.y);
      color+=spec*(.23+.32*color.b)*(1.-color);
    }
    // Protect the printed water and headline from the foil's white point.
    // Only the headline ink below the waves catches the moving softbox.
    if(titleSweep>=0. && paper.y>.22 && paper.y<.69 && label.a>0.){
      color=mix(color,label.rgb,.38*label.a);
      if(titleSweep>0. && paper.y<.36){
        float d=paper.x-.48*(paper.y-.29)+.08*ray.x-mix(-.08,1.08,titleSweep);
        float sheen=.13*exp(-96.*d*d)+.10*exp(-720.*d*d);
        color=mix(color,crest,sheen*label.a);
      }
    }
    gl_FragColor=vec4(color,1.);
  }`;async function ne(e){const t=new Image;return t.src=new URL(e,import.meta.url).href,await t.decode(),t}let v,re;function me(e,t,l){if(clearTimeout(re),v)return v.kind!==e&&(v.art.image=l,v.art.needsUpdate=!0,v.kind=e),v;const r=new d.WebGLRenderer({alpha:!0,antialias:!0});r.setClearColor(0,0),r.domElement.className="parcel-foil",r.domElement.setAttribute("aria-hidden","true");const m=new d.Texture(t),s=new d.Texture(l);s.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy()),m.needsUpdate=s.needsUpdate=!0;const x=new d.ShaderMaterial({vertexShader:pe,fragmentShader:de,side:d.DoubleSide,uniforms:{studio:{value:m},artwork:{value:s},crest:{value:null},base:{value:null},shade:{value:null},glint:{value:0},titleSweep:{value:0}}});return v={renderer:r,material:x,lamp:m,art:s,kind:e},v}function ae(){if(!v)return;const{renderer:e,material:t,lamp:l,art:r}=v;l.dispose(),r.dispose(),t.dispose(),e.dispose(),e.forceContextLoss(),v=null}export async function createFoil(e,t,l,r,m){const s=v?.kind===t?[]:await Promise.all([ne(r("light")),ne(r(t+"-print"))]);if(l.aborted)return;const{renderer:x,material:U}=me(t,...s),{crest:M,base:W,shade:c,glint:u,titleSweep:E}=U.uniforms;u.value=0,E.value=t==="vip"?0:-1,[M.value,W.value,c.value]=m;const g=x.domElement,F=new d.Scene,y=new d.PerspectiveCamera(30,1,.1,60),p=new d.Group,A=new d.Group,n=new d.Group;F.add(p),p.add(A),A.add(n),A.position.y=1.5,n.position.y=-1.5;const S=[],L=[];for(const o of[S,L])for(const f of[1,-1]){const h=ue(f,o===L);o.push(h);const i=new d.Mesh(h.geo,U);i.frustumCulled=!1,(o===L?n:p).add(i)}let w=!1,C=0,D=0,G=0,X=0,k=0,B=0,V=0;function Y(){p.rotation.set(-.06+G+.11*V,D,-.02),p.scale.z=1+.34*V,x.render(F,y)}function Z(){if(w)return;const o=e.classList.contains("mini-parcel"),f=Math.round(e.offsetWidth*1.56),h=Math.round(e.offsetHeight*1.58),i=o?Math.round(e.offsetWidth*1.12):f,a=o?Math.round(e.offsetHeight*1.12):h,b=Math.min(2,window.devicePixelRatio||1);!i||!a||i===X&&a===k&&b===B||(X=i,k=a,B=b,x.setDrawingBufferSize(i,a,b),y.position.z=H*1.58/(2*Math.tan(Math.PI/12)),y.setViewOffset(f,h,(f-i)/2,o?(h-a)/2:-e.offsetHeight*.23,i,a),Y())}function ie(o,f,h,i,a){if(w)return;L.forEach(T=>T.deform(o,f,h));const b=o>0&&o<1?f>0?o:1-o:0;J(i.yaw*a,i.pitch*a,i.puff*a,b)}function se(o){if(w)return;const f=performance.now(),h=D,i=G,a=b=>{if(w)return;const T=ee((b-f)/620),P=1-T;D=h*P,G=i*P,S.forEach(le=>le.deform(1-2.70158*P*P*P+1.70158*P*P,o,0));const z=T*1.3;A.rotation.set(3*z,.8*z*o,-2.5*z*o),A.position.set(-1.2*z*o,1.5+3.2*z-3*z*z,2.2*z),Y(),T<1&&(C=requestAnimationFrame(a))};C=requestAnimationFrame(a)}const _=new ResizeObserver(Z);let j;function J(o,f,h=0,i=0,a=0){if(!w){if(t==="vip"){a?j??=a+.38:j=1/0;const b=(a-j)/1.35;E.value=b>0&&b<1?b:0}u.value=i,D=o,G=f,V=h,Y()}}function K(o){w||(_.disconnect(),e.removeAttribute("data-foil"),e=o,Z(),e.append(g),e.setAttribute("data-foil",""),_.observe(e))}function q(o=!1){if(!w){w=!0,_.disconnect(),cancelAnimationFrame(C),l.removeEventListener("abort",Q),g.removeEventListener("webglcontextlost",$),g.remove(),e.removeAttribute("data-foil");for(const f of[...S,...L])f.geo.dispose();x.renderLists.dispose(),o?ae():re=setTimeout(ae,15e3)}}const Q=()=>q(),$=()=>q(!0);l.addEventListener("abort",Q,{once:!0}),g.addEventListener("webglcontextlost",$,{once:!0});try{return K(e),{tear:ie,open:se,pose:J,mount:K}}catch(o){throw q(!0),o}}
