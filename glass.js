(()=>{const t=document.querySelector(".home-v1 #studio"),o=t?.querySelector(".studio__outline"),c=o?.querySelector(".studio__outline-base");if(!c||!o.querySelector("#studio-contour")||t.hasAttribute("data-glass"))return;o.querySelector("defs").insertAdjacentHTML("beforeend",`
    <clipPath id="ty-glass-clip" clipPathUnits="userSpaceOnUse">
      <use href="#studio-contour"/>
    </clipPath>
    <radialGradient id="ty-glass-transfer">
      <stop stop-color="var(--ty-gleam)" stop-opacity=".36"/>
      <stop offset=".32" stop-color="var(--ty-gleam)" stop-opacity=".16"/>
      <stop offset="1" stop-color="var(--ty-edge)" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ty-glass-edge" x1="0" y1="0" x2=".23" y2="1">
      <stop stop-color="var(--ty-edge)" stop-opacity=".68"/>
      <stop offset=".33" stop-color="var(--ty-edge)" stop-opacity=".23"/>
      <stop offset=".76" stop-color="var(--ty-edge)" stop-opacity=".09"/>
      <stop offset="1" stop-color="var(--ty-edge)" stop-opacity=".24"/>
    </linearGradient>
    <linearGradient id="ty-glass-bevel" x1="0" y1="0" x2=".08" y2="1">
      <stop stop-color="white" stop-opacity=".18"/>
      <stop offset=".33" stop-color="white" stop-opacity=".045"/>
      <stop offset=".72" stop-color="var(--ty-shadow)" stop-opacity=".025"/>
      <stop offset=".97" stop-color="var(--ty-shadow)" stop-opacity=".18"/>
      <stop offset="1" stop-color="white" stop-opacity=".1"/>
    </linearGradient>
    <linearGradient id="ty-glass-flow" x2="1" y2=".5" spreadMethod="repeat">
      <stop stop-color="var(--ty-gleam)" stop-opacity="0"/>
      <stop offset=".14" stop-color="var(--ty-gleam)" stop-opacity="0"/>
      <stop offset=".26" stop-color="var(--ty-gleam)" stop-opacity=".28"/>
      <stop offset=".31" stop-color="var(--ty-gleam)" stop-opacity=".88"/>
      <stop offset=".37" stop-color="var(--ty-gleam)" stop-opacity=".28"/>
      <stop offset=".49" stop-color="var(--ty-gleam)" stop-opacity="0"/>
      <stop offset=".66" stop-color="var(--ty-gleam)" stop-opacity="0"/>
      <stop offset=".78" stop-color="var(--ty-gleam)" stop-opacity=".52"/>
      <stop offset=".91" stop-color="var(--ty-gleam)" stop-opacity="0"/>
      <stop offset="1" stop-color="var(--ty-gleam)" stop-opacity="0"/>
      <animateTransform attributeName="gradientTransform" type="translate"
        from="-1 -.5" to="0 0" dur="11s" repeatCount="indefinite"/>
    </linearGradient>
    <radialGradient id="ty-glass-pointer" gradientUnits="userSpaceOnUse" r="136">
      <stop stop-color="white"/>
      <stop offset=".21" stop-color="var(--ty-gleam)"/>
      <stop offset="1" stop-color="var(--ty-gleam)" stop-opacity="0"/>
    </radialGradient>`),c.insertAdjacentHTML("beforebegin",`
    <g clip-path="url(#ty-glass-clip)" stroke="none" pointer-events="none">
      <ellipse class="ty-transfer" ry="23" fill="url(#ty-glass-transfer)"/>
    </g>
    <use href="#studio-contour" clip-path="url(#ty-glass-clip)" fill="none"
         stroke="url(#ty-glass-bevel)" stroke-width="5"/>`),c.insertAdjacentHTML("afterend",`
    <use href="#studio-contour" fill="none" stroke="url(#ty-glass-flow)"/>
    <use class="ty-glint" href="#studio-contour" fill="none" stroke="url(#ty-glass-pointer)"/>`);const s=document.createElement("div");s.className="ty-optics",s.setAttribute("aria-hidden","true"),s.innerHTML='<div class="ty-ambient"></div><div class="ty-lens"></div>',o.before(s),t.setAttribute("data-glass","");const i=matchMedia("(prefers-reduced-motion: reduce)"),p=window.TYGlassOptics?.(t,s,t.tyContour,i),b=s.querySelector(".ty-ambient"),y=e=>{const a=e.type==="focusin"?e.target:e.relatedTarget;b.toggleAttribute("data-editing",!!a?.matches?.("[contenteditable=true],textarea")&&t.contains(a))};t.addEventListener("focusin",y),t.addEventListener("focusout",y);const u=s.querySelector(".ty-lens"),f=o.querySelector("#ty-glass-pointer");let r=0,g=0,m=0;function n(){p?.clear(),cancelAnimationFrame(r),r=0,t.removeAttribute("data-glint")}t.addEventListener("pointermove",e=>{if(!(e.pointerType==="touch"||i.matches)){if(t.hasAttribute("data-optical"))return p.pointer(e.clientX,e.clientY);g=e.clientX,m=e.clientY,!r&&(r=requestAnimationFrame(()=>{r=0;const a=o.getBoundingClientRect(),h=g-a.left,d=m-a.top,A=parseFloat(o.style.getPropertyValue("--outline-center-y")),w=parseFloat(o.style.getPropertyValue("--panel-height"));if(d>A+w/2)return n();u.style.setProperty("--ty-x",h+"px"),u.style.setProperty("--ty-y",d+"px"),f.setAttribute("cx",h),f.setAttribute("cy",d),t.toggleAttribute("data-glint",!0)}))}},{passive:!0}),t.addEventListener("pointerleave",n),t.addEventListener("pointercancel",n);let v=!0;function l(){const e=i.matches||!v||document.hidden;p?.pause(e),t.toggleAttribute("data-glass-paused",e),e&&n(),e||t.hasAttribute("data-optical")?o.pauseAnimations():o.unpauseAnimations()}l(),i.addEventListener("change",l),document.addEventListener("visibilitychange",l),"IntersectionObserver"in window&&new IntersectionObserver(([e])=>{v=e.isIntersecting,l()}).observe(t)})();
