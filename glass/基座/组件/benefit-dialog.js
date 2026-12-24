const baseCSS=new URL("../base.css",import.meta.url).href,modalCSS=new URL("./modal.css?v=20261208-frost",import.meta.url).href,buttonCSS=new URL("./button.css?v=8-blue",import.meta.url).href,authCSS=new URL("./mobile-auth.css?v=17",import.meta.url).href,inputCSS=new URL("./input.css?v=3",import.meta.url).href,claimCSS=new URL("./benefit-claim.css?v=6",import.meta.url).href,celebrationCSS=new URL("./benefit-celebration.css?v=11",import.meta.url).href,defaultQR=new URL("../../影视/assets/wechat-qr.svg",import.meta.url).href,benefitPack=(w=!0)=>`<section class="benefit-pack" aria-label="新人权益">
            <p class="benefit-pack__label">添加官方企业微信，即可领取</p>
            <ul class="benefits">
              <li><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v16M12 5a5 5 0 0 0-4-2H3v16h5a5 5 0 0 1 4 2 5 5 0 0 1 4-2h5V3h-5a5 5 0 0 0-4 2Z"/><path d="M6 8h2M16 8h2M6 12h2M16 12h2"/></svg><span>3 天 AIGC 训练营</span></li>
              <li><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16v11H4zM2 6h20v4H2zM12 6v15M12 6H8a2 2 0 1 1 2-2zm0 0h4a2 2 0 1 0-2-2z"/></svg><span>新人福利包</span>${w?"<small>限前 200 名</small>":""}</li>
              ${w?'<li><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12l9 3 9-3M10 15h4"/></svg><span>麦芽商单对接</span></li>':""}
            </ul>
          </section>`,bookTurnCount=10,bookPageCount=bookTurnCount*2,bookPages=Array.from({length:bookPageCount},(w,e)=>`<span class="auth-course-book__page" style="--book-page-index:${e};--book-page-count:${bookPageCount}"><span class="auth-course-book__paper"><span class="auth-course-book__shade"></span><span class="auth-course-book__paper"><span class="auth-course-book__shade"></span><span class="auth-course-book__paper"><span class="auth-course-book__shade"></span></span></span></span></span>`).join(""),css=new CSSStyleSheet;css.replaceSync(`
  :host { font-family: var(--core-font-font-family-font-family-cn), sans-serif; }
  dialog:not([open]) { display: none; }
  dialog.modal {
    width: min(420px, calc(100% - var(--spacing-spacing-base) * 2));
    max-height: calc(var(--benefit-viewport-height, 100dvh) - var(--spacing-spacing-base) * 2);
    position: fixed;
    top: calc(var(--benefit-viewport-top, 0px) + var(--benefit-viewport-height, 100dvh) / 2);
    bottom: auto;
    margin: 0 auto;
    transform: translateY(-50%);
    overflow: hidden;
    animation: none;
    padding: var(--spacing-spacing-n2);
    gap: var(--spacing-spacing-base);
    border-width: var(--core-borderwidth-1);
    border-color: var(--border-modal-border);
    border-radius: var(--radius-radius-xl);
    font-size: var(--core-font-font-size-font-14);
    font-weight: var(--core-font-font-weight-regular);
    line-height: var(--core-font-line-height-font-14);
  }
  dialog::backdrop { background: var(--reference-surface-dark); }
  .modal__title { font-size: var(--core-font-font-size-font-16); font-weight: var(--core-font-font-weight-medium); line-height: var(--core-font-line-height-font-16); }
  .modal__close { margin: 0; }
  .modal__body {
    flex: 0 1 auto;
    min-height: 0;
    max-height: calc(var(--benefit-viewport-height, 100dvh) - var(--benefit-header-height, 32px) - var(--spacing-spacing-n2) * 2 - var(--spacing-spacing-base) * 3 - var(--core-borderwidth-1) * 2);
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior-y: contain;
    touch-action: pan-y;
    -webkit-overflow-scrolling: touch;
    gap: var(--spacing-spacing-base);
    margin-right: calc(-1 * var(--spacing-spacing-n2));
    padding-right: var(--spacing-spacing-n2);
  }
  .modal__body > * { flex-shrink: 0; }
  ol, ul, figure { margin: 0; padding: 0; list-style: none; }
  .hint, .feedback { color: var(--text-secondary-weak-hover); text-align: center; font-size: var(--core-font-font-size-font-12); line-height: var(--core-font-line-height-font-12); }
  button:focus-visible { outline: none; }
  .feedback:empty { display: none; }
`);class BenefitDialog extends HTMLElement{constructor(){super();const e=this.attachShadow({mode:"open"});e.adoptedStyleSheets=[css],e.innerHTML=`<link rel="stylesheet" href="${baseCSS}"><link rel="stylesheet" href="${modalCSS}"><link rel="stylesheet" href="${buttonCSS}"><link rel="stylesheet" href="${inputCSS}"><link rel="stylesheet" href="${authCSS}"><link rel="stylesheet" href="${claimCSS}"><link rel="stylesheet" href="${celebrationCSS}">
      <dialog class="modal" aria-modal="true" aria-labelledby="benefit-title" aria-describedby="benefit-hint">
        <div class="celebration-fireworks" aria-hidden="true"></div>
        <span class="auth-handle" aria-hidden="true" hidden></span>
        <header class="modal__head"><span class="celebration-mark" aria-hidden="true" hidden><svg class="i" viewBox="0 0 24 24"><path d="m6 12 4 4 8-8"/></svg></span><h2 class="modal__title" id="benefit-title">领取训练营 + 新人福利</h2><button class="modal__close" type="button" aria-label="关闭"><svg class="i" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header>
        <div class="modal__body benefit-view">
          ${benefitPack()}
          <figure class="qr">
            <ol class="steps" aria-label="领取步骤"><li><span><b>01</b> 扫码</span></li><li><span><b>02</b> 添加</span></li><li><span><b>03</b> 领课程</span></li></ol>
            <img alt="企业微信二维码，长按识别添加" draggable="false">
            <figcaption class="hint" id="benefit-hint">长按识别二维码，添加领取</figcaption>
          </figure>
          <div class="actions"><button type="button" class="btn btn--primary btn--celebration" data-save><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5"/></svg>保存二维码</button><button type="button" class="ghost benefit-copy" data-copy><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span data-copy-label aria-live="polite">点击复制微信号</span></button></div>
          <p class="feedback" role="status" aria-live="polite"></p>
        </div>
        <div class="modal__body auth-login" hidden>
          <section class="auth-course" aria-label="新人免费课程">
            <div class="auth-course__copy"><p class="auth-course__eyebrow">新人专享<span>免费领取</span></p><h3>AI 创作，从第一课开始</h3><p>零基础入门 · 注册后即刻解锁</p></div>
            <div class="auth-course-book" aria-hidden="true">
              <div class="auth-course-book__volume">
                <span class="auth-course-book__back"></span>
                <div class="auth-course-book__pages">${bookPages}</div>
                <div class="auth-course-book__cover"><strong>AI</strong><small>创作入门</small></div>
              </div>
            </div>
          </section>
          <form class="auth-form" novalidate>
            <label class="control"><svg class="i control__lead" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/></svg><input class="control__input" type="tel" inputmode="tel" autocomplete="tel" placeholder="请输入手机号" aria-label="手机号"></label>
            <div class="control"><svg class="i control__lead" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 8 4v6c0 5-8 9-8 9s-8-4-8-9V6zM8 11l3 3 5-6"/></svg><input class="control__input" type="text" inputmode="numeric" autocomplete="one-time-code" placeholder="请输入验证码" aria-label="验证码"><button type="button" class="auth-code">发送验证码</button></div>
            <label class="control"><svg class="i control__lead" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16v11H4zM2 6h20v4H2zM12 6v15"/><path d="M12 6H8a2 2 0 1 1 2-2zm0 0h4a2 2 0 1 0-2-2z"/></svg><input class="control__input" type="text" autocomplete="off" placeholder="邀请码（选填）" aria-label="邀请码（选填）"></label>
            <button type="submit" class="btn btn--primary btn--form auth-submit">登录/注册</button>
          </form>
          <p class="auth-agreement" id="auth-agreement">继续即代表您已阅读并同意<br><span>《用户协议》 《隐私政策》及《AI功能使用规范》</span></p>
        </div>
        <div class="modal__body benefit-view auth-success" hidden>
          <div class="benefit-pack auth-unlocked"><p>恭喜解锁完整《AIGC 训练营》＋新人福利包</p></div>
          <figure class="qr auth-qr">
            <img alt="企业微信二维码，长按识别添加" draggable="false">
          </figure>
          <div class="auth-instructions"><p>长按识别，添加老师领取课程</p><p class="hint" id="auth-success-hint">添加后自动发送课程链接 · 仅注册用户可领</p></div>
          <div class="actions">
            <button type="button" class="btn btn--primary btn--celebration" data-auth-save><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5"/></svg>立即领取 · 保存二维码</button>
            <button type="button" class="ghost auth-skip">跳过，先逛逛</button>
          </div>
          <p class="feedback" role="status" aria-live="polite"></p>
        </div>
      </dialog>`,this.dialog=e.querySelector("dialog"),e.querySelector(".modal__close").addEventListener("click",()=>this.close()),this.dialog.addEventListener("click",a=>{if(a.target!==this.dialog)return;const o=this.dialog.getBoundingClientRect();(a.clientX<o.left||a.clientX>o.right||a.clientY<o.top||a.clientY>o.bottom)&&this.close()}),this.dialog.addEventListener("close",()=>{this.dialog.open||this.release()}),this.dialog.addEventListener("keydown",a=>{if(a.key!=="Tab")return;const o=[...this.dialog.querySelectorAll('button, input, a[href], [tabindex]:not([tabindex="-1"])')].filter(n=>!n.disabled&&n.getClientRects().length),i=o[0],s=o.at(-1),d=e.activeElement;a.shiftKey&&(d===i||!o.includes(d))?(a.preventDefault(),s?.focus()):!a.shiftKey&&d===s&&(a.preventDefault(),i?.focus())}),e.querySelector("[data-save]").addEventListener("click",()=>this.saveQR()),e.querySelector("[data-copy]").addEventListener("click",()=>this.copyWeChat()),e.querySelector("[data-auth-save]").addEventListener("click",()=>this.saveQR()),e.querySelector(".auth-skip").addEventListener("click",()=>this.close()),e.querySelector(".auth-code").addEventListener("click",()=>{const a=e.querySelector(".auth-code");a.textContent="已发送",a.disabled=!0}),e.querySelector(".auth-form").addEventListener("submit",a=>{a.preventDefault(),this.setView("success"),this.dispatchEvent(new CustomEvent("mobile-login",{bubbles:!0,composed:!0})),e.querySelector(".modal__title").focus()}),this.onResize=()=>{innerWidth>=768?this.close():this.syncViewport()},this.bookMotionPreference=matchMedia("(prefers-reduced-motion: reduce)"),this.onBookMotionChange=()=>this.playCourseBook()}connectedCallback(){this.shadowRoot.querySelectorAll(".qr img, .auth-qr img").forEach(e=>{e.src=this.getAttribute("qr-src")||defaultQR}),window.addEventListener("resize",this.onResize),this.bookMotionPreference.addEventListener("change",this.onBookMotionChange),window.visualViewport?.addEventListener("resize",this.onResize),window.visualViewport?.addEventListener("scroll",this.onResize)}disconnectedCallback(){this.close(),this.release(),window.removeEventListener("resize",this.onResize),this.bookMotionPreference.removeEventListener("change",this.onBookMotionChange),window.visualViewport?.removeEventListener("resize",this.onResize),window.visualViewport?.removeEventListener("scroll",this.onResize)}syncViewport(){const e=window.visualViewport;this.style.setProperty("--benefit-viewport-height",`${e?.height||innerHeight}px`),this.style.setProperty("--benefit-viewport-top",`${e?.offsetTop||0}px`),this.dialog.open&&this.style.setProperty("--benefit-header-height",`${this.shadowRoot.querySelector(".modal__head").getBoundingClientRect().height}px`)}setView(e){this.clearCourseBook(),this.clearCelebration(),this.dialog.dataset.view=e;const a=this.shadowRoot;a.querySelector(".benefit-view").hidden=e!=="benefit",a.querySelector(".auth-login").hidden=e!=="login",a.querySelector(".auth-success").hidden=e!=="success",a.querySelector(".auth-handle").hidden=e!=="login",a.querySelector(".celebration-mark").hidden=e!=="success";const o=a.querySelector(".modal__title");if(o.textContent={benefit:"领取训练营 + 新人福利",login:"登录 / 注册",success:"注册成功"}[e],e==="benefit"?o.removeAttribute("tabindex"):o.tabIndex=-1,this.dialog.setAttribute("aria-describedby",{benefit:"benefit-hint",login:"auth-agreement",success:"auth-success-hint"}[e]),this.dialog.open&&(this.syncViewport(),e==="success"&&this.playCelebration(),e==="login"&&this.playCourseBook()),e==="login"){const i=a.querySelector(".auth-code");i.textContent="发送验证码",i.disabled=!1}}openLogin(){this.open("login")}open(e="benefit"){this.dialog.open||innerWidth>=768||(this.setView(e),this.opener=document.activeElement,this.previousOverflow=document.documentElement.style.overflow,document.documentElement.style.overflow="hidden",this.locked=!0,this.feedback(""),this.setCopyState(!1),this.syncViewport(),this.dialog.showModal(),this.syncViewport(),e==="success"&&this.playCelebration(),e==="login"&&this.playCourseBook())}close(){this.clearCelebration(),this.dialog.open&&this.dialog.close(),this.release()}release(){this.clearCourseBook(),this.clearCelebration(),this.locked&&(document.documentElement.style.overflow=this.previousOverflow,this.locked=!1,this.opener?.focus({preventScroll:!0}))}clearCourseBook(){this.bookAnimations?.forEach(e=>e.cancel()),this.bookAnimations=[]}playCourseBook(){if(this.clearCourseBook(),!this.dialog.open||this.dialog.dataset.view!=="login"||this.bookMotionPreference.matches)return;const e=this.shadowRoot,a=b=>1400+Math.pow(b/19,.97)*3420,o=580,i=5400-(a(bookTurnCount-1)+o),s=8400-i,d=document.timeline.currentTime+480,n=(b,l)=>{const h=e.querySelector(b).animate(l,{duration:s,iterations:1,fill:"both"});h.startTime=d,this.bookAnimations.push(h)},t=(b,l,h="linear")=>({offset:b/s,transform:l,easing:h}),u="cubic-bezier(.22,.7,.25,1)",v="cubic-bezier(.5,.05,.65,1)",c="translateZ(var(--core-borderwidth-2)) rotateY(0deg)",k="translateZ(var(--core-borderwidth-2)) rotateY(-180deg)";n(".auth-course-book",[t(0,"rotate(8deg)"),t(180,"rotate(8deg)",u),t(1050,"rotate(0deg)"),t(7300-i,"rotate(0deg)",u),t(7900-i,"rotate(8deg)"),t(s,"rotate(8deg)")]),n(".auth-course-book__volume",[t(0,"translateX(0) scale(1)"),t(180,"translateX(0) scale(1)",u),t(1250,"translateX(var(--spacing-spacing-base)) scale(.65)"),t(6400-i,"translateX(var(--spacing-spacing-base)) scale(.65)",v),t(7500-i,"translateX(0) scale(1)"),t(s,"translateX(0) scale(1)")]),n(".auth-course-book__cover",[t(0,c),t(280,c,u),t(1250,k),t(6540-i,k,v),t(7460-i,c),t(s,c)]),e.querySelectorAll(".auth-course-book__page").forEach((b,l)=>{if(l>=bookTurnCount)return;const h=`.auth-course-book__page:nth-child(${l+1})`,r=a(l),_=`calc((${bookPageCount} - ${l}) * var(--core-borderwidth-1) / ${bookPageCount})`,f=`calc(var(--core-borderwidth-2) + ${l+1} * var(--core-borderwidth-1) / ${bookTurnCount})`,m=`translateZ(${_}) rotateY(0deg)`,S=`translateZ(${f}) rotateY(-180deg)`;n(h,[t(0,m),t(r,m,"ease-in"),t(r+o*.16,`translateZ(${_}) rotateY(-16deg)`),t(r+o*.42,`translateZ(${f}) rotateY(-82deg)`),t(r+o*.73,`translateZ(${f}) rotateY(-158deg)`,"ease-out"),t(r+o*.9,`translateZ(${f}) rotateY(-181deg)`,"ease-in-out"),t(r+o,S),t(6500-i+l*2,S,v),t(7380-i+l*2,m),t(s,m)]),[0,1,2].forEach(g=>{const x=h+" > .auth-course-book__paper"+" > .auth-course-book__paper".repeat(g)+" > .auth-course-book__shade";n(x,[{offset:0,opacity:0},{offset:r/s,opacity:0,easing:"ease-in-out"},{offset:(r+o*.42)/s,opacity:.16-g*.04,easing:"ease-in-out"},{offset:(r+o)/s,opacity:0},{offset:1,opacity:0}])}),[1,2].forEach(g=>{const x=g===1?[8,32,20,-7]:[12,26,28,-5],M=h+" > .auth-course-book__paper"+" > .auth-course-book__paper".repeat(g);n(M,[t(0,"rotateY(0deg)"),t(r,"rotateY(0deg)","ease-in-out"),...[.16,.42,.73,.9].map((p,y)=>t(r+o*p,`rotateY(${x[y]}deg)`,"ease-in-out")),t(r+o,"rotateY(0deg)"),t(s,"rotateY(0deg)")])})})}clearCelebration(){this.celebrationGeneration=(this.celebrationGeneration||0)+1,this.celebrationAnimations?.forEach(e=>e.cancel()),this.celebrationAnimations=[],this.shadowRoot.querySelector(".celebration-fireworks").replaceChildren()}playCelebration(){if(this.clearCelebration(),!this.dialog.open||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=this.shadowRoot.querySelector(".celebration-fireworks"),a=this.celebrationGeneration,o=["--text-celebration-highlight","--text-text-accent","--reference-primary-strong","--icon-icon-info"],i=this.dialog.clientWidth,s=this.dialog.clientHeight,d=document.timeline.currentTime,n=document.createDocumentFragment();for(let t=0;t<2;t++){const u=t===0?1:-1;for(let v=0;v<140;v++){const c=document.createElement("span");c.className="celebration-particle",c.style.left=`${t===0?4+Math.random()*8:i-12+Math.random()*8}px`,c.style.top=`${s*(.7+Math.random()*.035)}px`,c.style.setProperty("--celebration-spark-color",`var(${o[Math.floor(Math.random()*o.length)]})`),n.append(c);const k=u*i*(1.1+Math.random()*1.1),b=-s*(.65+Math.random()*.75),l=s*(1.25+Math.random()*.55),h=.9+Math.random()*.6,r=2200+Math.random()*900,_=Math.random()*360,f=(Math.random()-.5)*1200,m=180+Math.random()*540,S=Array.from({length:21},(x,M)=>{const p=M/20,y=p*r/1e3,C=k*(1-Math.exp(-h*y))/h,q=b*y+.5*l*y*y,E=p<.05?p/.05:p>.65?(1-p)/.35:1;return{offset:p,opacity:E,transform:`translate3d(${C}px,${q}px,0) rotate(${_+f*p}deg) rotateX(${m*p}deg)`}}),g=c.animate(S,{duration:r,easing:"linear",fill:"both"});g.startTime=d,this.celebrationAnimations.push(g)}}e.append(n),Promise.allSettled(this.celebrationAnimations.map(t=>t.finished)).then(()=>{a===this.celebrationGeneration&&(e.replaceChildren(),this.celebrationAnimations=[])})}feedback(e){this.shadowRoot.querySelectorAll(".feedback").forEach(a=>{a.textContent=e})}async saveQR(){const e=this.dialog.dataset.view==="success",a=this.shadowRoot.querySelector(e?"[data-auth-save]":"[data-save]");a.disabled=!0;try{const o=this.shadowRoot.querySelector(e?".auth-qr img":".qr img");await o.decode();const i=document.createElement("canvas");i.width=i.height=640;const s=i.getContext("2d");s.fillStyle=getComputedStyle(this).getPropertyValue("--text-text-static-white").trim(),s.fillRect(0,0,640,640),s.drawImage(o,48,48,544,544);const d=await new Promise(t=>i.toBlob(t,"image/png")),n=new File([d],"跳跃视界-企业微信二维码.png",{type:"image/png"});if(navigator.canShare?.({files:[n]}))await navigator.share({files:[n],title:"领取训练营 + 新人福利"});else{const t=URL.createObjectURL(d),u=document.createElement("a");u.href=t,u.download=n.name,u.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3),this.feedback("二维码已下载，可在下载文件中保存到相册")}}catch(o){o.name!=="AbortError"&&this.feedback("请长按上方二维码，选择保存图片")}finally{a.disabled=!1}}setCopyState(e){const a=this.shadowRoot.querySelector("[data-copy]");a.toggleAttribute("data-copied",e),a.querySelector("[data-copy-label]").textContent=e?"复制成功":"点击复制微信号",a.querySelector("svg").innerHTML=e?'<path d="m5 12 4 4L19 6"/>':'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'}async copyWeChat(){const e=this.getAttribute("wechat-id")?.trim();if(!e){this.feedback("微信号暂未配置，请长按二维码添加");return}try{await navigator.clipboard.writeText(e),this.feedback(""),this.setCopyState(!0)}catch{this.setCopyState(!1),this.feedback(`请手动复制微信号：${e}`)}}}customElements.get("ty-benefit-dialog")||customElements.define("ty-benefit-dialog",BenefitDialog);
