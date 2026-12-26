/*!
MIT + Commons Clause License Condition v1.0

Copyright (c) 2026 David Haz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, and distribute the Software **as part of an application, website, or product**, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

## Commons Clause Restriction

You may use this Software, including for any commercial purpose, **so long as you do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a ported version.**

The same restriction covers the React Bits tools (Background Studio, Texture Lab, Shape Magic, Center Stage, Sound Lab and any tools added later) and the sounds in the sound library. **You may not sell, sublicense, or redistribute the tools or the sounds themselves, or offer the tools or a substantially similar copy of them as a hosted service-whether alone, in a bundle, or as a ported version.**

What you make with the tools is yours to use. You can use exported code, images, videos, and audio files in any personal or commercial application, website, or product, including paid ones. **You may not sell or redistribute the exports on their own, either individually or as the product itself, such as a sound, texture, background, or template pack.**

## No Warranty

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/const N={guide:{angle:.82,offset:[.42,.11],zoom:3.38,frequency:[1.65,1.27],time:2.52,amplitude:.37,chrome:.52},vip:{angle:-.15,offset:[0,.21],zoom:2.85,frequency:[1.62,1.95],time:4.53,amplitude:.32,chrome:.89},qr:{angle:.11,offset:[.09,.05],zoom:2.76,frequency:[1.25,1.85],time:1.48,amplitude:.39,chrome:.65}},B=`#version 300 es
void main(){
  vec2 corner=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(corner,0.,1.);
}`,C=`
uniform float seconds,bloom;
uniform vec2 keyLight;
float shafts(vec2 dir){
  vec2 angle=vec2(dot(dir,vec2(.57,.822)),dot(dir,vec2(-.925,.38)));
  vec2 shift=seconds*vec2(.51,.39);
  vec2 strength=.64+.15*sin(angle*vec2(36.22,22.4)+shift)
                    +.20*cos(angle*vec2(-21.11,-18.02)+shift);
  vec2 shape=mix(strength,smoothstep(vec2(.29),vec2(.96),strength),.36);
  float bands=dot(shape,vec2(.55,.45));
  float tilt=.75+.25*dot(dir,keyLight);
  return tilt*bands*bands;
}
float hash(vec2 p){
  p=fract(p*vec2(123.34,456.21));
  p+=dot(p,p+45.32);
  return fract(p.x*p.y);
}
float noiseAt(vec2 p){
  vec2 i=floor(p),f=fract(p);
  vec2 w=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),w.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),w.x),w.y);
}
float beamAt(vec2 dir,float radius,float depth){
  float fog=.65*noiseAt(dir*5.3+vec2(radius*2.6-seconds*.44,seconds*.13))
           +.35*noiseAt(dir*13.7+vec2(seconds*.17,radius*5.9-seconds*.78));
  return shafts(dir)*(.42+.98*fog)*exp(-depth*.73*(2.95-1.04*fog));
}
`,K=`#version 300 es
precision highp float;
uniform vec2 resolution;
uniform vec3 source,tint;
out vec4 fragColor;
${C}
void main(){
  // Distances in card widths. The light is hidden behind the portrait.
  vec2 uv=gl_FragCoord.xy/resolution-.5;
  vec2 p=uv*vec2(4.5,3.5);
  float radius=length(p);
  float reach=2.*length(uv);
  if(radius<.30 || reach>=1. || bloom<=0.){fragColor=vec4(0.);return;}
  vec2 dir=p/radius;
  float intro=1.-smoothstep(.25+bloom,.25+bloom+.24,reach);
  float fade=1.-smoothstep(.46,1.,reach);
  float depth=max(radius-.47,0.);
  float glow=.33*exp(-depth*4.2);
  float beam=beamAt(dir,radius,depth);
  // Keep all bearings lit, but give the heading and copy some quiet space.
  float vertical=smoothstep(.47,.88,abs(p.y))*(1.-smoothstep(.16,.72,abs(p.x)));
  float power=(glow+beam*1.18)*fade*intro*(1.-.88*vertical);
  power*=1.+.46*(1.-bloom);
  float alpha=(1.-exp(-power))*smoothstep(0.,.20,bloom);
  vec3 hue=mix(tint,source,smoothstep(.08,1.03,power));
  hue=mix(hue,vec3(1.),smoothstep(.34,1.6,power)*.53);
  float grain=(hash(gl_FragCoord.xy)-.5)/255.;
  fragColor=vec4(hue*alpha+grain,alpha);
}`,V=`#version 300 es
precision highp float;
${C}
uniform vec2 resolution,frequency,offset,uShift,drift;
uniform vec3 inks[5],specular;
uniform mat2 crop,projection;
uniform vec3 rimTint;
uniform float time,amplitude,chrome,inkLift,inkFloor;
out vec4 fragColor;

float lamp(vec2 p, vec2 center, vec2 size, float soft) {
  vec2 grown = size + soft;
  vec2 q = (p - center) / grown;
  q *= q;
  float d = sqrt(sqrt(dot(q, q)));
  float edge = soft / min(grown.x, grown.y);
  float shape = (1.0 - smoothstep(1.0 - edge, 1.0 + edge, d)) * (1.0 - 0.45 * d * d);
  return shape * size.x * size.y / (grown.x * grown.y);
}

vec3 studio(vec3 r, float blur) {
  vec2 p = r.xy / max(r.z + 1.0, 0.05);
  p += uShift * smoothstep(0.3, 1.0, length(p));
  float radius = length(p);
  float soft = 0.008 + blur;
  vec2 dir = p / max(radius, 1e-3);
  float key = lamp(p, vec2(-0.25, 0.42), vec2(0.3, 0.12), soft);
  float side = lamp(p, vec2(0.48, 0.12), vec2(0.06, 0.3), soft);
  float ground = lamp(p, vec2(-0.1, -0.55), vec2(0.45, 0.06), soft);
  float rise = smoothstep(-1.0, 1.0, dir.y);
  float width = 0.015 + soft * 2.0;
  float rim = exp(-abs(radius - 1.0) / width) * 0.031 / width * (0.8 + smoothstep(-0.5, 0.8, p.y));
  float band = 1.0 - 0.95 * smoothstep(1.04 - soft, 1.12 + soft, radius);
  float wall = smoothstep(1.25, 1.55, radius) * (0.6 + 0.4 * rise);
  float streak = smoothstep(0.2, 0.8, 0.5 + 0.5 * sin(atan(dir.y, dir.x) * 3.0 + 0.6));
  vec3 color = vec3(0.004, 0.004, 0.005) + 0.02 * smoothstep(-0.4, 0.6, p.y);
  color += vec3(1.0, 0.97, 0.94) * key * 4.0 + vec3(0.9, 0.95, 1.0) * side * 3.0 + ground * 1.2;
  color += vec3(1.0, 0.98, 0.95) * rim;
  color *= band;
  return color + vec3(mix(0.45, 1.8, streak)) * wall;
}

vec3 shade(vec2 slope, vec3 v, float blur, vec3 f0) {
  float steep = length(slope);
  slope *= 3.0 * tanh(steep / 3.0) / max(steep, 1e-6);
  vec3 n = normalize(vec3(-slope, 1.0));
  vec3 r = reflect(v, n);
  float facing = clamp(dot(n, -v), 0.0, 1.0);
  return studio(r, blur) * (f0 + (1.0 - f0) * pow(1.0 - facing, 5.0));
}

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// The same phase defines the ink boundaries and the normal for reflection.
vec2 current(vec2 p,out float phase) {
  vec2 dx=vec2(1.,0.),dy=vec2(0.,1.);
  for(float i=1.;i<=2.;i++){
    float softness=amplitude*exp(.3-.3*i);
    float x=i*frequency.x*p.y+time;
    p.x+=amplitude*cos(x)/i;
    dx-=sin(x)*frequency.x*softness*dy;
    float y=i*frequency.y*p.x+time;
    p.y+=amplitude*cos(y)/i;
    dy-=sin(y)*frequency.y*softness*dx;
  }
  phase=time-p.x-p.y;
  float k=1.65;
  float th=tanh(k*sin(phase));
  float bevel=(1.-th*th)/tanh(k);
  return -normalize(dx+dy)*k*cos(phase)*bevel*.93;
}

// Grain stays fixed on the printed surface as the water moves through it.
float grainAt(vec2 p){
  vec3 q=fract(vec3(p.xyx)*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z)-.5;
}

void main(){
  vec2 st=gl_FragCoord.xy/resolution;
  vec2 uv=crop*((st-.5)*vec2(1.,1.35))+offset+drift;
  float phase;
  vec2 slope=current(uv,phase);
  float facing=smoothstep(.05,.6,length(slope));
  vec3 f0=mix(vec3(1.),specular,facing)*.92;
  vec3 v=normalize(vec3(uv*.08,-1.));
  vec3 metal=pow(aces(shade(slope,v,.08925,f0)),vec3(1./2.2));
  float h=.5+.5*sin(phase+.63);
  float grain=grainAt(gl_FragCoord.xy);
  float m=mix(h,sqrt(max(h,0.)),inkLift)+grain*.062;
  vec3 ink=mix(inks[0],inks[1],smoothstep(.19,.36,m));
  ink=mix(ink,inks[2],smoothstep(.48,.53,m));
  ink=mix(ink,inks[3],smoothstep(.63,.72,m));
  ink=mix(ink,inks[4],smoothstep(.86,.97,m));
  float shadeInk=pow(abs(sin(phase-.32)),.83);
  vec3 c=ink*mix(inkFloor,1.,shadeInk);
  float alpha=smoothstep(0.,.1,length(slope));
  c=mix(c,metal*alpha,alpha*chrome*.35)+pow(metal*alpha,vec3(1.9))*(chrome*.68);
  c+=grain*.109*(.3+.7*h);
  c*=.34+.66*smoothstep(-.08,.49,st.y);
  // Sample where the ray crosses the rim. Keep its direction in screen
  // space as the card tilts, then scatter it along the water.
  vec2 p=(st-.5)*vec2(1.,4./3.);
  vec2 inset=vec2(.5,2./3.)-abs(p);
  vec2 corner=max(.09-inset,0.);
  float border=max(0.,max(.09,min(inset.x,inset.y))-length(corner));
  vec2 normal=transpose(crop)*slope*.32;
  vec2 reflected=normal+uShift*1.6;
  float facingLight=dot(reflected,keyLight)/sqrt(.8+dot(reflected,reflected));
  float highlight=facing*(.22+.18*facingLight)*smoothstep(.04,.4,length(p));
  vec3 light=specular*highlight;
  if(border<.32){
    vec2 contact=p/max(abs(p.x)*2.,abs(p.y)*1.5);
    vec2 ray=projection*contact+reflected*min(border,.16)*.19;
    float r=length(ray);
    float incoming=beamAt(ray/max(r,.001),r,max(0.,r-.47));
    float rim=exp(-border*104.);
    float wrap=exp(-border*7.)*(1.-smoothstep(.16,.32,border));
    float silk=1.+.36*facing+.32*facingLight;
    light+=incoming*(rim*3.3*mix(specular,vec3(1.),.84)
                  +wrap*silk*2.45*mix(rimTint,specular,.63));
  }
  c+=(1.-c)*(1.-exp(-light*bloom));
  fragColor=vec4(c,1.);
}`;function M(d,r,v,m,c,h){const a=document.createElement("canvas");a.width=m,a.height=c;const e=a.getContext("webgl2",{antialias:!1,alpha:h,depth:!1});if(!e)return;const n=e.createProgram();function o(){a.remove(),r.removeEventListener("abort",o),e.deleteProgram(n),e.getExtension("WEBGL_lose_context")?.loseContext()}for(const[f,s]of[[e.VERTEX_SHADER,B],[e.FRAGMENT_SHADER,v]]){const i=e.createShader(f);e.shaderSource(i,s),e.compileShader(i),e.attachShader(n,i),e.deleteShader(i)}if(e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))return console.warn("权益卡使用静态首帧",e.getProgramInfoLog(n)),o();e.useProgram(n);const t=f=>e.getUniformLocation(n,f);e.uniform2f(t("resolution"),m,c);const l=t("seconds"),p=t("bloom"),u=t("keyLight");return r.addEventListener("abort",o,{once:!0}),a.addEventListener("webglcontextlost",()=>a.remove(),{signal:r}),d.append(a),{gl:e,loc:t,paint(f,s,i,q){a.parentNode&&(e.uniform1f(l,f),e.uniform1f(p,s),e.uniform2f(u,i,q),e.drawArrays(e.TRIANGLES,0,3))}}}const $=`#version 300 es
precision highp float;
uniform vec2 resolution;
uniform vec3 source,tint;
uniform float day;
uniform vec4 lens;
out vec4 fragColor;
${C}
void main(){
  vec2 p=1.-gl_FragCoord.xy/resolution;
  if(dot(p,p)>=1.){fragColor=vec4(0.);return;}
  vec2 q=p-lens.xy;
  if(abs(q.x)<lens.z && abs(q.y)<lens.w){
    q.x-=clamp(q.x,lens.w-lens.z,lens.z-lens.w);
    float d=length(q)/lens.w;
    p-=q*.82*smoothstep(.28,.96,d)*(1.-smoothstep(.93,1.,d));
  }
  float r=length(p);
  vec2 dir=-p/max(r,.001);
  float fade=1.-smoothstep(.35,.94,r);
  vec2 angle=mat2(.85,.527,-.527,.85)*dir;
  float beam=beamAt(angle,r*2.,max(0.,r-.28));
  float strands=shafts(vec2(dir.y*dir.y-dir.x*dir.x,-2.*dir.x*dir.y));
  float glow=.28*exp(-4.*r)+1.14*exp(-18.*r);
  // Reserve the low-contrast part of the field for the offer and its value.
  vec2 label=(p-lens.xy+vec2(-.04,.16))*vec2(4.2,5.);
  float quiet=mix(.23,1.,smoothstep(.35,1.18,length(label)));
  float power=(glow+beam*(.83+strands*1.16))*quiet;
  vec3 blue=mix(tint,source,smoothstep(.05,.78,power));
  vec3 color=mix(blue,vec3(.87,.97,1.),smoothstep(.42,1.65,power));
  float alpha=(1.-exp(-power))*fade*(1.-smoothstep(bloom,bloom+.22,r));
  color=mix(color,mix(source,vec3(1.),smoothstep(.26,.96,power)),day);
  fragColor=vec4(color*alpha,alpha);
}`;export function cornerLight(d,r,v,[m,c]){const h=M(d,v,$,352,352,!0);if(!h)return;const{gl:a,loc:e}=h;a.uniform3fv(e("source"),m),a.uniform3fv(e("tint"),c);const n=e("lens"),o=e("day"),t=matchMedia("(prefers-reduced-motion: reduce)");function l(){const f=d.getBoundingClientRect(),s=r.getBoundingClientRect(),i=f.width;i&&a.uniform4f(n,(f.right-s.left-s.width/2)/i,(s.top-f.top+s.height/2)/i,s.width/(2*i),s.height/(2*i)),a.uniform1f(o,document.documentElement.dataset.theme==="light"?1:0),t.matches&&h.paint(0,1,-.75,-.66)}const p=new ResizeObserver(l);p.observe(d),p.observe(d.parentElement),p.observe(r);const u=new MutationObserver(l);return u.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),v.addEventListener("abort",()=>{p.disconnect(),u.disconnect()},{once:!0}),l(),h.paint}export function waterCard(d,r,v,[m,c,h],a){const e=N[r],n=M(d,v,V,516,688,!1);if(!n)return;const{gl:o,loc:t}=n,l=a&&M(a,v,K,504,392,!0);l&&(l.gl.uniform3fv(l.loc("source"),m),l.gl.uniform3fv(l.loc("tint"),r==="vip"?h:c));const p=(A,b,g)=>A.map((x,w)=>x+(b[w]-x)*g),u=r==="guide"?[[.017,.033,.134],[.032,.143,.61],[.044,.328,.976],[.15,.49,1],[.31,.84,.996]]:r==="vip"?[[.3,.19,.046],p(h,c,.78),p(c,m,.15),p(c,m,.68),m]:[[.19,.14,.044],[.79,.66,.406],p(h,c,.7),c,m];o.uniform3fv(t("inks[0]"),u.flat()),o.uniform1f(t("inkLift"),r==="vip"?.86:0),o.uniform1f(t("inkFloor"),r==="guide"?.68:.78),o.uniform3fv(t("specular"),r==="guide"?[.48,.72,1]:r==="vip"?[1,.7,.35]:[1,.89,.61]),o.uniform3fv(t("rimTint"),r==="guide"?m:c);const f=Math.cos(e.angle)*e.zoom,s=Math.sin(e.angle)*e.zoom;o.uniformMatrix2fv(t("crop"),!1,[f,-s,s,f]),o.uniform2fv(t("frequency"),e.frequency),o.uniform2fv(t("offset"),e.offset),o.uniform1f(t("amplitude"),e.amplitude),o.uniform1f(t("chrome"),e.chrome);const i=t("time"),q=t("drift"),j=t("uShift"),G=t("projection"),y=new Float32Array(4);return function(b,g,x,w=0,E=0,S=0,_=0){l?.paint(w,E,S,_),o.uniform1f(i,e.time+.115*Math.sin(b*.58)),o.uniform2f(q,.1*Math.sin(b*.76)+.04*g,.075*Math.sin(b*.45)-.035*x),o.uniform2f(j,.06+.23*g,.1-.19*x);const k=Math.PI/180,F=15*x*k,T=10*g*k,P=2*g*k,R=Math.cos(T),I=Math.cos(F),D=Math.sin(T)*Math.sin(F),z=Math.cos(P),L=Math.sin(P);y[0]=R*z,y[1]=D*z-I*L,y[2]=R*L,y[3]=D*L+I*z,o.uniformMatrix2fv(G,!1,y),n.paint(w,E,S,_)}}
