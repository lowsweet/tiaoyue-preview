(()=>{const U=`#version 300 es
  out vec2 uv;
  uniform vec4 panel;
  uniform vec4 cap;
  uniform vec2 action;
  uniform vec3 shortcut;
  uniform vec3 room;
  flat out vec4 lamps;
  flat out vec4 pulse;
  void main() {
    vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    uv = vec2(p.x, 1.0 - p.y);
    gl_Position = vec4(p * 2.0 - 1.0, 0., 1.);
    // These values are identical throughout the pane. Compute them on the
    // three vertices rather than for every pixel and every refracted ray.
    float t = room.x, age = action.y;
    lamps = vec4(panel.y*(.28+.105*sin(t)),38.+22.*sin(.79*t),
                 panel.y*(.65+.125*cos(.84*t)),57.+40.*sin(.92*t));
    float wave = clamp((age-.105)/.335,0.,1.);
    float falloff = (1.-wave)*(1.-wave);
    float y = mix(cap.x+5.,panel.z,smoothstep(0.,.105,age))+(1.-falloff)*(panel.w-panel.z)*.86;
    pulse = vec4(y, wave, 34.+wave*340., smoothstep(0.,.042,age)*falloff);
    if (shortcut.y > 0.) {
      // The shortcuts send light up from the lower rim, from the point of contact.
      float rise = clamp(age/.46,0.,1.);
      pulse = vec4(panel.w - 78.*rise, rise, shortcut.y, smoothstep(0.,.055,age)*(1.-rise)*(1.-rise));
    }
  }`,J=`#version 300 es
  precision highp float;
  in vec2 uv;
  flat in vec4 lamps;
  flat in vec4 pulse;
  out vec4 color;
  uniform vec3 viewport; // canvas width, height and horizontal bleed
  uniform vec2 textureScale;
  uniform vec4 panel; // left, right, join, bottom
  uniform vec4 cap;   // top, bottom, tab radius, panel radius
  uniform vec3 tabs[4]; // centre, half-width, progress
  uniform vec3 pointer;
  uniform vec2 action; // source x, time from press
  uniform vec3 shortcut; // source x, wave width, local deflection in CSS pixels
  uniform vec3 room;   // phase, theme, light intensity

  float square(float x) { return x*x; }
  float spot(vec2 delta, vec2 size) {
    vec2 q = delta / size;
    return exp2(-dot(q,q));
  }
  // A 2.5-power superellipse has zero curvature where the corner meets a
  // straight edge. Only the corner pixels need the fractional power.
  float smoothLength(vec2 v) {
    if (min(v.x,v.y) <= 0.) return max(v.x,v.y);
    return pow(dot(v*v,sqrt(v)),.4);
  }
  float smoothBox(vec2 p, vec2 halfSize, float radius) {
    vec2 q = abs(p) - halfSize + radius;
    return smoothLength(q) - radius;
  }

  // The inward fillets use the same curvature as the convex outside corners.
  float distanceToGlass(vec2 p) {
    vec2 center = vec2(panel.x + panel.y, panel.z + panel.w) * .5;
    if (shortcut.y > 0. && p.y > panel.w-36.) {
      float offset = (p.x-shortcut.x)/shortcut.y;
      p.y -= shortcut.z * exp2(-1.55*offset*offset) * smoothstep(panel.w-36.,panel.w-12.,p.y);
    }
    float base = smoothBox(p-center, center-vec2(panel.x,panel.z), cap.w*1.24);
    if (p.y > panel.z+42.) return base;
    float d = base;
    for (int i=0; i<4; ++i) {
      vec3 tab = tabs[i];
      float x = p.x-tab.x;
      if (abs(x) > tab.y+42. || tab.y < 1.) continue;
      float stretch = min(1., tab.z/.49);
      float open = smoothstep(.45,.94,tab.z);
      float drop = 1.-.83*smoothstep(0.,.94,abs(x)/tab.y);
      float bottom = mix(cap.y+(panel.z-cap.y)*stretch*drop, panel.z+20., open);
      // Every crown is invariant, including during a reversal. Only the
      // underside stretches. Reflect the same curve at the two returns.
      float h = (bottom-cap.x)*.5;
      float rr = p.y < cap.x+h ? cap.z : mix(cap.z,5.,open);
      float button = smoothBox(vec2(x,p.y-cap.x-h),vec2(tab.y,h),min(h,rr));
      if (tab.z <= .49) {
        d = min(d,button);
        continue;
      }
      float fillet = cap.z*smoothstep(.49,.91,tab.z);
      vec2 corner = max(vec2(fillet)-vec2(base,button),0.);
      d = min(d,max(fillet,min(base,button))-smoothLength(corner));
    }
    return d;
  }

  vec3 environment(vec2 p) {
    float w = panel.y;
    vec2 a = lamps.xy, b = lamps.zw;
    float key = spot(p-a,vec2(w*.14,52.));
    float fill = spot(p-b,vec2(w*.163,63.));
    float bounce = spot(p-a-vec2(46.,-7.),vec2(w*.084,18.))
                 + spot(p-b+vec2(53.,5.),vec2(w*.09,22.));
    vec3 night = vec3(.0667) + room.z*(vec3(.075,.204,.377)*key
      + vec3(.076,.166,.38)*fill + vec3(.023,.183,.205)*bounce);
    vec3 day = vec3(.93) - room.z*(vec3(.22,.097,.01)*key
      + vec3(.208,.106,.005)*fill + vec3(.092,.006,-.02)*bounce);
    return mix(night, day, room.y);
  }

  // A short highlight travels only along the axis of the chosen tab. Once
  // through the joint, its footprint widens as it descends into the panel.
  vec3 transmission(vec2 p) {
    if (pulse.w <= 0.) return vec3(0.);
    float wave = pulse.y, span = pulse.z;
    if (shortcut.y > 0.) {
      vec2 q = p-vec2(shortcut.x,pulse.x);
      float arc = spot(q,vec2(span,12.+wave*42.));
      float bounce = spot(q+vec2(0.,14.),vec2(span*1.48,32.+wave*58.));
      return pulse.w * (arc+.52*bounce) * mix(vec3(.065,.24,.35),vec3(-.19,-.045,.045),room.y);
    }
    vec2 q = p-vec2(action.x,pulse.x);
    q.y += square(q.x/span)*wave*34.;
    float beam = spot(q,vec2(span,9.+wave*54.));
    float aura = spot(q+vec2(0.,14.),vec2(span*1.65,23.+wave*93.));
    vec3 radiance = vec3(.11,.19,.24)*beam + vec3(.03,.075,.13)*aura;
    return pulse.w * mix(radiance,vec3(-.06,.023,.052)*aura + vec3(.118)*beam,room.y);
  }

  void main() {
    vec2 p = uv*viewport.xy-vec2(viewport.z,94.);
    if (p.y > max(panel.w+42.,262.)) {
      color = vec4(0.);
      return;
    }
    float d = distanceToGlass(p);
    vec2 slope = vec2(dFdx(d),-dFdy(d));
    // Keep derivative quads away from the early-out above. A partial quad can
    // otherwise leave isolated single-pixel highlights below the shadow.
    if (p.y > max(panel.w+36.,255.)) {
      color = vec4(0.);
      return;
    }
    float aa = max(.31,length(slope)*.59);
    vec2 n = slope / max(.0001,length(slope));
    float day = room.y;
    float cover = 1.-smoothstep(-aa,aa,d);
    vec3 background = environment(p);
    vec4 exterior = vec4(0.);
    if (d > -aa) {
      // The fully covered interior never needs a drop shadow or ambient spill.
      float falloff = smoothstep(-94.,-17.,p.y)*(1.-smoothstep(142.,254.,p.y))
        *smoothstep(-16.,80.,min(p.x,panel.y-p.x));
      vec3 ground = vec3(mix(.0667,.93,day));
      vec3 extra = (background-ground)*falloff;
      float air = clamp(max(.0,max(extra.b*1.09,-extra.r*1.15)),0.,1.);
      // Exponential shadows still have visible alpha at a finite canvas edge.
      // Ease to zero before the last texel, also in the narrow mobile gutter.
      float side = min(p.x, panel.y-p.x);
      float fade = smoothstep(1.,viewport.z*.76,side+viewport.z);
      float shadow = (.16-day*.116)*exp2(-max(0.,d)*.14)*fade*(1.-smoothstep(16.,35.,d));
      exterior = vec4((extra+ground*air)*(1.-shadow),mix(air,1.,shadow));
      if (d > aa) {
        color = exterior;
        return;
      }
    }

    // Correct the width of the rim around a superelliptic bend. The distance
    // gradient is slightly shorter there than along a straight edge.
    float pixel = max(length(slope*textureScale),.84);
    float depth = max(-d,0.) / pixel;
    float head = 1.-smoothstep(panel.z-2.,panel.z+40.,p.y);
    float emphasis = head*(1.-smoothstep(28.,52.,abs(p.x-action.x)));
    vec2 toLight = pointer.xy-p;
    float hover = pointer.z > 0. ? pointer.z * spot(toLight,vec2(125.,86.)) : 0.;
    float crown = 1.-smoothstep(cap.y-4.,panel.z+6.,p.y);
    float wall = mix(7.4,5.1,crown);
    float bevel = 1.-smoothstep(0.,wall,depth);
    vec3 refraction = background;
    vec2 sampleAt = p;
    // Only the perimeter bends rays. Reuse the undistorted lighting in
    // the interior instead of sampling the same environment twice.
    if (depth < wall) {
      float bend = 1.-sqrt(max(0.,1.-bevel*bevel));
      sampleAt -= n*(bend*45.+bevel*13.);
      refraction = environment(sampleAt);
    }
    vec3 tint = mix(vec3(.19,.195,.21),vec3(1.),day);
    vec3 lens = mix(tint,refraction,mix(.68,.74,day)+bevel*.17);
    lens += mix(vec3(.003,.004,.009),vec3(.003),day);
    lens += (head*.023+emphasis*.049+hover*.028)*(1.-.6*day);
    lens += transmission(sampleAt);
    float sky = 1.-smoothstep(cap.x,cap.y,p.y);
    lens += .042*sky*(1.-day)*(1.-bevel);
    if (depth < wall) {
      // Two elongated studio reflections, with the narrower one on the
      // underside. A grazing reflection sits above a dark refracted band.
      float facing = dot(n, vec2(-.54,-.84167));
      float gloss = .5+.5*sin(.022*p.x+.86*room.x+.018*p.y);
      float window = smoothstep(.36,.99,facing);
      float opposite = smoothstep(.46,1.,-facing);
      float arc = pow(abs(dot(n,vec2(.715,.699))),12.);
      vec2 incident = toLight*inversesqrt(4.+dot(toLight,toLight));
      float sweep = hover*smoothstep(-.34,.96,dot(n,incident));
      float shine = window*(.18+.46*gloss) + opposite*(.12+.31*(1.-gloss));
      shine *= .58+.29*head+.34*emphasis;
      shine += arc*(.38+.23*head) + sweep*.6;
      float rim = 1.-smoothstep(.20,1.02,depth);
      float band = exp2(-square((depth-1.15)/.58));
      float glint = exp2(-square((depth-2.26)/.91));
      float glow = exp2(-square((depth-2.65)/2.12));
      vec3 spec = mix(vec3(.905,.965,1.),vec3(1.),day);
      float light = min(1.,.105+shine);
      float reverse = 1.-smoothstep(.09,.48,shine);
      lens *= 1.-band*(.076+.118*reverse)*(1.-.7*day)-bevel*.048*(1.-day);
      lens += spec*(light*glint*.106+glow*(.014+.106*shine))*bevel*(1.-.48*day);
      lens += vec3(.018,.049,.078)*glint*max(n.y,0.)*(1.-day);
      lens = mix(lens,vec3(.42,.51,.65),day*reverse*rim*.46);
      lens = mix(lens,spec,rim*max(light,day*(1.-reverse)*.92));
    }
    color = mix(exterior,vec4(clamp(lens,0.,1.),1.),cover);
  }`;window.TYGlassOptics=(f,Q,i,v)=>{if(!i||i.rendered?.plain)return;const r=document.createElement("canvas"),t=r.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0});if(!t)return;const p=t.createProgram();for(const[e,o]of[[t.VERTEX_SHADER,U],[t.FRAGMENT_SHADER,J]]){const n=t.createShader(e);t.shaderSource(n,o),t.compileShader(n),t.attachShader(p,n),t.deleteShader(n)}if(t.linkProgram(p),!t.getProgramParameter(p,t.LINK_STATUS)){console.warn("Glass surface unavailable",t.getProgramInfoLog(p),...t.getAttachedShaders(p).map(e=>t.getShaderInfoLog(e))),t.deleteProgram(p);return}t.useProgram(p);const s={};for(const e of["viewport","textureScale","panel","cap","tabs","action","shortcut","pointer","room"])s[e]=t.getUniformLocation(p,e);Q.append(r);const A=new Float32Array(12),F=navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4,I=F?78:47;let a,O=1,G=0,g=0,L=0,l=!1,y=!1,z=0,q=0,M=.18,_=0,P=0,m=0,u=0,S=1,j=0,B=0,x=!1,E=!1,h=0,D=document.documentElement.dataset.theme==="light"?1:0;function R(){h&&clearTimeout(h),g&&cancelAnimationFrame(g),h=g=0}function d(e=!1){if(g||l||y||!a||v.matches||i.frame)return;const o=e||x||Math.abs(m-u)>.01;if(h){if(!o)return;clearTimeout(h),h=0}if(!o&&E&&Math.abs(S-.53)<.005)return;const n=I-(performance.now()-L)-8;o||n<=0?g=requestAnimationFrame(W):h=setTimeout(()=>{h=0,d(!0)},n)}function w(e){if(!z||!q||!a||y)return;const o=Math.min(.1,Math.max(0,e-L)*.001);L=e;const n=v.matches;if(M=n?.18:M+(E?0:o*.225),x){const c=i.outline.getBoundingClientRect();_=j-c.left,P=B-c.top,u=+(P<=a.bottom),x=!1}m+=(u-m)*(1-Math.exp(-o*15)),Math.abs(m-u)<.001&&(m=u),S+=((E?.53:1)-S)*(n?1:1-Math.exp(-o*8)),t.uniform4f(s.panel,a.left-.5,a.right+.5,a.join-.5,a.bottom+.5),t.uniform4f(s.cap,a.top-.5,a.join-a.gap+.5,a.cap+.5,a.corner+.5),t.uniform3fv(s.tabs,A),t.uniform2f(s.action,G,O),t.uniform3f(s.pointer,_,P,n?0:m),t.uniform3f(s.room,M,D,S),t.drawArrays(t.TRIANGLES,0,3)}function W(e){g=0,!(l||y||!a||i.frame)&&((x||Math.abs(m-u)>.01||e-L>=I-1)&&w(e),d())}function N(){const e=r.getBoundingClientRect();if(!e.width||!e.height)return;const n=Math.min(2,devicePixelRatio||1,Math.sqrt((F?95e4:185e4)/(e.width*e.height))),c=Math.round(e.width*n),b=Math.round(e.height*n);e.width===z&&e.height===q&&c===r.width&&b===r.height||(z=e.width,q=e.height,c!==r.width&&(r.width=c),b!==r.height&&(r.height=b),t.viewport(0,0,r.width,r.height),t.uniform3f(s.viewport,z,q,-r.offsetLeft),t.uniform2f(s.textureScale,r.width/z,r.height/q),(!l||v.matches)&&w(performance.now()))}function V(e,o,n,c){return y||e.plain||o.length!==4?(k(),!1):(a=e,O=n,G=(a.tabLeft+a.tabRight)/2,t.uniform3f(s.shortcut,c?.x??0,c?.width??0,c?.depth??0),o.forEach(({x:b,end:K,value:Z},C)=>{A[C*3]=(b+K)/2,A[C*3+1]=(K-b+1)/2,A[C*3+2]=Z}),f.hasAttribute("data-optical")||(f.setAttribute("data-optical",""),i.outline.pauseAnimations()),R(),(!l||v.matches)&&w(performance.now()),i.frame||d(),!0)}function k(){a=null,R(),f.removeAttribute("data-optical"),!l&&!v.matches&&i.outline.unpauseAnimations()}const X={paint:V,suspend:k,pointer(e,o){j=e,B=o,x=!0,d(!0)},clear(){x=!1,u=0,d()},pause(e){const o=l;l=e,l?(R(),v.matches&&w(performance.now())):(o&&w(performance.now()),d())}},Y=new ResizeObserver(N);Y.observe(r);const T=e=>{E=e.type==="focusin"&&e.target.matches("[contenteditable=true],textarea"),d(!0)};f.addEventListener("focusin",T),f.addEventListener("focusout",T);const H=new MutationObserver(()=>{D=document.documentElement.dataset.theme==="light"?1:0,(!l||v.matches)&&w(performance.now())});return H.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),r.addEventListener("webglcontextlost",()=>{y=!0,k(),Y.disconnect(),H.disconnect(),f.removeEventListener("focusin",T),f.removeEventListener("focusout",T),i.material=null,i.target=null,i.update()},{once:!0}),N(),i.material=X,V(i.rendered,i.tabs,1),X}})();
