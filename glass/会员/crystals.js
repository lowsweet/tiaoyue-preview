export const materials=`<svg aria-hidden="true" width="0" height="0" style="position:absolute">
<defs>
  <linearGradient id="rim" x2=".35" y2="1">
    <stop stop-color="#fffef5"/><stop offset=".34" stop-color="#fff1c8"/><stop offset=".6" stop-color="#b67426"/>
    <stop offset=".88" stop-color="#ffd78c"/><stop offset="1" stop-color="#fff9df"/>
  </linearGradient>
  <linearGradient id="facet" x1=".1" y1=".1" x2=".94" y2=".93">
    <stop stop-color="#fffef7"/><stop offset=".22" stop-color="#ffedbb"/><stop offset=".5" stop-color="#ffcf73"/>
    <stop offset=".7" stop-color="#e19730"/><stop offset=".9" stop-color="#ad6218"/><stop offset="1" stop-color="#ffdf91"/>
  </linearGradient>
  <linearGradient id="prism" x1=".05" y1=".2" x2=".95" y2=".8">
    <stop stop-color="#fffae2"/><stop offset=".25" stop-color="#ffdf93"/><stop offset=".44" stop-color="#f9b33e"/>
    <stop offset=".64" stop-color="#ab5610"/><stop offset=".83" stop-color="#df8420"/><stop offset="1" stop-color="#ffe7ad"/>
  </linearGradient>
  <radialGradient id="pearl" cx=".3" cy=".18" r=".87">
    <stop stop-color="#fff"/><stop offset=".22" stop-color="#fff7dc"/><stop offset=".57" stop-color="#ffd278"/>
    <stop offset=".77" stop-color="#bc701d"/><stop offset=".88" stop-color="#ffbc58"/><stop offset=".98" stop-color="#fff6d9"/>
  </radialGradient>
  <linearGradient id="shine" x1=".16" y1="0" x2=".68" y2=".9">
    <stop stop-color="#fff"/><stop offset=".55" stop-color="white" stop-opacity=".08"/><stop offset="1" stop-color="white" stop-opacity=".5"/>
  </linearGradient>
  <g id="tile" stroke="url(#rim)" stroke-width=".8" stroke-linejoin="round">
    <path d="M3 20v4q0 1.6 2 2.6l19 9.8q4 2 8 0l19-9.8q2-1 2-2.6v-4" fill="url(#prism)"/>
    <path d="M5 17q-4 2.5 0 5l19 10q4 2 8 0l19-10q4-2.5 0-5L32 7q-4-2-8 0Z" fill="url(#facet)"/>
    <path d="M5 18.5q-2 1.2 0 2.5L25 31q3 1.3 6 0L51 21" fill="none" stroke="url(#shine)"/>
  </g>
  <path id="petal" d="M28 28Q8 13 18 6Q25 0 34 6Q43 14 28 28" fill="url(#prism)" stroke="url(#rim)" stroke-width=".7"/>
</defs></svg>`;const r=[`<circle cx="28" cy="28" r="22" fill="url(#pearl)" stroke="url(#rim)"/>
    <ellipse cx="24" cy="21" rx="15" ry="9.5" transform="rotate(-31 24 21)" fill="url(#shine)"/>
    <path d="M9 35Q30 50 49 21Q39 49 9 35" fill="url(#shine)" opacity=".72"/>`,`<g stroke="url(#rim)" stroke-linejoin="round" transform="rotate(9 28 28)">
    <path d="M7 17 25 5Q28 3 31 5L49 15Q51 16 51 20V36Q51 39 48 41L31 51Q28 53 25 51L8 41Q5 39 5 36V20Z" fill="url(#facet)"/>
    <path d="M5 18L28 30V52L8 41Q5 39 5 36Z" fill="url(#shine)"/>
    <path d="M28 30L51 17V36Q51 39 48 41L28 52Z" fill="url(#prism)" opacity=".75"/>
    <path d="M8 17 27 6 48 17 28 28Z" fill="url(#shine)"/>
    <path d="M8 21 26 31V48L9 38Z" fill="url(#facet)" opacity=".5"/>
    </g>`,'<use href="#tile" y="14"/><use href="#tile" y="5" opacity=".88"/><use href="#tile" y="-4" opacity=".93"/>',`<g transform="rotate(12 28 28)">
    <path d="M25 4Q28 2 31 4L52 26Q54 28 52 31L31 52Q28 54 25 52L4 31Q2 28 4 26Z" fill="url(#prism)" stroke="url(#rim)"/>
    <g stroke="url(#rim)" stroke-width=".55">
      <path fill="url(#facet)" d="M28 3 39 30 28 53 3 28Z"/>
      <path fill="url(#prism)" d="M28 3 23 29 28 53 53 28Z"/>
      <path fill="url(#shine)" d="M28 3 23 29 3 28Z"/>
      <path fill="url(#facet)" d="M28 3 39 30 53 28Z"/>
      <path fill="url(#shine)" d="M23 29 28 3 39 30Z"/>
    </g></g>`,Array.from({length:8},(o,t)=>`<use href="#petal" transform="rotate(${t*45} 28 28)" opacity=".91"/>`).join("")+'<path fill="url(#shine)" d="M28 13Q30 27 43 28Q29 30 28 43Q26 29 13 28Q26 27 28 13"/>'];export const crystal=o=>`<svg class="crystal" aria-hidden="true" viewBox="0 0 56 56">${r[o]}</svg>`;
