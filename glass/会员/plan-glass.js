const H=7;function W(c,{inlineSize:n,blockSize:d},f){const e=f.blockSize/2,o=e+7,i=n-f.inlineSize-7,p=e+o,s=Math.min(c.hasAttribute("data-pack")?28:40,i-e);if(s<=0||!e)return;const l=.6876,m=[`M ${s} 0 H ${i-e}`,`c ${l*e} 0 ${e} ${(1-l)*e} ${e} ${e}`,`c 0 ${l*o} ${(1-l)*o} ${o} ${o} ${o}`,`H ${n-e} c ${l*e} 0 ${e} ${(1-l)*e} ${e} ${e}`,`V ${d-s} c 0 ${l*s} ${(l-1)*s} ${s} ${-s} ${s}`,`H ${e} c ${-l*e} 0 ${-e} ${(l-1)*e} ${-e} ${-e}`,`V ${s} c 0 ${-l*s} ${(1-l)*s} ${-s} ${s} ${-s} Z`].join(" ");return c.querySelector(".plan-face").style.clipPath=`path("${m}")`,c.querySelectorAll(".plan-edge path").forEach(y=>y.setAttribute("d",m)),{big:s,inset:n-i,y:p,r:e}}const C=`#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1. - p.y);
  gl_Position = vec4(2. * p - 1., 0., 1.);
}`,F=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform vec2 size;
uniform vec3 pointer;
uniform vec3 notch;
uniform float time, day, radius;

float bell(float x) { return exp2(-x*x); }
void coat(vec3 tint, float amount) {
  color = mix(color, vec4(tint, 1.), clamp(amount, 0., 1.));
}

// Outward normal and signed depth in the corner's local coordinates.
vec3 cornerWall(vec2 edge, float r) {
  vec2 q = edge + r;
  if (q.x > 0. && q.y > 0.) {
    float rho = pow(dot(q*q, sqrt(q)), .4);
    vec2 slope = (q/rho)*sqrt(q/rho);
    return vec3(normalize(slope), (r - rho) / length(slope));
  }
  return vec3(q.x > q.y ? vec2(1.,0.) : vec2(0.,1.), -max(edge.x,edge.y));
}

