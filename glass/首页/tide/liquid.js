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
*/const B=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,O=`#version 300 es
precision highp float;
uniform sampler2D uState;
uniform vec2 uSize;
uniform vec4 uStroke;
uniform vec2 uImpulse;
uniform vec4 uCircle; // centre in grid cells, scale to equal CSS distances
out vec4 fragColor;

float segment(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
  return length(p - a - ab * t);
}

void main() {
  vec2 texel = 1.0 / uSize;
  vec2 uv = gl_FragCoord.xy * texel;
  vec2 state = texture(uState, uv).rg;
  vec2 around =
    texture(uState, uv - vec2(texel.x, 0.0)).rg +
    texture(uState, uv + vec2(texel.x, 0.0)).rg +
    texture(uState, uv - vec2(0.0, texel.y)).rg +
    texture(uState, uv + vec2(0.0, texel.y)).rg -
    4.0 * state;
  float next = state.r + (state.r - state.g) * 0.982 + 0.3 * around.r + 0.08 * (around.r - around.g);
  next *= 0.998;
  if (uImpulse.x != 0.0) {
    // Revolve a single mouse stroke around the headline. Only the contact
    // geometry changes. Pressure, wave propagation and normals stay shared.
    vec2 point = gl_FragCoord.xy;
    if (uCircle.z > 0.) point = vec2(length((point-uCircle.xy)*uCircle.zw),0.);
    float d = segment(point, uStroke.xy, uStroke.zw) / uImpulse.y;
    next += uImpulse.x * exp(-d * d);
  }
  fragColor = vec4(next, state.r, 0.0, 1.0);
}`,W=`#version 300 es
precision highp float;
uniform sampler2D uState;
uniform vec2 uSize;
out vec4 fragColor;

void main() {
  vec2 texel = 1.0 / uSize;
  vec2 uv = gl_FragCoord.xy * texel;
  float left = texture(uState, uv - vec2(texel.x, 0.0)).r;
  float right = texture(uState, uv + vec2(texel.x, 0.0)).r;
  float down = texture(uState, uv - vec2(0.0, texel.y)).r;
  float up = texture(uState, uv + vec2(0.0, texel.y)).r;
  fragColor = vec4((right - left) * 0.5, (up - down) * 0.5, 0.0, 1.0);
}`;function D(e,x){const g=e.createProgram();for(const[i,p]of[[e.VERTEX_SHADER,B],[e.FRAGMENT_SHADER,x]]){const t=e.createShader(i);e.shaderSource(t,p),e.compileShader(t),e.attachShader(g,t),e.deleteShader(t)}if(e.linkProgram(g),!e.getProgramParameter(g,e.LINK_STATUS)){const i=e.getAttachedShaders(g).map(p=>e.getShaderInfoLog(p)).join(" ");throw Error(i+" "+e.getProgramInfoLog(g))}const m={},u=e.getProgramParameter(g,e.ACTIVE_UNIFORMS);for(let i=0;i<u;i++){const{name:p}=e.getActiveUniform(g,i);m[p]=e.getUniformLocation(g,p)}return{program:g,u:m}}const G=120,C=4;export const maxRippleFrameMs=1e3*C/G;function Y(e){if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return null;const x=D(e,O),g=D(e,W);let m=0,u=0,i=[],p=0,t=0,A=0;const y=Array.from({length:6},()=>({line:new Float32Array(4),strength:0,radius:0,point:!1}));let a=0,d=0,b,k;const I=new Float32Array(4);let _=0,N=0,E=0;function F(r,l,c,f,o,v){I[0]=r*m/c,I[1]=(1-l/f)*u,I[2]=c/(4*m),I[3]=f/(4*u),N=o*.25,E=v,E>0&&(t=1)}function s(){const r=e.createTexture(),l=e.createFramebuffer();return e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RG16F,m,u,0,e.RG,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,l),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),{tex:r,fb:l}}function n(){b=void 0,_=N=E=0,t=A=p=a=d=0;for(const{fb:r}of i)e.bindFramebuffer(e.FRAMEBUFFER,r),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}function h(r,l){const c=Math.min(512,Math.max(16,Math.round(r/4))),f=Math.min(512,Math.max(16,Math.round(l/4)));if(!(m===c&&u===f)){for(const o of i)e.deleteTexture(o.tex),e.deleteFramebuffer(o.fb);m=c,u=f,i=[s(),s(),s()],n()}}function w(r,l,c){const f=r*m,o=(1-l)*u,v=c||b===void 0,M=v?0:f-b,U=v?0:o-k;let z=Math.hypot(M,U);if(v||z>.12){let R;if(d&&!v){const P=y[(a+d-1)%y.length],X=b-P.line[0],q=k-P.line[1];!P.point&&X*M+q*U>0&&Math.abs(X*U-q*M)<1e-4*z&&(R=P,z=Math.hypot(X+M,q+U))}R||(R=y[(a+d)%y.length],d===y.length?a=(a+1)%y.length:d++,R.line[0]=v?f:b,R.line[1]=v?o:k),R.line[2]=f,R.line[3]=o,R.point=v,R.strength=c?-1.52:v?-.8:-Math.min(.72,.17+z*.065),R.radius=c?5.5:3.4,t=1}b=f,k=o}function T(r){e.useProgram(r.program),e.uniform2f(r.u.uSize,m,u),e.uniform1i(r.u.uState,3)}function L(r){e.bindTexture(e.TEXTURE_2D,i[p].tex),e.bindFramebuffer(e.FRAMEBUFFER,i[r].fb),e.drawArrays(e.TRIANGLES,0,3)}function S(r){if(t<.002)return!1;A=Math.min(C,A+r*G);const l=Math.floor(A);if(A-=l,e.activeTexture(e.TEXTURE3),l>0){e.viewport(0,0,m,u),T(x);const c=E>0&&N>_&&!d,f=(N-_)/l;if(c){e.uniform4fv(x.u.uCircle,I);const o=3.4;e.uniform2f(x.u.uImpulse,-E*f/(f+Math.sqrt(Math.PI)*o),o)}for(let o=0;o<l;o++){if(d){const v=y[a];a=(a+1)%y.length,d--,e.uniform4fv(x.u.uStroke,v.line),e.uniform2f(x.u.uImpulse,v.strength,v.radius)}else if(c){const v=_+o*f;e.uniform4f(x.u.uStroke,v,0,v+f,0)}else e.uniform2f(x.u.uImpulse,0,1);L(1-p),p=1-p}c&&e.uniform4f(x.u.uCircle,0,0,0,0),_=N,T(g),L(2),e.bindFramebuffer(e.FRAMEBUFFER,null),t*=Math.pow(.982,l)}return e.bindTexture(e.TEXTURE_2D,i[2].tex),!0}return{reset:n,resize:h,move:w,spread:F,update:S,leave(){b=void 0},get size(){return[m,u]}}}const V=`precision highp float;
// The studio takes transported coordinates instead of a second screen.
// Normal evaluation, bevel sampling and tone mapping are upstream.
// Replace the studio reflectors with a single water-to-air interface.
uniform vec2 uResolution;
uniform float uUnit;
uniform float uTime;
uniform float uAmplitude;
uniform vec2 uFrequency;
uniform float uSharpness;
uniform float uDepth;
uniform float uPresence;
uniform vec3 uTint;
uniform vec2 uShift;
uniform float uRoughness;
uniform float uExposure;
uniform float uLight;
out vec4 fragColor;

// Both interactive surfaces sample the same pointer simulation.
#ifndef OPENING
uniform sampler2D uSlope;
uniform vec2 uSlopeSize;
uniform float uRipple;

vec2 slopeAt(vec2 uv) {
  vec2 st = uv * uSlopeSize - 0.5;
  vec2 i = floor(st);
  vec2 f = st - i;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0;
  vec2 w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0;
  vec2 w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 h0 = (i - 0.5 + w1 / g0) / uSlopeSize;
  vec2 h1 = (i + 1.5 + w3 / g1) / uSlopeSize;
  vec2 a = texture(uSlope, vec2(h0.x, h0.y)).rg;
  vec2 b = texture(uSlope, vec2(h1.x, h0.y)).rg;
  vec2 c = texture(uSlope, vec2(h0.x, h1.y)).rg;
  vec2 d = texture(uSlope, vec2(h1.x, h1.y)).rg;
  return g0.y * (g0.x * a + g1.x * b) + g1.y * (g0.x * c + g1.x * d);
}
#endif

// Viewed from water toward air. Ease the critical angle over the pixel
// footprint, so distant facets don't flicker as they turn.
vec4 shade(vec2 slope, vec3 v, float blur) {
  vec3 n = normalize(vec3(-0.41 * slope, sqrt(1.0 + 0.14 * dot(slope,slope))));
  float mu = clamp(dot(n, -v), 0.0, 1.0);
  const float eta = 1.333;
  float k = 1.0 - eta * eta * (1.0 - mu * mu);
  float soft = 0.2 + blur * 0.55;
  float ct = sqrt(0.5 * (k + sqrt(k*k + soft*soft)));
  float rs = (eta*mu-ct) / (eta*mu+ct);
  float rp = (mu-eta*ct) / (mu+eta*ct);
  float transmission = (1.0 - 0.5*(rs*rs + rp*rp)) * smoothstep(-soft,soft,k);

  // A broad sky seen through the surface, dark water reflected back
  // toward the viewer at grazing angles. Both follow one normal.
  vec3 ray = eta*v + (eta*mu - ct)*n;
  vec2 q = ray.xy - vec2(-0.37, -0.29) - 0.24*uShift;
  float skyWindow = exp(-dot(q,q)/0.171);
  float skylight = max(0.0,-ray.z);
  vec3 reflected = reflect(v,n);
  vec3 deep = (uTint + vec3(.006,.021,.025)) * 0.156 * (0.36 + 0.84*smoothstep(-.56,1.,reflected.z));
  vec3 sky = (uTint + vec3(.002,.084,.017)) * (0.09*(.2+skylight) + 0.376*skyWindow);
  float keyLight = exp(-dot(q,q)/0.013);
  sky += vec3(.24,1.,1.18) * 0.84 * keyLight;
  // A strip of light in the same window. Sample its reflection with the
  // existing fold antialiasing so a moving crest never turns into a dot.
  float glint = 0.;
#ifndef OPENING
  if (uLight == 0.) {
    float offset = dot(q,vec2(.88,.475)) + .012;
    float width = .014 + .05*blur;
    float band = width*width / (width*width + offset*offset);
    glint = band*(.30 + .70*band) * mix(skyWindow,keyLight,.68) * transmission;
  }
#endif
  return vec4(mix(deep, sky, transmission),glint);
}

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

vec4 liquidChrome(vec2 uv, vec2 tilt) {
  vec2 frag = gl_FragCoord.xy;
  vec2 p = uv;
  vec2 rowX = vec2(1.0, 0.0);
  vec2 rowY = vec2(0.0, 1.0);
  float amplitude = uAmplitude * uPresence;
  for (float i = 1.0; i <= 3.0; i++) {
    float a = amplitude / i;
    float soften = exp(0.3 - 0.3 * i);
    float argX = i * uFrequency.x * p.y + uTime;
    p.x += a * cos(argX);
    rowX -= a * sin(argX) * i * uFrequency.x * soften * rowY;
    float argY = i * uFrequency.y * p.x + uTime;
    p.y += a * cos(argY);
    rowY -= a * sin(argY) * i * uFrequency.y * soften * rowX;
  }
  float phase = uTime - p.x - p.y;
  vec2 field = -(rowX + rowY);
  float density = max(length(field), 1e-3);
  vec2 across = field / density;
  float k = uSharpness;
  float sn = sin(phase);
  float cs = cos(phase);
  float th = tanh(k * sn);
  float bevel = (1.0 - th * th) / tanh(k);
  float fade = smoothstep(3.0, 9.0, 3.14159 * uUnit / density);
  float weight = uDepth * uPresence * fade;
  // Keep the transverse tilt of these same folds between the crests.
  vec2 slope = weight * (k * cs * bevel * across + vec2(rowX.y, rowY.x));
  slope += tilt;
  vec2 sweep = -k * bevel * (sn + 2.0 * k * cs * cs * th) * weight * density * 2.0 / uUnit * across;
  vec2 stepX = dFdx(slope);
  vec2 stepY = dFdy(slope);
  vec2 crease = dot(stepX, stepX) > dot(stepY, stepY) ? stepX : stepY;
  if (dot(crease, crease) > dot(sweep, sweep)) sweep = crease;
  float bend = length(sweep);
  vec3 v = normalize(vec3(uv * 0.08, -1.0));
  float blur = uRoughness * 0.35;
  vec4 light;
  // Resolve the full four samples at sharp folds and their pixel footprint.
  if (bend < 0.065) {
    light = shade(slope, v, blur + bend * 0.5);
  } else {
    light = vec4(0.0);
    for (float t = -0.375; t < 0.4; t += 0.25) {
      light += shade(slope + sweep * t, v, blur + bend * 0.15);
    }
    light *= 0.25;
  }
  vec3 color = pow(aces(light.rgb * uExposure), vec3(1.0 / 2.2));
  float grain = fract(52.9829189 * fract(dot(frag, vec2(0.06711056, 0.00583715))));
  color += (grain - 0.5) / 255.0;
  return vec4(clamp(color, 0.0, 1.0), light.a);
}

// Coordinates in CSS pixels, origin at the top left. The projection is
// independent of the trimmed canvas used after the intro.
uniform vec2 viewSize;
uniform vec2 canvasSize;
uniform vec4 studioBox;  // content left, width, tab centre, height at rest
uniform float progress;
uniform sampler2D revealMap;
uniform vec3 uWater[6];
#ifdef SIGNIN
#define uFest uWater
const float fest=0.;
#elif defined(OPENING)
uniform vec3 uFest[6];
uniform float fest;
#endif
float sq(float x){return x*x;}
float halo(float x,float w){return exp(-sq(x/w));}

// Look up from below. A wide field of view gently bends the distant
// waterline. Limit the projection at grazing angles to avoid sharp repeats.
vec4 surface(vec2 p,vec2 tilt) {
  float elevation=max(0.,.685-p.y-.098*sq(p.x));
  vec2 plane=vec2(p.x,.52+.74*sq(p.y))*inversesqrt(sq(elevation)+.058);
  // Align the diagonal ridges in Liquid Chrome with the waterline.
  const float yaw=.88;
  const mat2 axes=mat2(cos(yaw),-sin(yaw),-sin(yaw),-cos(yaw));
  vec2 uv=axes*(plane*vec2(1.51,2.10))+vec2(.18,.16);
  return liquidChrome(uv,tilt);
}

// Convert a transmitted light level to the double wave's sRGB scale.
vec3 palette(float light) {
  float pos=clamp(1.-light,0.,1.)*5.;
  int i=min(int(pos),4);
  float f=pos-float(i);
  vec3 blue=mix(uWater[i],uWater[i+1],f);
#ifdef OPENING
  if(fest>0.)return mix(blue,mix(uFest[i],uFest[i+1],f),fest);
#endif
  return blue;
}

#if defined(OPENING) || defined(SIGNIN)
uniform sampler2D profileMap;
uniform sampler2D eddies;
uniform float rise;

// Advect the smaller ripples with the swell so highlights travel together.
vec4 fold(vec2 p){
  vec2 f=fract(p);
  return textureLod(eddies,(floor(p)+f*f*(3.-2.*f)+.5)/256.,0.)-.5;
}

// Surface tension sheds a few pinned droplets at the lips. They travel
// with the current and catch the same grazing light as the parent wave.
float spray(vec2 p,float d){
  vec2 grid=p*39.;
  vec4 seed=textureLod(eddies,(floor(grid)+.5)/256.,0.);
  vec2 rel=fract(grid)-.18-.64*seed.xy;
  rel.y*=1.23;
  float r=.044+.066*sq(seed.z);
  float radius=length(rel)/r;
  float shadow=smoothstep(.54,.90,seed.w-8.*abs(d));
  float shine=halo(length(rel+vec2(.2,.49)*r),.50*r);
  return shadow*(halo(radius-.76,.34)*.32+shine);
}

// Match the exported leading frame, then ease both speed and acceleration
// to zero at the lock-up. Only the silhouette settles, never the current.
float settle(float t){
  return t*t*t*(10.+t*(-15.+6.*t));
}

#ifdef OPENING
uniform vec3 shutter;
#endif
#ifdef SIGNIN
// Continue the front crest through the form. A broad reflection replaces
// the sharp profile as it recedes, without sampling or blurring the form.
vec3 reflection(vec2 q, float right, float drift) {
  float x=q.x-1.;
  float spread=smoothstep(-.14,.60,right);
  float lift=.94*x/(1.+2.*max(x,0.));
  float d=q.y+.086+lift;
  float roll=sin(8.*x-1.4*drift);
  d+=.012*roll+.009*sin(15.*x-2.1*drift);
  float rim=halo(d,.023+.11*spread);
  float body=halo(d+.072,.124+.097*spread);
  float deep=halo(d-.105,.17+.14*spread);
  float tail=1.-smoothstep(-.24,1.14,right);
  float fade=tail*(.94+.06*roll);
  vec3 night=mix(vec3(.003,.012,.034),vec3(.036,.054,.096),spread);
  vec3 sky=mix(vec3(.938,.965,1.),vec3(1.),spread);
  night+=fade*(1.-.59*spread)*(vec3(.026,.12,.30)*deep+vec3(.06,.24,.38)*body+vec3(.10,.25,.32)*rim);
  sky-=fade*(vec3(.23,.13,.018)*deep+vec3(.20,.055,.008)*body-vec3(.14,.079,.02)*rim);
  return mix(night,sky,uLight);
}
#endif
vec3 crestColor(vec2 px, float t, float splitTime, float flowTime) {
#ifdef SIGNIN
  // Fit the original ridges to the left panel, keeping their intersection
  // in the same place even when the form takes more of a narrow window.
  vec2 uv=px/viewSize;
  vec2 q=vec2(uv.x,(uv.y-.5)*max(1.16,viewSize.y/viewSize.x));
  float drift=(flowTime-4.6)*.36;
  float right=(px.x-viewSize.x)/max(1.,canvasSize.x-viewSize.x);
  float scatter=smoothstep(.74,1.,uv.x);
  vec3 wash=vec3(0.);
  if(scatter>0.)wash=reflection(q,right,drift);
  if(uv.x>=1.)return wash;
  vec2 tilt=vec2(0.);
  if(uRipple>0.){
    tilt=slopeAt(vec2(uv.x,1.-uv.y))*uRipple;
    tilt*=inversesqrt(1.+dot(tilt,tilt));
    q+=vec2(1.,-1.)*tilt*min(.013,10./viewSize.x);
  }
  float lift=1.,release=0.,rush=0.,press=0.,outer=1.;
  vec4 a=texture(profileMap,vec2(q.x,.25));
  vec2 b=texture(profileMap,vec2(q.x,.75)).rg;
  // The same displacement keeps neighbouring sheets in contact. Resolve
  // occlusion before lighting, so only one surface is shaded per pixel.
  vec2 pathUV=vec2(q.x,q.y-.36*q.x);
  vec4 tide=fold(pathUV*vec2(3.4,5.2)-vec2(1.82*drift,.5*drift));
  vec4 lip=fold((pathUV+.044*tide.xy)*vec2(11.,19.)-vec2(3.65*drift,.3*drift));
  float v=q.y+.033*tide.g+.008*lip.b;
  float near=a.x,far=a.y,level=0.;
  if(v>=a.y){near=a.y;far=a.z;level=1.;}
  if(v>=a.z){near=a.z;far=a.w;level=2.;}
  if(v>=a.w){near=a.w;far=b.x;level=3.;}
  if(v>=b.x){near=b.x;far=b.y;level=4.;}
  if(v>=b.y){near=b.y;far=near+.36;level=5.;}
  float under=level*.2;
  float along=.78*(q.x-.55)+.07*sin(2.4*level);
  drift*=.74+.09*level;
#else
  float unit=min(viewSize.x*.87,viewSize.y*.89);
  vec2 q=(px-.5*viewSize)/unit;
  float catchUp=clamp((t-.06)/.78,0.,1.);
  float lift=mix(smoothstep(.06,.84,t),settle(catchUp),.68*smoothstep(.22,.78,t));
  float release=smoothstep(.0,.48,splitTime);
  float rush=1.-lift;
  float drift=(flowTime-4.6)*.36-.24*rush+.34*release;
  float x=q.x;

  float press=sin(3.14159*lift);
  float sweep=.15*press;
  vec4 a=texture(profileMap,vec2(clamp(x+.5+sweep,.027,.976),.5))-.5;
  vec4 b=texture(profileMap,vec2(clamp(x+.5-sweep,.027,.976),.5))-.5;
  float middle=.5*(a.g+b.b);
  float side=q.y>middle?1.:-1.;
  float along=side*x;
  float under=step(0.,side);
  // The near lip leaves first. Carry the impulse along the edge before
  // the far shoulder follows, keeping the same projection and water scale.
  float lag=.027*under+.035*smoothstep(-.42,.44,along);
  float peel=clamp((splitTime-lag)/(.48-lag),0.,1.);
  float split=.50*mix(smoothstep(0.,1.,peel),settle(peel),.55);
  drift*=mix(1.,.83,under);
  vec2 bounds=side<0.?vec2(-a.g,-a.r):b.ba;
  // Before the mark forms, the two shoulders reach well past the display.
  // Pull the near surface inward faster than the back of the crest.
  float outer=1.-smoothstep(.405-.24*rush,.496+.64*rush,abs(along-sweep));
  float curl=.135*sin(5.3*along+1.9*lift-.78*under)+.052*sin(10.*along-2.1*t+under*1.9);
  float near=mix(.23-.21*lift+curl,bounds.x,lift);
  float far=mix(.83+.19*cos(4.1*along+side),bounds.y,lift);
  float advance=split*(1.+.28*sin(5.*along+.6));
  float v=side*q.y-advance;
#endif
  // The clear space between the two waves and the outer field share one
  // white point. Use the same transition as the water, even during loading.
  vec3 black=mix(vec3(.003,.012,.034),vec3(.044,.009,.017),fest);
  vec3 white=mix(vec3(.938,.965,1.),vec3(1.,.971,.953),fest);
  vec3 background=mix(black,white,uLight);
#ifdef SIGNIN
  background=mix(background,wash,scatter);
#endif
  float coverage=mix(mix(1.,outer,lift),1.,release);
  // Reject empty screen tiles before the dependent flow lookups, especially
  // during handoff when the same frame also shades the exposed waterline.
  if(coverage==0. || v<near-.43 || v>far+.43)return background;
#ifdef SIGNIN
  if(uv.y>=.87 || uv.y<=.035)return background;
  // Let adjacent ridges converge without a hard crease in the reflection.
  float gap=far-near;
  float h=.076+smoothstep(.076,.156,gap)*(gap-.076);
  vec2 st=vec2(along+6.7*under,v-near-.32*h);
#else
  float h=max(.025,far-near);
  vec2 st=vec2(along+6.7*under,v-.68*near-.32*far);
#endif
  vec4 swell=fold(st*vec2(3.8,6.4)+vec2(drift*1.74,-drift*.56));
  vec2 stream=st+vec2(.11,.082)*swell.xy;
  vec4 wake=fold(stream*vec2(7.7,14.)+vec2(drift*3.,.15));
  vec2 swirl=stream+vec2(.03,.04)*wake.xy;
  vec4 crest=fold(swirl*vec2(15.,36.)+vec2(drift*4.8,-.68*drift));
  // Short ripples ride the crests. Keep the silhouette under the control
  // of the larger waves and let only the reflected image break up.
  vec4 ripple=fold((swirl+.015*crest.zw)*vec2(42.,86.)+vec2(drift*6.1,-.58*drift));
  float turbulence=.25+1.2*rush+1.35*release;
  float displaced=v+turbulence*(.083*swell.g+.046*wake.b+.020*crest.a);
  float edge=displaced-near;
#ifdef SIGNIN
  float d=v-near;
#else
  float behind=far-displaced;
  float d=min(edge,behind);
#endif
  // Outside both the lip and the spray the only visible contribution is
  // the soft halo. Keep that exact light, without shading invisible facets.
  float path=along+.096*swell.g+.074*wake.g+.029*crest.b;
  float windowLight=halo(path-.13+.19*under,.30);
  float back=halo(path+.18,.28);
  float light=clamp(.16+.98*windowLight+.61*back,0.,1.);
  float arrival=smoothstep(.0,.25,t);
  float illum=smoothstep(-.1,.78,t-.28*along)*(.65+.35*light);
  float shoulder=halo(d,.07)*(1.-smoothstep(.02,.12,d));
  vec3 night=black+palette(.26)*(.15*shoulder+.05*halo(d,.21))*coverage*illum;
  // Absorption on a pale ground is complementary to the pigment.
  vec3 absorption=mix(vec3(.28,.14,.01),(1.-uFest[1])*.39,fest);
  vec3 sky=white-absorption*coverage*(.27*shoulder+.25*halo(d,.20))*illum;
  vec3 base=mix(night,sky,uLight);
#ifdef SIGNIN
  float center=(1.-scatter)*(1.-smoothstep(.65,.87,uv.y))*smoothstep(.035,.23,uv.y);
  float sheet=mix(.73,1.,smoothstep(.0,.48,under))*(1.-.74*smoothstep(.07,.3,d));
#else
  float center=smoothstep(0.,.045,abs(q.y-middle));
#endif
  if(d<=-.1)return mix(background,base,center);
  float band=clamp(edge/h,0.,1.);
  float surface=clamp(band*2.-1.,-.999,.999);
  float depth=smoothstep(.0,.05,d);
  float tension=.48+.35*abs(surface)+.17*(1.-depth);
  float slope=surface*(1.04+.36*abs(surface))+
      .61*swell.r+.38*wake.r+.215*crest.g+.145*ripple.b*tension;
#ifdef SIGNIN
  slope+=dot(tilt,vec2(.28,.47));
#endif
  // Split the light into a diffuse reflection and a narrow moving glint.
  // The latter is brightest where the ripples compress the reflected sky.
  float lobe=slope+.31*wake.a+.28*crest.r+.145*ripple.r*tension;
  float facet=slope+.54*sin(path*5.1-1.2*drift)+.13*wake.b+.058*crest.a;
  float rim=halo(facet+.96,.27)+.48*halo(facet-.91,.29);
  float focus=smoothstep(-.30,.29,crest.b+.70*ripple.g+.38*wake.g);
  float ray=facet+.115*ripple.a*tension;
  float caustic=halo(ray+1.03,.061)+.64*halo(ray-.84,.076);
  float refraction=.23+.42*windowLight+.45*back;
  float glisten=halo(lobe+.72,.128)*(.105+.22*windowLight+.21*wake.g);
  float transmitted=halo(lobe-.24,.14)*(.6+.6*swell.a+.38*crest.g);
  float skyward=halo(lobe-.37,.34)*halo(path-.23,.31);
  float body=(.12+.47*halo(facet+.29,.88)+.16*rim)*refraction+
      .19*glisten+.14*skyward+.14*transmitted;
  float inner=halo(lobe-.12-.13*crest.b-.068*ripple.r,.045)*(.065+.25*focus);
  float spec=(.15*rim+(.13+.65*focus)*caustic)*(.22+.78*windowLight)+glisten+.13*transmitted+inner;
  // A thin second reflection rolls just under the lip, then disappears
  // as the surface straightens. It never displaces the logo outline.
  float meniscus=halo(d-.017-.017*crest.b-.007*ripple.g,.0045);
  float fringe=halo(d,.004+.002*crest.g)*(.17+.28*windowLight+.31*focus)
      +meniscus*(.11+.42*focus)*(.38+windowLight);
  float intensity=clamp(body+.25*spec+.37*fringe,0.,1.);
  vec3 hue=palette(intensity);
  vec3 blue=hue*(body*1.38+spec*.46)+palette(.99)*(.24*rim+.18*(1.-depth)+.18*skyward);
  blue+=palette(.9)*halo(d,.038)*(.12+.14*swell.b+.12*wake.r+.16*crest.b+.12*ripple.r);
  vec3 highlight=mix(vec3(.86,.96,1.),mix(vec3(1.),uFest[0],.42),fest);
  blue+=highlight*(.78*spec+fringe*.80);
  vec3 day=mix(palette(.12),palette(.96),.16+intensity*.75)*(.62+.5*body);
  day=mix(day,vec3(1.),min(1.,.92*spec+.35*rim+fringe+.33*skyward));
  // The fastest currents shed the most spray.
  float glint=smoothstep(-.0013,.0013,d)*coverage;
#ifdef SIGNIN
  if(level>0.)glint=1.;
#endif
  vec2 trace=vec2(along+.23*drift,v+.13*drift);
  float mist=abs(d)<.05 ? spray(trace,d) : 0.;
  float shimmer=mist*coverage*arrival*(.33+.36*press+.29*release);

  vec3 water=mix(blue,day,uLight);
  vec3 result=mix(base,water,glint*arrival*(.16+.84*illum));
  vec3 sprayInk=palette(.62);
  vec3 sprayShadow=mix(-sprayInk.bgr,sprayInk-1.,fest);
  result+=shimmer*mix(palette(1.)+.16,sprayShadow*.66,uLight)*illum;
#ifdef SIGNIN
  // Resolve the overlap after depth tinting. Both sides of each seam
  // reach the same transmitted colour, even on a single-density display.
  float seam=min(level>0.?d:1.,level<5.?far-v:1.);
  vec3 lipColor=mix(palette(.55)*.44,white,.73*uLight)+palette(.94)*(.15+.25*tide.r);
  result=mix(lipColor,mix(background,result,sheet),smoothstep(0.,.006,seam));
#endif
  return mix(background,result,center);
}

vec3 surge(vec2 px) {
#ifdef OPENING
  // Sample both sides of this instant at native resolution. Moving spray
  // and narrow specular peaks otherwise strobe as they cross a pixel.
  vec3 at=vec3(rise,progress,uTime);
  vec3 a=at-shutter, b=at+shutter;
  a.xy=max(vec2(0.),a.xy);
  b.xy=min(vec2(1.),b.xy);
  return .5*(crestColor(px,a.x,a.y,a.z)+crestColor(px,b.x,b.y,b.z));
#else
  return crestColor(px,rise,progress,uTime);
#endif
}
#endif

void main(){
  vec2 screen=gl_FragCoord.xy/uResolution;
  vec2 px=vec2(screen.x,1.-screen.y)*canvasSize;
#ifdef SIGNIN
  fragColor=vec4(surge(px),1.);
#else
  vec2 uv=px/viewSize;
  vec2 p=vec2((px.x-.5*viewSize.x)/max(viewSize.y,.45*viewSize.x),1.5*uv.y);
  vec2 tilt=vec2(0.);
#ifdef OPENING
  if(progress<=0.){fragColor=vec4(surge(px),1.);return;}
  vec2 front=texture(revealMap,uv).rg*(255./224.);
  float arrival=mix(front.r,front.g,smoothstep(0.,1.,progress));
  float frontDistance=1.33*progress-.045-arrival;
  float opacity=1.-smoothstep(-.035,.17,frontDistance);
  if(opacity<=0.){fragColor=vec4(0.);return;}
#else
  float x=(px.x-studioBox.x)/studioBox.y;
  float y=px.y/studioBox.w;
  float title=halo(x-.5,.20)*halo(px.y-studioBox.z,82.);
  float support=(1.-smoothstep(.31,.88,y))*(.80+.20*smoothstep(0.,.26,y))*(1.-.54*title);
  if(support<.001){fragColor=vec4(0.);return;}
  float opacity=mix(.84,.91,uLight)*support;
  // Same bicubic surface normals for the automatic strokes and the mouse.
  if(uRipple>0.)tilt=slopeAt(vec2(screen.x,1.-uv.y))*uRipple;
#endif
  vec4 sampleWater=surface(p,tilt);
  vec3 water=sampleWater.rgb;
  float level=clamp((dot(water.gb,vec2(.78,.22))-.13)*1.32,0.,1.);
  vec3 pigment=palette(level*.87);
  vec3 lit=mix(water,pigment*(.26+.8*level),.68);
#ifdef OPENING
  vec3 day=mix(mix(pigment,palette(.60),.25),vec3(1.),.21+.66*level);
  vec3 floorLight=mix(vec3(.10,.23,.39),vec3(.32,.17,.12),fest);
  vec3 deep=floorLight+(1.-floorLight)*exp(-sq(p.y/.84));
  vec3 dark=mix(lit,pigment*(.21+.89*level),fest)*deep+mix(vec3(.007,.01,.019),vec3(.019,.008,.009),fest);
  vec3 pale=mix(day,mix(palette(.60),vec3(1.),.36),.50*smoothstep(.30,1.4,p.y));
  // Keep the surroundings at the same white point as the two crests.
  // Let the refracted light follow the moving edge instead of flashing
  // across the entire viewport before the mask can expose the page.
  vec3 ground=mix(mix(vec3(.003,.012,.034),vec3(.044,.009,.017),fest),
                  mix(vec3(.938,.965,1.),vec3(1.,.971,.953),fest),uLight);
  vec3 color=mix(ground,mix(dark,pale,uLight),smoothstep(-.50,-.055,frontDistance));
  if(progress<.48)color=mix(surge(px),color,smoothstep(.0,.48,progress));
#else
  // Keep the bright crests clear. Less white in the midtones brings out
  // the blue underneath without darkening the entire light interface.
  vec3 day=mix(pigment,vec3(1.),.28+.57*level*(.32+.68*level));
  // Keep the concentrated light clear of the top actions and prompt.
  float bandMask=smoothstep(.08,.22,y)*(1.-smoothstep(.36,.54,y));
  lit=min(vec3(1.),lit+uWater[0]*.14*level*level*(1.-title));
  lit=mix(lit,mix(uWater[0],vec3(1.),.77),sampleWater.a*bandMask*(1.-title));
  vec3 color=mix(lit,day,uLight);
#endif
  fragColor=vec4(color*opacity,opacity);
#endif
}`;export function sea(e,x,g,m,u){const i=!!m,p=!!u&&!i,t=e.getContext("webgl2",{alpha:!p,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!t)throw Error("WebGL 2 unavailable");const A=i?`#define OPENING
`:p?`#define SIGNIN
`:"",{program:y,u:a}=D(t,`#version 300 es
`+A+V),d=i?null:Y(t);t.useProgram(y);function b(s,n){t.activeTexture(t.TEXTURE0+s),t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(n,s)}if(i||(b(3,a.uSlope),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,null)),t.uniform1f(a.uAmplitude,.3),t.uniform2f(a.uFrequency,1.29,2.74),t.uniform1f(a.uSharpness,5/3),t.uniform1f(a.uDepth,1),t.uniform1f(a.uPresence,1),t.uniform1f(a.uRoughness,.3),t.uniform1f(a.uExposure,1),t.uniform3fv(a["uWater[0]"],x),t.uniform3fv(a.uTint,x.slice(6,9).map((s,n)=>(.76*s+.24*x[n])**2.2)),u){i&&t.uniform3fv(a["uFest[0]"],g),b(0,a.profileMap);const s=p?2:1;t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,u.length/(4*s),s,0,t.RGBA,t.FLOAT,u),b(1,a.eddies);const n=new Uint8Array(256*256*4);let h=473019;for(let w=0;w<n.length;w++)h^=h<<13,h^=h>>>17,h^=h<<5,n[w]=h>>>24;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.REPEAT),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,256,256,0,t.RGBA,t.UNSIGNED_BYTE,n),i&&b(2,a.revealMap)}let k=0,I=0,_=0,N=0;const E=[.5,.5,0],F=[.5,.5,0];return{resize(s,n,h,w){const T=u?n:w[3],L=p?w.span:s,S=Math.min(h,1.6,Math.sqrt(225e4/(s*T))),r=Math.max(1,Math.round(L*S)),l=Math.max(1,Math.round(T*S));if(e.width!==r&&(e.width=r),e.height!==l&&(e.height=l),t.useProgram(y),t.uniform2f(a.uResolution,r,l),t.uniform2f(a.viewSize,s,n),t.uniform2f(a.canvasSize,L,T),t.uniform1f(a.uUnit,r/1.78),i){const c=m(s/n);t.texImage2D(t.TEXTURE_2D,0,t.RG8,c.w,c.h,0,t.RG,t.UNSIGNED_BYTE,c.pixels)}else p||t.uniform4fv(a.studioBox,w),d?.resize(s,n),d&&t.uniform2fv(a.uSlopeSize,d.size)},dispose(){t.getExtension("WEBGL_lose_context")?.loseContext()},pointer(s,n,h){F[0]=s,F[1]=n,F[2]=1,d?.move(s,n,h)},spread:d?.spread,clearStrokes:d?.reset,leave(){F[2]=0,d?.leave()},draw(s,n,h=0,w=0,T=1,L=1){const S=k?Math.min(.1,Math.max(0,(s-k)/1e3)):0;k=s;const r=d?.update(S);if(t.useProgram(y),t.viewport(0,0,e.width,e.height),u&&(t.uniform1f(a.rise,T),t.uniform1f(a.progress,h),i)){const o=S>0?Math.min(.25,.005/S):0;t.uniform3f(a.shutter,(T-_)*o,(h-N)*o,S*.44*o),_=T,N=h}w!==I&&(t.uniform1f(a.fest,w),I=w),t.uniform1f(a.uLight,n);const l=4.6+s*44e-5;t.uniform1f(a.uTime,l);const c=1-Math.exp(-S*6);for(let o=0;o<3;o++)E[o]+=(F[o]-E[o])*c;const f=E[2];t.uniform2f(a.uShift,(E[0]-.5)*.7*f+.22*Math.sin(l*1.3)*(1-f),(.5-E[1])*.56*f+.16*Math.sin(l*.9+1.7)*(1-f)),i||t.uniform1f(a.uRipple,r?5.4*L:0),t.drawArrays(t.TRIANGLES,0,3)}}}
