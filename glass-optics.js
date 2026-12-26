(()=>{const je=`#version 300 es
  out vec2 uv;
  uniform vec4 panel;
  uniform vec4 cap;
  uniform vec2 action;
  uniform vec3 shortcut;
  uniform vec4 room;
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
  }`,ke=`#version 300 es
  precision highp float;
  in vec2 uv;
  flat in vec4 lamps;
  flat in vec4 pulse;
  out vec4 color;
  uniform vec3 viewport; // width, height, then studio bleed or lower-row lighting flag
  uniform vec2 textureScale;
  uniform vec4 panel; // left, right, join, bottom
  uniform vec4 cap;   // top, bottom, tab radius, panel radius
  uniform vec3 tabs[4]; // centre, half-width, progress
  uniform vec3 pointer;
  uniform vec2 action; // source x, time from press
  uniform vec3 shortcut; // source x, wave width, local deflection in CSS pixels
  uniform vec4 room;   // phase, theme, light intensity, warmth
  uniform vec2 daily;  // everyday lighting mix and the moving key light's x
  uniform sampler2D skyMap;
  uniform vec4 skyBounds; // outline origin in the sky and inverse sky size
  uniform vec3 sweep; // travelling light in local CSS pixels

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

  // The tab and header share their continuous contour, displaced sample,
  // warm lighting and bevel. The header passes premultiplied colour so
  // the actual backdrop can show through its centre and reverse edge.
  const float tabWall = 5.1;
  vec2 refractAt(vec2 p, vec2 n, float bevel, float wave) {
    float bend = 1.-sqrt(max(0.,1.-bevel*bevel));
    return p-n*(bend*45.+bevel*13.)*(1.+.28*wave);
  }

  // Apply the same linear colour transform to spill and lens. Neutral
  // highlights, premultiplied alpha and the original refraction stay intact.
  vec4 illuminate(vec4 sampleColor) {
    vec3 c = sampleColor.rgb;
    vec3 warm = vec3(c.b, mix(c.r,c.g,.22), mix(c.r,c.g,.14));
    return vec4(mix(c,warm,room.w),sampleColor.a);
  }

  vec4 shadeRim(vec4 lens, vec2 p, vec2 n, float depth, float bevel,
                float head, float emphasis, float passing, vec2 toLight, float hover) {
    float day = room.y;
    float sweepPower = daily.x*room.z;
    // Two elongated studio reflections, with the narrower one on the
    // underside. A grazing reflection sits above a dark refracted band.
    float facing = dot(n, vec2(-.54,-.84167));
    float gloss = .5+.5*sin(.022*p.x+.86*room.x+.018*p.y);
    float highlight = smoothstep(.24,.99,passing);
    gloss = mix(gloss,highlight,.76*sweepPower);
    float window = smoothstep(.36,.99,facing);
    float opposite = smoothstep(.46,1.,-facing);
    float arc = pow(abs(dot(n,vec2(.715,.699))),12.);
    vec2 incident = toLight*inversesqrt(4.+dot(toLight,toLight));
    float sweep = hover*smoothstep(-.34,.96,dot(n,incident));
    float shine = window*(.18+.46*gloss) + opposite*(.12+.31*(1.-gloss));
    shine *= .58+.29*head+.34*emphasis;
    shine += arc*(.38+.23*head) + sweep*.6;
    shine += sweepPower*highlight*(.12+.26*head);
    float rim = 1.-smoothstep(.20,1.02,depth);
    float band = exp2(-square((depth-1.15)/.58));
    float glint = exp2(-square((depth-2.26)/.91));
    float glow = exp2(-square((depth-2.65)/2.12));
    vec3 spec = mix(vec3(.905,.965,1.),vec3(1.),day);
    float light = min(1.,.16+shine);
    float reverse = 1.-smoothstep(.09,.48,shine);
    lens.rgb *= 1.-band*(.046+.071*reverse)*(1.-.7*day)-bevel*.028*(1.-day);
    float soft = (light*glint*.11+glow*(.032+.13*shine))*bevel*(1.-.48*day)*(1.-.32*daily.x);
    lens.rgb += spec*soft;
    lens.a = min(1.,lens.a+soft);
    lens.rgb *= 1.-daily.x*day*(.019*band+.011*glow);
    float edgeShade = .045*band+.018*glow;
    lens.rgb *= 1.-sweepPower*day*max(0.,-passing)*edgeShade;
    float bounce = glint*max(n.y,0.)*(1.-day);
    lens.rgb += vec3(.026,.064,.095)*bounce;
    lens.a = min(1.,lens.a+.095*bounce);
    // On a pale backdrop a translucent pane needs a little more reflected
    // light inside the bevel. Opaque studio surfaces keep their own lighting.
    float reflected = min(1.,soft*4.5+daily.x*glow*bevel*.115);
    lens = mix(lens,vec4(spec,1.),day*(1.-lens.a)*reflected);
    lens = mix(lens,vec4(.42,.51,.65,1.),day*reverse*rim*.46*lens.a*lens.a);
    lens = mix(lens,vec4(spec,1.),rim*max(light,day*(1.-reverse)*.92));
    float edge = smoothstep(.03,.92,shine);
    lens = mix(lens,vec4(spec,1.),daily.x*(.13+.26*edge)*rim);
    float flash = daily.x*edge*glow*bevel*.066;
    lens.rgb += spec*flash;
    lens.a = min(1.,lens.a+flash);
    return lens;
  }`,He=ke+`
  uniform vec2 capsules[6];
  void main() {
    vec2 p = uv*viewport.xy;
    float h = viewport.y*.5;
    float edge = viewport.x;
    for (int i=0; i<6; ++i) {
      if (capsules[i].y <= 0.) break;
      edge = min(edge,abs(p.x-capsules[i].x)-capsules[i].y);
    }
    float d = smoothLength(vec2(max(0.,edge+h),abs(p.y-h)))-h;
    vec2 slope = vec2(dFdx(d),-dFdy(d));
    float aa = max(.31,length(slope)*.59);
    if (d > aa) {
      color = vec4(0.);
      return;
    }
    float depth = max(-d,0.) / max(length(slope*textureScale),.84);
    float opacity = mix(.34,.24-.08*room.w,room.y);
    vec3 tint = mix(vec3(.17,.215,.29),vec3(.963,.978,1.),room.y);
    // The sky fades to paper white at the skills. Pick up the darker
    // underside of the panel in the lower face, keeping transmission intact.
    float floorLight = viewport.z * room.y;
    tint -= vec3(.285,.244,.164)*floorLight*(.35+.65*p.y/viewport.y);
    vec4 lens = vec4(tint*opacity,opacity);
    if (depth < tabWall) {
      vec2 n = slope / max(.0001,length(slope));
      float bevel = 1.-smoothstep(0.,tabWall,depth);
      float passing = 0.;
      if (daily.x > 0.) {
        passing = sin(dot(vec3(p,1.),sweep));
        vec2 hit = refractAt(p,n,bevel,daily.x*passing);
        vec4 sky = texture(skyMap,(hit+skyBounds.xy)*skyBounds.zw);
        float strength = mix(.75,.38,room.y);
        lens = mix(lens,vec4(sky.rgb,1.),sky.a*daily.x*strength*smoothstep(.02,.67,bevel));
      }
      // The HTML control above already owns the pointer reflection.
      lens = shadeRim(lens,p,n,depth,bevel,1.,0.,passing,vec2(0.),0.);
      if (floorLight > 0.) {
        float away = smoothstep(-.75,.86,dot(n,vec2(.54,.84)));
        float dim = .17*exp2(-square((depth-1.25)/.76))+.045*bevel;
        lens = mix(lens,vec4(.31,.365,.48,1.),floorLight*dim*(.24+.76*away));
      }
    }
    lens.rgb = min(lens.rgb,vec3(lens.a));
    color = illuminate(lens)*(1.-smoothstep(-aa,aa,d));
  }`,Ke=ke+`
  // Canvas prompt in outline coordinates: centre y, half size and radius.
  uniform vec4 editorBox;
  uniform float editorAmount;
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

  vec3 festiveRoom(vec2 p) {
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

  // The daily sky is composited through the glass. Only its local
  // reflections travel with the tab, so the sky has no panel-sized edge.
  vec3 environment(vec2 p, float inside) {
    if (daily.x <= 0.) return festiveRoom(p);
    vec3 base = vec3(mix(.0667,.93,room.y));
    if (inside > 0. && p.y < panel.z+100.) {
      float pool = spot(p-vec2(daily.y,panel.z-12.),vec2(115.,45.));
      float hand = pointer.z*spot(p-pointer.xy,vec2(126.,75.));
      vec3 cool = vec3(-.028,.008,.016);
      base += mix(vec3(.031,.12,.16),cool,room.y)
            * (pool+.5*hand)*inside*room.z;
    }
    if (daily.x >= 1.) return base;
    return mix(festiveRoom(p),base,daily.x);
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
    float end = max(panel.w+36.,255.);
    bool editor = editorAmount > 0. && editorBox.z > 0. && p.y > panel.w;
    if (editor) end = max(end,editorBox.x+editorBox.z+22.);
    // The daily sky already covers the space above the tab shadows.
    if (p.y > end+7. || (daily.x >= 1. && p.y < cap.x-36.)) {
      color = vec4(0.);
      return;
    }
    float d = distanceToGlass(p);
    // Reuse the studio's sky, refraction and highlight pass in the space
    // below the template cards. The glass follows the prompt's real width.
    if (editor) {
      vec2 center = vec2(.5*(panel.x+panel.y),editorBox.x);
      float prompt = smoothBox(p-center,editorBox.yz,editorBox.w);
      editor = prompt < d;
      d = min(d,prompt);
    }
    vec2 slope = vec2(dFdx(d),-dFdy(d));
    // Keep derivative quads away from the early-out above. A partial quad can
    // otherwise leave isolated single-pixel highlights below the shadow.
    if (p.y > end) {
      color = vec4(0.);
      return;
    }
    float aa = max(.31,length(slope)*.59);
    vec2 n = slope / max(.0001,length(slope));
    float day = room.y;
    float cover = 1.-smoothstep(-aa,aa,d);
    vec3 background = environment(p,cover);
    float ground = mix(.0667,.93,day);
    vec4 exterior = vec4(0.);
    if (d > -aa) {
      // The fully covered interior never needs a drop shadow or ambient spill.
      float side = min(p.x,panel.y-p.x);
      float falloff = smoothstep(-94.,-17.,p.y)*(1.-smoothstep(142.,254.,p.y))
        *smoothstep(-16.,80.,side);
      vec3 extra = (background-ground)*falloff;
      float air = clamp(max(.0,max(extra.b*1.09,-extra.r*1.15)),0.,1.);
      // Exponential shadows still have visible alpha at a finite canvas edge.
      // Ease to zero before the last texel, also in the narrow mobile gutter.
      float fade = smoothstep(1.,viewport.z*.76,side+viewport.z);
      float pearl = day*daily.x;
      float shadow = (mix(.108,.038,day)+.029*daily.x-.047*pearl)
                   * exp2(-max(0.,d)*mix(.14,.25,pearl))*fade*(1.-smoothstep(16.,35.,d));
      exterior = vec4((extra+ground*air)*(1.-shadow),mix(air,1.,shadow));
      if (d > aa) {
        color = illuminate(exterior);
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
    float wall = mix(7.4,tabWall,crown);
    float bevel = 1.-smoothstep(0.,wall,depth);
    vec3 refraction = background;
    vec2 sampleAt = p;
    float passing = 0.;
    float sweepPower = daily.x*room.z;
    // Only the perimeter bends rays. Reuse the undistorted lighting in
    // the interior instead of sampling the same environment twice.
    if (depth < wall) {
      // Follow the same tilted reflection as the transmitted sky. Only the
      // narrow glass wall needs the extra calculation, never the text area.
      if (sweepPower > 0.) passing = sin(dot(vec3(p,1.),sweep));
      sampleAt = refractAt(p,n,bevel,sweepPower*passing);
      refraction = environment(sampleAt,1.-bevel*.82);
    }
    // Spread a little of the two existing lamps below the join. This stays
    // registered with the moving light without a blur pass or another texture.
    vec2 offset = abs(sampleAt.x-lamps.xz) / panel.y;
    float spill = 1.-smoothstep(.01,.46,min(offset.x,offset.y));
    float height = clamp((sampleAt.y-panel.z)/max(1.,panel.w-panel.z),0.,1.);
    if (editor) {
      float v = clamp(.5+.5*(sampleAt.y-editorBox.x)/editorBox.z,0.,1.);
      height = mix(.42,1.,v);
    }
    float wash = (.21+.79*spill)*(.28+.72*height)*room.z;
    vec3 tint = mix(mix(vec3(.345,.397,.474),vec3(.29,.312,.36),daily.x),vec3(1.),day);
    vec3 lens = mix(tint,refraction,.795+bevel*.089);
    lens += mix(vec3(.015,.055,.108),vec3(-.056,-.017,.01),day)*wash*(1.-.89*daily.x);
    // Leave the specular rim bright, but compress the lamp peaks behind type.
    lens -= max(refraction-vec3(.10,.135,.23),0.)*(.43*head*(1.-bevel)*(1.-day));
    lens += (head*.026+emphasis*.036+hover*.021)*(1.-.6*day);
    lens += transmission(sampleAt);
    float sky = 1.-smoothstep(cap.x,cap.y,p.y);
    lens += .042*sky*(1.-day)*(1.-bevel);
    // Only the curved wall needs a displaced sample. At the centre the
    // compositor passes the actual page through the pane unchanged.
    float bent = smoothstep(.02,.67,bevel);
    if (depth < wall) {
      if (daily.x > 0. && room.z > 0.) {
        vec4 field = texture(skyMap,(sampleAt+skyBounds.xy)*skyBounds.zw);
        vec3 refracted = mix(vec3(ground),field.rgb,field.a*room.z);
        lens = mix(lens,refracted,.75*bent*daily.x);
      }
      lens = shadeRim(vec4(lens,1.),p,n,depth,bevel,head,emphasis,passing,toLight,hover).rgb;
    }
    // Lift the lower face as the sky fades out. Keep the bevel and its
    // moving highlights clear, independent of the brightness of the sky.
    if (daily.x > 0.) {
      vec3 lift = mix(vec3(.046,.062,.083),vec3(.154,.193,.242),smoothstep(0.,.88,height));
      lens += daily.x*(1.-bevel)*mix(lift,vec3(.042,.046,.052),day);
    }
    // Replace part of the neutral room with the actual sky behind the
    // canvas. Keep the premultiplied RGB in gamut, even in a white glint.
    lens = clamp(lens,0.,1.);
    float low = min(min(lens.r,lens.g),lens.b);
    float high = max(max(lens.r,lens.g),lens.b);
    float through = min(mix(.55,.395,day)*(1.-.32*bevel),
                        min(low/ground,(1.-high)/(1.-ground)));
    vec4 glass = vec4(lens-ground*through,1.-through);
    if (daily.x > 0.) {
      // Use a continuous transmission profile all the way to the toolbar.
      // The sampled rim replaces, rather than doubles, the light behind it.
      // Use the existing broad reflections to modulate transmission, keeping
      // the toolbar calm as the brighter folds pass through the upper pane.
      float clearTop = mix(.63,.65,day);
      float falloff = mix(.12,.19,day);
      float clarity = clearTop-falloff*smoothstep(.0,1.,height)
                    + (.105*spill-.022)*(1.-.72*height)*room.z;
      float opacity = 1.-clarity*(1.-bent);
      glass = mix(glass,vec4(lens*opacity,opacity),daily.x);
    }
    color = illuminate(mix(exterior,glass,cover));
    if (editor) color *= editorAmount;
  }`;function Ae(x,M=!1){const l=document.createElement("canvas"),e=l.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0});if(!e)return;const a=e.createProgram();for(const[r,se]of[[e.VERTEX_SHADER,je],[e.FRAGMENT_SHADER,M?He:Ke]]){const n=e.createShader(r);e.shaderSource(n,se),e.compileShader(n),e.attachShader(a,n),e.deleteShader(n)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)){console.warn("Glass surface unavailable",e.getProgramInfoLog(a),...e.getAttachedShaders(a).map(r=>e.getShaderInfoLog(r))),e.deleteProgram(a);return}e.useProgram(a);const N={};M&&(N.capsules=e.getUniformLocation(a,"capsules"));for(const r of["viewport","textureScale","panel","cap","tabs","action","shortcut","pointer","room","daily","skyBounds","sweep","editorBox","editorAmount"])N[r]=e.getUniformLocation(a,r);return e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,x?.width||1,x?.height||1,0,e.RGBA,e.UNSIGNED_BYTE,null),{canvas:l,gl:e,u:N}}window.TYGlassOptics=(x,M,l,e,a,N=!1)=>{if(!l||l.rendered?.plain)return;const r=a?.img,se=Ae(r);if(!se)return;const{canvas:n,gl:s,u:v}=se;let Ee=0;M.append(n);const q=x.querySelector("#studio-canvas .ch-cp"),Ve=x.querySelector('[data-studio-tab="canvas"]'),Je=x.querySelector('[data-studio-tab="ec"]');let re=0,ne=0,K=0,V=0;const le=new Float32Array(12),Se=navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4,Re=Se?78:47;let c,Me=1,J=0,P=0,Q=0,w=N,_=!1,Z=0,$=0,U=.18,ve=0,ce=0,C=0,D=0,he=1,qe=0,Be=0,G=!1,ee=!1,B=0,te=document.documentElement.dataset.theme==="light"?1:0,O=+(x.dataset.festPalette==="garnet"),X=O,F=Number(M.hasAttribute("data-daily")),g=F,pe=0;function ge(){B&&clearTimeout(B),P&&cancelAnimationFrame(P),B=P=0}function L(t=!1){if(P||w||_||!c||e.matches||l.frame)return;const i=t||G||Math.abs(C-D)>.01;if(B){if(!i)return;clearTimeout(B),B=0}if(!i&&r&&!ee&&g===1&&F===1||!i&&ee&&Math.abs(he-.53)<.005&&X===O&&g===F)return;const o=Re-(performance.now()-Q)-8;i||o<=0?P=requestAnimationFrame(Qe):B=setTimeout(()=>{B=0,L(!0)},o)}const W=new Set;let Le=!1;function k(t){if(!Z||!$||!c||_)return;const i=Math.min(.1,Math.max(0,t-Q)*.001);Q=t;const o=e.matches;if(U=o?.18:U+(ee?0:i*(.225+.46*g)),G){const d=l.outline.getBoundingClientRect();ve=qe-d.left,ce=Be-d.top,D=+(ce<=c.bottom||re>0&&Math.abs(ce-ne)<=V&&Math.abs(ve-c.right*.5)<=K),G=!1}C+=(D-C)*(1-Math.exp(-i*15)),Math.abs(C-D)<.001&&(C=D),he+=((ee?.53:1)-he)*(o?1:1-Math.exp(-i*8)),s.uniform4f(v.panel,c.left-.5,c.right+.5,c.join-.5,c.bottom+.5),s.uniform4f(v.cap,c.top-.5,c.join-c.gap+.5,c.cap+.5,c.corner+.5),s.uniform3fv(v.tabs,le),s.uniform2f(v.action,J,Me),s.uniform3f(v.pointer,ve,ce,o?0:C);const f=o?1:i*3;X+=Math.max(-f,Math.min(f,O-X)),g+=Math.max(-f,Math.min(f,F-g)),pe=o||!pe?J:J+(pe-J)*Math.exp(-i*11),s.uniform2f(v.daily,g*g*(3-2*g),pe),s.uniform4f(v.room,U,te,he,X),g&&r&&Ee!==a.frame&&(Ee=a.frame,s.uniform4fv(v.skyBounds,a.map),s.uniform3fv(v.sweep,a.sweep),s.texSubImage2D(s.TEXTURE_2D,0,0,0,r.width,r.height,s.RGBA,s.UNSIGNED_BYTE,r.data)),s.drawArrays(s.TRIANGLES,0,3);for(const d of W)d.paint()}function Qe(t){P=0,!(w||_||!c||l.frame)&&((G||Math.abs(C-D)>.01||t-Q>=Re-1)&&k(t),L())}function Pe(){const t=n.getBoundingClientRect();if(!t.width||!t.height)return;const o=Math.min(2,devicePixelRatio||1,Math.sqrt((Se?95e4:185e4)/(t.width*t.height))),f=Math.round(t.width*o),d=Math.round(t.height*o);let h=!1;if(q){const b=q.getBoundingClientRect(),A=q.offsetTop+q.parentElement.offsetTop-M.offsetTop+b.height*.5;if(h=ne!==A||K!==b.width*.5||V!==b.height*.5,h){ne=A,K=b.width*.5,V=b.height*.5;const y=parseFloat(getComputedStyle(q).borderTopLeftRadius);s.uniform4f(v.editorBox,ne,K,V,Math.min(y*1.24,V,K))}}if(t.width===Z&&t.height===$&&f===n.width&&d===n.height){h&&re&&(!w||e.matches)&&k(performance.now());return}Z=t.width,$=t.height,f!==n.width&&(n.width=f),d!==n.height&&(n.height=d),s.viewport(0,0,n.width,n.height),s.uniform3f(v.viewport,Z,$,-n.offsetLeft),s.uniform2f(v.textureScale,n.width/Z,n.height/$),(!w||e.matches)&&k(performance.now())}function _e(t,i,o,f){return _||t.plain||i.length!==4?(ye(),!1):(c=t,Me=o,J=(c.tabLeft+c.tabRight)/2,s.uniform3f(v.shortcut,f?.x??0,f?.width??0,f?.depth??0),i.forEach(({x:d,end:h,value:b,tab:A},y)=>{if(A===Je&&(Le=b>0),A===Ve&&q){const T=Math.min(1,Math.max(0,(b-.55)/.45));re=T*T*(3-2*T),s.uniform1f(v.editorAmount,re)}le[y*3]=(d+h)/2,le[y*3+1]=(h-d+1)/2,le[y*3+2]=b}),x.hasAttribute("data-optical")||(x.setAttribute("data-optical",""),l.outline.pauseAnimations()),ge(),(!w||e.matches)&&k(performance.now()),l.frame||L(),!0)}function ye(){c=null,ge();for(const t of W)t.hide();x.removeAttribute("data-optical"),!w&&!e.matches&&l.outline.unpauseAnimations()}const Ce={paint:_e,suspend:ye,lightFrame(t){!w&&!P&&!l.frame&&g===1&&F===1&&Q<t&&k(t)},setEditing(t){ee=t,L(!0)},refreshSky(){(!w||e.matches)&&k(performance.now())},pointer(t,i){qe=t,Be=i,G=!0,L(!0)},clear(){G=!1,D=0,L()},pause(t){const i=w;w=t,w?(ge(),e.matches&&k(performance.now())):(i&&k(performance.now()),L())}},xe=new ResizeObserver(Pe);xe.observe(n),q&&xe.observe(q);const fe=new MutationObserver(()=>{if(te=document.documentElement.dataset.theme==="light"?1:0,O=+(x.dataset.festPalette==="garnet"),F=Number(M.hasAttribute("data-daily")),!w||e.matches)k(performance.now());else for(const t of W)t.paint();(X!==O||g!==F)&&L(!0)});fe.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),fe.observe(x,{attributes:!0,attributeFilter:["data-fest-palette"]}),fe.observe(M,{attributes:!0,attributeFilter:["data-daily"]});function De(t,i,o){if(!t||!i.length||i.length>6||_)return;const f=o?.querySelector(".ty-header-contacts"),d=new Float32Array(12);let h,b,A,y,T,ae=-1,oe=-1,Ie,Ne,Ue,be=!0,me=o?.classList.contains("is-scrolled");function ue(){oe<0||(oe=-1,ae=-1,t.removeAttribute("data-optical"))}function Ge(){if(!c)return ue();if(_||document.hidden||!o&&!Le)return;const m=!me&&r&&a.map[3]&&a.frame?g*g*(3-2*g):0,E=w?O:X;if(be)be=!1,Ze(),ae=-1;else if(oe===m&&Ie===te&&Ne===E&&(m?ae===a.frame:me||Math.abs(U-Ue)<.02))return;if(!h||!y||!T)return ue();const{u:S,gl:p}=h;if(p.uniform4f(S.room,U,te,1,E),p.uniform2f(S.daily,m,0),m&&ae!==a.frame){const[ie,u,j]=a.sweep,H=o?b:b+a.map[0],R=o?A:A+a.map[1];p.uniform4f(S.skyBounds,H,R,a.map[2],a.map[3]),p.uniform3f(S.sweep,ie,u,j+(H-a.map[0])*ie+(R-a.map[1])*u);const z=a.map[3]*r.height,I=Math.max(0,Math.floor((R-76)*z)-1),Ye=Math.min(r.height,Math.ceil((R+T+76)*z)+1);Ye>I&&p.texSubImage2D(p.TEXTURE_2D,0,0,I,r.width,Ye-I,p.RGBA,p.UNSIGNED_BYTE,r.data,I*r.width*4),ae=a.frame}p.drawArrays(p.TRIANGLES,0,3),oe<0&&t.setAttribute("data-optical",""),oe=m,Ie=te,Ne=E,Ue=U}function Ze(){const m=t.getBoundingClientRect(),E=i.map(z=>z.getBoundingClientRect()).filter(z=>z.width&&z.height),S=f?.querySelector(".ty-atmosphere")?.getBoundingClientRect();let p=m.left;if(S?.width&&S.height&&(E.unshift(S),p=S.left),y=m.width+(m.left-p),T=E[0]?.height||0,!y||!T)return;const ie=(o||l.outline).getBoundingClientRect();if(b=o?p:p-ie.left,A=E[0].top-ie.top,d.fill(0),E.forEach((z,I)=>{d[2*I]=z.left-p+z.width*.5,d[2*I+1]=z.width*.5}),!h){if(h=Ae(r,!0),!h)return ze();h.canvas.setAttribute("aria-hidden","true"),h.canvas.addEventListener("webglcontextlost",ze,{once:!0}),t.append(h.canvas)}const{canvas:u,gl:j,u:H}=h,R=Math.min(2,devicePixelRatio||1);o?(u.style.left=p-m.left+"px",u.style.width=y+"px"):(u.style.top=E[0].top-m.top+"px",u.style.height=T+"px"),u.width!==Math.round(y*R)&&(u.width=Math.round(y*R)),u.height!==Math.round(T*R)&&(u.height=Math.round(T*R)),j.viewport(0,0,u.width,u.height),j.uniform3f(H.viewport,y,T,o?0:1),j.uniform2f(H.textureScale,u.width/y,u.height/T),j.uniform2fv(H.capsules,d)}function Oe(){be=!0,Ge()}const Te=new ResizeObserver(Oe);for(const m of[o||t.closest(".hstudio__panel"),t,...i])Te.observe(m);f&&Te.observe(f);const Xe=o&&new MutationObserver(()=>{const m=o.classList.contains("is-scrolled");me!==m&&(me=m,Oe())});Xe?.observe(o,{attributes:!0,attributeFilter:["class"]});function ze(){ue(),Te.disconnect(),Xe?.disconnect(),h?.canvas.remove(),W.delete(We)}const We={paint:Ge,hide:ue,dispose:ze};W.add(We)}const we=x.querySelector("[data-mk-chips]");we&&De(we,[...we.querySelectorAll("[data-mk-chip]")]);const Y=document.querySelector("ty-header");function Fe(){const t=Y.querySelector(".ty-header-billing"),i=[...t.querySelectorAll(".hbtn--wallet,.ty-membership")];i.length===2&&De(t,i,Y)}let de;return Y?.querySelector(".ty-header-billing")?Fe():Y&&(de=new MutationObserver(()=>{Y.querySelector(".ty-header-billing > .ty-membership")&&(de.disconnect(),Fe())}),de.observe(Y,{childList:!0,subtree:!0})),n.addEventListener("webglcontextlost",()=>{_=!0,de?.disconnect();for(const t of W)t.dispose();ye(),xe.disconnect(),fe.disconnect(),l.material=null,l.target=null,l.update()},{once:!0}),N||Pe(),l.material=Ce,_e(l.rendered,l.tabs,1),Ce}})();
