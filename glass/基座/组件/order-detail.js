import{renderStyledShadow as h}from"./shadow-styles.js?v=1";const b=i=>new URL(i,import.meta.url).href,s=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),r=i=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`,v=r('<path d="m14 6-6 6 6 6M8 12h12"/>'),u=r('<path d="m9 6 6 6-6 6"/>'),c=i=>r({story:'<path d="M12 4v16M12 4C8 2 5 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-5-2-9 0Z"/>',project:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',delivery:'<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6Z"/><path d="m8 12 3 3 5-6"/>'}[i]),m=["用途范围","资料保密","授权限制","训练限制","成片标准"],g=i=>r({book:'<path d="M12 4v16M12 4C8 2 5 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-5-2-9 0Z"/>',globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>',file:'<path d="M14 3H5v18h14V8Z M14 3v5h5M8 12h8M8 16h6"/>',users:'<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 15a5 5 0 0 1 3 5"/>',status:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'}[i]);class _ extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}connectedCallback(){}disconnectedCallback(){this.close()}open(e){if(!e)return;this.dialog?.open&&this.dialog.close(),this.project=e;const o=e.status==="招募中",d=e.synopsis||[],n=[["市场",e.market,"globe"],["总集数",`${e.episodes} 集`,"list"],["当前状态",e.status,"status"]];h(this,`${["./button.css?v=20261127-promo","./modal.css?v=20261208-frost","../../学院/学院-课程详情.css?v=98-video-heading-12","./order-detail.css?v=20261130-settlement-padding","./scrollbar.css?v=7-m"].map(t=>`<link rel="stylesheet" href="${b(t)}">`).join("")}
      <dialog class="order-detail-dialog" aria-labelledby="order-detail-title">
        <main class="ac">
          <nav class="ac-bar">
            <button type="button" class="btn btn--back btn--back-detail btn--back-compact" data-order-close aria-label="返回接单广场">${v}</button>
            <ol class="ac-crumb" aria-label="当前位置"><li><a href="#" data-order-close>接单广场</a></li><li aria-current="page">${u}<span>${s(e.title)}</span></li></ol>
          </nav>
        <div class="ac-body" data-type="project">
          <section class="order-detail-content" aria-label="项目详情正文">
            <div class="ac-side__scroll order-detail-reader" role="region" tabindex="0" aria-label="项目详情正文，可滚动">
              <section class="order-detail-block" aria-labelledby="order-story-title" data-order-section="synopsis">
                <header class="order-detail-section-head"><div class="order-detail-block__heading"><span class="order-detail-block__icon">${c("story")}</span><h2 class="ac-sec__title" id="order-story-title">剧本简介</h2></div>${d.join("").length>180?'<button type="button" class="order-detail-expand" data-order-expand aria-expanded="false" aria-controls="order-synopsis" aria-label="展开剧本简介全文">展开</button>':""}</header>
                <div class="order-detail-synopsis" id="order-synopsis">${d.map(t=>`<p class="ac-sec__text">${s(t)}</p>`).join("")}</div>
              </section>
              <section class="order-detail-block" aria-labelledby="order-project-title" data-order-section="introduction">
                <header class="order-detail-block__heading"><span class="order-detail-block__icon">${c("project")}</span><h2 class="ac-sec__title" id="order-project-title">项目简介</h2></header>
                <p class="ac-sec__text" data-order-fixed="introduction">${s(e.introduction)}</p>
              </section>
              <section class="order-detail-block" aria-labelledby="order-delivery-title" data-order-section="requirements">
                <header class="order-detail-section-head"><div class="order-detail-block__heading"><span class="order-detail-block__icon">${c("delivery")}</span><h2 class="ac-sec__title" id="order-delivery-title">交付要求</h2></div><span class="order-detail-block__count">${e.requirements.length} 项要求</span></header>
                <ol class="order-detail-requirements">${e.requirements.map((t,l)=>`<li><span class="order-detail-rule__number" aria-hidden="true">${String(l+1).padStart(2,"0")}</span><h3 class="order-detail-rule__title">${m[l]||"交付约定"}</h3><p class="ac-sec__text" data-order-fixed="requirement">${s(t)}</p></li>`).join("")}</ol>
              </section>
            </div>
          </section>
          <aside class="ac-panel ac-side order-detail-side" aria-label="项目信息">
            <div class="ac-side__scroll" role="region" tabindex="0" aria-label="项目信息，可滚动">
              <section class="ac-sec">
                <h2 class="ac-sec__title">项目概览</h2>
                <div class="ac-ins ac-ins--project">
                  <img src="${s(e.cover)}" alt="${s(e.title)}封面">
                  <div class="ac-ins__body"><h1 class="ac-ins__name order-detail-title" id="order-detail-title" title="${s(e.detailTitle||e.title)}">${s(e.detailTitle||e.title)}</h1><p class="ac-head__meta order-detail-tags">${[e.audience,...e.genres,...e.detailTags||[]].map(t=>`<span class="ac-tag">${s(t)}</span>`).join("")}</p></div>
                </div>
              </section>
              <div class="ac-sec order-detail-specs">
                <dl class="ac-info" aria-label="项目规格">${n.map(([t,l,a])=>`<div class="ac-info__item">${g(a)}<dt>${t}</dt><dd>${s(l)}</dd></div>`).join("")}</dl>
              </div>
              <section class="ac-sec" aria-labelledby="order-settlement-title" data-order-section="settlement">
                <h2 class="ac-sec__title" id="order-settlement-title">审核结算</h2>
                <div class="ac-info__item order-detail-note"><p class="ac-sec__text" data-order-fixed="settlement">${s(e.settlement)}</p></div>
              </section>
            </div>
            <div class="ac-side__foot"><button type="button" class="btn btn--strong btn--block" data-order-apply${o?"":" disabled"}>${o?"申请制作":"已签约"}</button></div>
          </aside>
        </div>
        </main>
      </dialog>`),this.dialog=this.shadowRoot.querySelector("dialog"),this.dialog.addEventListener("click",t=>{if(t.target.closest("[data-order-close]")&&(t.preventDefault(),this.close()),t.target===this.dialog){const a=this.dialog.getBoundingClientRect();(t.clientX<a.left||t.clientX>a.right||t.clientY<a.top||t.clientY>a.bottom)&&this.close()}const l=t.target.closest("[data-order-expand]");if(l){const a=l.getAttribute("aria-expanded")!=="true";l.setAttribute("aria-expanded",String(a)),l.textContent=a?"收起":"展开",l.setAttribute("aria-label",a?"收起剧本简介":"展开剧本简介全文"),this.shadowRoot.querySelector("#order-synopsis").classList.toggle("is-expanded",a)}t.target.closest("[data-order-apply]")&&this.dispatchEvent(new CustomEvent("order-apply",{bubbles:!0,composed:!0,detail:{project:e}}))}),this.previousOverflow=document.documentElement.style.overflow;const p=this.dialog;this.dialog.addEventListener("close",()=>{this.dialog===p&&(document.documentElement.style.overflow=this.previousOverflow??"",this.dispatchEvent(new CustomEvent("order-detail-close",{bubbles:!0,composed:!0,detail:{id:e.id}})))},{once:!0}),document.documentElement.style.overflow="hidden",this.dialog.showModal()}close(){this.dialog?.open&&this.dialog.close()}set applied(e){const o=this.project?.status==="招募中",d=this.shadowRoot.querySelector("[data-order-apply]");d&&(d.textContent=o?e?"已申请":"申请制作":"已签约")}}customElements.get("ty-order-detail")||customElements.define("ty-order-detail",_);