void main() {
  color = vec4(0.);
  vec2 halfSize = size * .5 - 10.;
  vec2 p = (uv - .5) * size;
  vec2 edge = abs(p) - halfSize;
  vec2 pos = p + halfSize;
  if (max(edge.x,edge.y) < -29. && pos.y > notch.y+29.) return;

  vec3 wall;
  float r = notch.z;
  bool shoulder = notch.x > 0. && pos.x >= radius && p.y < 0.;
  if (shoulder) {
    vec2 local = vec2(pos.x - 2.*halfSize.x + notch.x, pos.y - notch.y);
    if (local.x >= notch.y-r) {
      wall = cornerWall(vec2(local.x-notch.x,-local.y),r);
    } else if (pos.y <= r) {
      wall = cornerWall(vec2(local.x,-pos.y),r);
    } else {
      wall = cornerWall(vec2(-local.x,local.y),notch.y-r);
      wall.z = min(-wall.z, pos.y);
    }
    wall.y *= -1.;
  } else {
    wall = cornerWall(edge, p.x*p.y < 0. ? r : radius);
    wall.xy *= sign(p);
  }
  float depth = wall.z;
  vec2 normal = wall.xy;
  float aa = max(.15, .52 * fwidth(depth));
  if (depth < -9. || depth > 28.) return;
  // Project onto the rim so the reflection follows both bends of the inset.
  vec2 rimPoint = p + normal*depth;
  float quarter = halfSize.x + halfSize.y;
  float s = rimPoint.x + (halfSize.y - abs(rimPoint.y)) * (p.x < 0. && !shoulder ? -1. : 1.);
  if (p.y > 0.) s = 2.*quarter - s;
  if (s < 0.) s += 4.*quarter;
  float a = 1.57079633 * s / quarter;
  float bend = 2. * abs(normal.x*normal.y) * (1.-smoothstep(7.4,16.,depth));
  float facing = dot(normal,vec2(-.54,-.84167));
  float corner = pow(abs(dot(normal,vec2(.715,.699))),12.);
  vec2 delta = pointer.xy - p;
  float touch = pointer.z * exp2(-dot(delta,delta)/6200.);

  // Two broad pools of warm light, with narrower reflections crossing them.
  // Offsetting the refracted sample along the wall separates the filaments.
  float phase = a - .33*time - .21 + .053*sin(.81*time) + .13*sin(a + .31*time);
  float key = bell(3.6*sin(phase));
  float fill = bell(2.9*sin(a + .23*time + .98));
  float energy = .15 + .78*key + .38*fill + .55*touch;
  float depthIn = max(0.,depth);
  float bevel = 1. - smoothstep(0.,7.4,depthIn);
  float refraction = 1. - sqrt(max(0.,1.-bevel*bevel));
  float ray = a + (refraction*45. + bevel*13.) * (.0025 + .003*bend);
  float ribbon = sin(6.*ray - 2.1*time + .57*sin(9.*ray + time));
  float shimmer = .5 + .5*cos(11.*ray + 1.4*time + 1.6*ribbon);
  float flare = energy * (.34 + .66*shimmer) * (1. + 1.5*bend);
  vec3 gold = mix(vec3(1.,.67,.23),vec3(.94,.60,.13),day);
  vec3 pearl = vec3(1.,.966,.82);
  float inside = smoothstep(-aa,aa,depth);
  float mist = mix(bell(depth/5.2),bell(depth/13.),inside) * smoothstep(-9.,-2.5,depth);
  coat(gold, (.035*energy + (.14 + .05*day)*flare) * mist * (1.-smoothstep(18.,28.,depth)));
  if (depth < -aa || depth > 7.4) return;

  // Cool daylight in the upper bevel, a dark return directly beneath it,
  // then the amber and white-gold light focused inside the glass.
  float window = smoothstep(.36,.99,facing) + .52*smoothstep(.46,1.,-facing);
  float gloss = .5+.5*sin(.022*p.x + .86*time + .018*p.y);
  float shine = window*(.18+.46*gloss) + .48*corner;
  float rim = 1.-smoothstep(.2,1.1,depthIn);
  float band = bell((depthIn-1.15)/.58);
  float glint = bell((depthIn-2.26)/.91);
  float reflection = bell((depthIn-2.65)/2.12);
  coat(mix(vec3(.20,.135,.06),vec3(.58,.36,.12),day),inside*(.29*band+.19*day*rim));
  coat(vec3(1.),inside*bevel*(.035+shine*.18)*reflection);
  coat(mix(vec3(.98,.82,.55),vec3(.79,.53,.21),day),inside*rim*(.37+.28*energy));
  coat(vec3(1.),inside*(rim*shine+.07*glint));
  float strand = 1.7 + (.84 + .56*bend)*ribbon;
  float thread = bell((depthIn-strand)/(.57+.46*bend));
  float echo = bell((depthIn-(3.1-1.34*ribbon))/.72);
  coat(gold,inside*bevel*energy*(.65*thread+.33*echo+(.26+.18*day)*reflection));
  coat(pearl,inside*flare*(.84*thread+.17*glint+.4*rim));
  coat(vec3(1.),inside*rim*(.3*key+.66*flare+.22*touch));
}`;function T(c){const n=c.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!n)return;const d=n.createProgram();for(const[e,o]of[[n.VERTEX_SHADER,C],[n.FRAGMENT_SHADER,F]]){const i=n.createShader(e);n.shaderSource(i,o),n.compileShader(i),n.attachShader(d,i),n.deleteShader(i)}if(n.linkProgram(d),!n.getProgramParameter(d,n.LINK_STATUS)){n.deleteProgram(d);return}n.useProgram(d);const f={};for(const e of["size","radius","notch","day","time","pointer"])f[e]=n.getUniformLocation(d,e);return{gl:n,u:f}}export function createPlanGlass(c,n){const d=new WeakMap,f=new WeakMap,e=document.createElement("canvas");e.className="plan-glass",e.setAttribute("aria-hidden","true");let o,i,p=!1,s=!1,l=0,m=0,y=0,v=0,g=0,w=24,z=0,q=0,b=0,x=0;const $=()=>!p||document.hidden||n.open;function h(){o?.toggleAttribute("data-lit",!$()),!i||$()?(cancelAnimationFrame(l),l=m=0):l||(l=requestAnimationFrame(A))}function A(t){if(l=0,!i||$()||!v||!g)return;const{gl:a,u:r}=i,u=m?Math.min((t-m)/1e3,.05):0;m=t,c.matches||(y+=u),b=c.matches?0:b+(x-b)*(1-Math.exp(-u*12)),a.uniform1f(r.time,y),a.uniform1f(r.day,s?1:0),a.uniform3f(r.pointer,z,q,b),a.drawArrays(a.TRIANGLES,0,3),o.hasAttribute("data-optical")||o.setAttribute("data-optical",""),c.matches||(l=requestAnimationFrame(A))}function P(){if(!i||!v||!g)return;const{gl:t,u:a}=i,r=Math.min(2,window.devicePixelRatio||1);e.width=Math.round(v*r),e.height=Math.round(g*r),t.viewport(0,0,e.width,e.height),t.uniform2f(a.size,v,g),E()}function E(){if(!i)return;const{gl:t,u:a}=i,r=d.get(o);t.uniform1f(a.radius,r?.big??w),t.uniform3f(a.notch,r?.inset??0,r?.y??0,r?.r??w),h()}const S=new ResizeObserver(t=>{for(const{target:r,borderBoxSize:u}of t)f.set(r,u?.[0]??{inlineSize:r.offsetWidth,blockSize:r.offsetHeight});const a=new Set(t.map(r=>r.target.closest(".cut-card")));for(const r of a){if(!r?.isConnected)continue;const u=f.get(r),M=f.get(r.querySelector(".plan-bonus"));u&&M&&d.set(r,W(r,u,M))}a.has(o)&&E()}),I=new ResizeObserver(([t])=>{v=t.contentRect.width,g=t.contentRect.height,P()}),k=new IntersectionObserver(([t])=>{t.target===o&&(p=t.isIntersecting,p&&i===void 0&&(i=T(e)||null),p&&i&&!e.isConnected&&(w=parseFloat(getComputedStyle(o).borderTopLeftRadius),o.prepend(e),I.observe(e)),h())});function L(t){if(t.pointerType==="touch"||c.matches)return;const a=o.getBoundingClientRect();z=t.clientX-a.left-a.width/2,q=t.clientY-a.top-a.height/2,i||(o.style.setProperty("--reflect-x",t.clientX-a.left+"px"),o.style.setProperty("--reflect-y",t.clientY-a.top+"px")),x=1}function R(){x=0}return c.addEventListener("change",h),document.addEventListener("visibilitychange",h),new MutationObserver(h).observe(n,{attributes:!0,attributeFilter:["open"]}),e.addEventListener("webglcontextlost",t=>{t.preventDefault(),i=null,o?.removeAttribute("data-optical"),h()}),e.addEventListener("webglcontextrestored",()=>{i=T(e),P()}),{setLight(t){s=t,h()},observePlans(t){S.disconnect();for(const a of t)S.observe(a,{box:"border-box"}),S.observe(a.querySelector(".plan-bonus"),{box:"border-box"})},attach(t){I.disconnect(),k.disconnect(),o?.removeEventListener("pointermove",L),o?.removeEventListener("pointerleave",R),o?.removeAttribute("data-optical"),e.remove(),p=!1,v=g=b=x=0,h(),o=t,o&&(o.addEventListener("pointermove",L,{passive:!0}),o.addEventListener("pointerleave",R),k.observe(o))}}}
