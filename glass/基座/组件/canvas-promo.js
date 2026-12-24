import{renderStyledShadow as $}from"./shadow-styles.js?v=1";const b=new URL("./canvas-promo.css?v=15-recruit-pad",import.meta.url).href,o=a=>new URL(a,import.meta.url).href,y=a=>String(a).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),r=a=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${a}</svg>`,f=r('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m4 18 5-5 3 3 4-5 5 7"/>'),w=r('<rect x="3" y="5" width="13" height="14" rx="3"/><path d="m16 9 5-3v12l-5-3"/>'),m=r('<path d="m5 3 14 10-7 1-3 7Z"/>'),h=()=>["07","01","09"].map(a=>`<img src="${o(`../../资产/assets/艺人/艺人-${a}.jpg`)}" alt="" loading="lazy">`).join(""),M=({covers:a,video:t,reducedMotion:n})=>`
  <div class="recruitment-art" aria-hidden="true">
    <div class="recruitment-art__stack">
      <figure class="recruitment-art__card">
        <div class="recruitment-art__cover">
          ${n?`<img src="${a[0]}" alt="" loading="lazy">`:`<video src="${t}" poster="${a[0]}" autoplay muted loop playsinline preload="none"></video>`}
          <span class="recruitment-art__status"><i></i>招募中</span>
        </div>
        <figcaption><b>梨花巷的春天</b><span>AI漫剧 · 国内 · 32集</span></figcaption>
      </figure>
    </div>
  </div>`;let x=0;class A extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}connectedCallback(){const t=`canvas-promo-${++x}`,n=matchMedia("(prefers-reduced-motion: reduce)").matches,u=y(this.getAttribute("href")||o("https://tiaoyue-guonei.vercel.app/../画布/画布首页.html")),e=this.getAttribute("variant")==="recruitment",g=o("../../首页/assets/v2/canvas-portrait.jpg"),c=o("../../首页/assets/v2/canvas-dance.jpg"),p=o(e?"../../影视/assets/style-lib/v2/2d-guofeng.mp4":"../../首页/assets/v2/canvas-dance.mp4"),_=["2d-guofeng","3d-ancient-b","manga"].map(s=>o(`../../影视/assets/style-lib/v2/${s}.jpg`));$(this,`<link rel="stylesheet" href="${b}">
      <section class="canvas-promo${e?" canvas-promo--recruitment":""}" aria-labelledby="${t}">
        <div class="canvas-promo__copy">
          ${e?`<div class="canvas-promo__crew"><span>${h()}</span>已有团队入驻接单</div>`:""}
          <h2 id="${t}">${e?"<span>漫剧制作团队</span><span>公开招募</span>":"<span>无限画布，</span><span>和团队一起创作</span>"}</h2>
          <p>${e?"<span>找到适合你的故事，</span><span>开启下一部作品。</span>":"剧本、角色、分镜、视频节点<br>在一张画布上自由串联。"}</p>
          <a class="btn ${e?"btn--strong btn--large":"btn--promo"}" href="${u}">${e?"查看招募项目":"了解新功能"}${r(e?'<path d="M4 12h15m-7-7 7 7-7 7"/>':'<path d="M5 19 19 5M7 5h12v12"/>')}</a>
        </div>
        ${e?M({covers:_,video:p,reducedMotion:n}):`        <div class="canvas-promo__art" aria-hidden="true">
          <div class="canvas-promo__board"></div>
          <svg class="canvas-promo__wires" viewBox="0 0 320 300" preserveAspectRatio="none"><path d="M222 63v12c0 15-12 17-37 17h-42c-17 0-21 9-21 24"/><path d="M142 180h22c23 0 24 25 47 25h23"/></svg>
          <div class="canvas-promo__script"><span>${r('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>')}创作脚本</span><i></i><i></i></div>
          <figure class="canvas-promo__node canvas-promo__node--image"><figcaption>${f}图片节点<span></span></figcaption><img src="${g}" alt="" loading="lazy"><b class="canvas-promo__port"></b></figure>
          <figure class="canvas-promo__node canvas-promo__node--video"><figcaption>${w}视频节点<span></span></figcaption>${n?`<img src="${c}" alt="" loading="lazy">`:`<video src="${p}" poster="${c}" autoplay muted loop playsinline preload="none"></video>`}<b class="canvas-promo__port"></b></figure>
          <div class="canvas-promo__team"><span>${h()}</span>一起创作中</div>
          <div class="canvas-promo__cursor canvas-promo__cursor--a">${m}<b>阿青</b></div>
          <div class="canvas-promo__cursor canvas-promo__cursor--b">${m}<b>小林</b></div>
        </div>`}

      </section>`);const i=this.shadowRoot.querySelector(".canvas-promo");let d=0,v=0;i.addEventListener("pointermove",s=>{s.pointerType==="mouse"&&(d=s.clientX,v=s.clientY,!this.pointerFrame&&(this.pointerFrame=requestAnimationFrame(()=>{this.pointerFrame=0;const l=i.getBoundingClientRect();i.style.setProperty("--canvas-promo-pointer-x",d-l.left+"px"),i.style.setProperty("--canvas-promo-pointer-y",v-l.top+"px")})))},{passive:!0}),e&&this.shadowRoot.querySelector(".btn").addEventListener("click",s=>{s.preventDefault(),this.dispatchEvent(new CustomEvent("recruitment-view",{bubbles:!0,composed:!0}))})}disconnectedCallback(){cancelAnimationFrame(this.pointerFrame),this.pointerFrame=0,this.shadowRoot.querySelector("video")?.pause()}}customElements.get("ty-canvas-promo")||customElements.define("ty-canvas-promo",A);
