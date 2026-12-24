(()=>{const e={creative:`
      <path d="M23 10Q25 21 36 24Q25 26 23 38Q20 27 9 24Q20 21 23 10Z"/>
      <path fill="url(#facet)" d="M23 10V24H9Q20 21 23 10ZM23 38V24H36Q25 26 23 38Z"/>
      <path d="M34 9Q35 14 40 15Q35 16 34 21Q33 16 28 15Q33 14 34 9Z"/> `,replica:`
      <path d="M22 9C25 19 13 20 13 28A11 10 0 0 0 35 27Q35 23 32 20Q32 25 28 25C32 18 27 12 22 9Z"/>
      <path fill="url(#facet)" d="M22 9C25 19 13 20 13 28Q13 33 18 36C13 25 29 22 22 9Z"/>
      <path fill="url(#edge)" d="M25 23C25 28 19 28 19 33A5 5 0 0 0 29 33Q29 27 25 23Z"/>`,image:`
      <circle cx="16" cy="16" r="4.5" fill="url(#orb)"/>
      <path d="M8 33L17 23Q18 22 20 23L30 34H9Q8 34 8 33Z"/>
      <path fill="url(#edge)" d="M16 34L28 19Q30 17 32 20L40 32Q41 34 38 34Z"/>
      <path fill="url(#facet)" d="M16 34L28 19Q29 18 30 18.5L24 34Z"/>`,video:`
      <path d="M15 13Q15 9 19 11L38 22Q41 24 38 26L19 37Q15 39 15 35Z"/>
      <path fill="url(#facet)" d="M15 13Q15 9 19 11L38 22L22 24L15 35Z"/>
      <path fill="url(#edge)" d="M19 15L35 24L19 33Z"/>`,happywan:Array.from({length:6},(t,a)=>`<g transform="rotate(${a*60} 24 24)"><path d="M24 23L17 11Q22 8 27 10Z"/><path fill="url(#facet)" opacity=".65" d="M24 23L17 11L21 10Z"/></g>`).join(""),seedance:[24,12,8,16,26].map((t,a)=>`<path fill="url(#edge)" transform="translate(${9+a*6.5} ${24-t/2})" d="M0 0L4 2V${t-2}L0 ${t}Z"/>`).join("")};class s extends HTMLElement{connectedCallback(){this.shadowRoot||(this.setAttribute("aria-hidden","true"),this.attachShadow({mode:"open"}).innerHTML=`
        <style>
          :host {
            display: inline-flex;
            width: calc(var(--spacing-spacing-xl) + var(--spacing-spacing-s));
            aspect-ratio: 1;
            color: var(--text-primary-white);
            --face: var(--text-text-static-black);
            --halo: .22;
            --shadow: .32;
            --shine: var(--text-text-static-white);
          }
          :host-context([data-theme="light"]) {
            --halo: .08;
            --shadow: .11;
            --face: var(--text-text-static-white);
            --shine: var(--text-text-static-black);
          }
          svg {
            width: 100%; height: 100%;
            filter: drop-shadow(0 var(--core-borderwidth-2) var(--spacing-spacing-xxs)
              color-mix(in srgb, var(--text-text-static-black) calc(100% * var(--shadow)), transparent));
          }
          stop { stop-color: currentColor; }
          .rim { color: var(--text-text-static-white); }
          .tint { color: color-mix(in srgb, var(--face) 28%, var(--shine)); }
          .reflection { opacity: .75; transition: opacity .24s ease; }
          :host(:hover) .reflection { opacity: 1; }
          .body { color: var(--shine); }
          :host-context([data-theme="light"]) #surface {
            color: color-mix(in srgb, var(--face) 45%, var(--shine));
          }
        </style>
        <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <path id="base" d="M24 1C42 1 47 6 47 24S42 47 24 47S1 42 1 24S6 1 24 1Z"/>
            <linearGradient id="surface" class="body" x2=".14" y2="1">
              <stop stop-opacity=".24"/><stop offset=".32" stop-opacity=".09"/>
              <stop offset=".78" stop-opacity=".01"/><stop offset="1" stop-opacity=".055"/>
            </linearGradient>
            <linearGradient id="rim" class="body" x2=".23" y2="1">
              <stop stop-opacity=".45"/><stop offset=".24" stop-opacity=".13"/>
              <stop offset=".7" stop-opacity=".035"/><stop offset="1" stop-opacity=".18"/>
            </linearGradient>
            <radialGradient id="reflection" class="rim" cx=".34" cy="0" r=".78" gradientTransform="translate(0 .035) scale(1 .45)">
              <stop stop-opacity=".34"/><stop offset=".5" stop-opacity=".09"/><stop offset="1" stop-opacity="0"/>
            </radialGradient>
            <pattern id="grain" width="48" height="1.8" patternUnits="userSpaceOnUse">
              <path d="M0 .5H48" stroke="var(--shine)" stroke-width=".5" opacity=".045"/>
            </pattern>
            <linearGradient id="silver" x1=".2" x2=".8" y2="1">
              <stop/><stop offset=".4" stop-opacity=".93"/><stop offset=".8" class="tint" stop-opacity=".65"/><stop offset="1"/>
            </linearGradient>
            <linearGradient id="facet" x2=".3" y2="1">
              <stop class="tint" stop-opacity=".6"/><stop offset=".46"/><stop offset="1" class="tint"/>
            </linearGradient>
            <linearGradient id="edge" x2="1" y2=".3">
              <stop/><stop offset=".6" stop-opacity=".94"/><stop offset="1" class="tint"/>
            </linearGradient>
            <radialGradient id="orb" cx=".35" cy=".3" r=".7">
              <stop/><stop offset=".62"/><stop offset="1" stop-opacity=".52"/>
            </radialGradient>
            <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3"/>
            </filter>
            <g id="symbol" transform="translate(24 24) scale(.68) translate(-24 -24)" fill="url(#silver)">${e[this.getAttribute("kind")]||""}</g>
          </defs>
          <use href="#base" fill="var(--face)"/>
          <use href="#base" fill="url(#surface)" stroke="url(#rim)"/>
          <use href="#base" fill="url(#grain)"/>
          <use href="#base" class="reflection" fill="url(#reflection)"/>
          <path class="rim" fill="none" stroke="currentColor" opacity=".28" stroke-linecap="round" d="M10 4Q15 1.6 24 1.6"/>
          <use href="#symbol" opacity="var(--halo)" filter="url(#glow)"/>
          <use href="#symbol"/>
        </svg>`)}}customElements.define("ty-studio-icon",s)})();
