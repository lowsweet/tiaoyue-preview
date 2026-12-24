(()=>{const nt=new URL("../assets/首页tab/",document.currentScript.src),rt=new URL("../assets/script-home/rev4-adapt.svg",document.currentScript.src).href,ot=[{id:"novel-1",title:"闪婚后，傅先生马甲藏不住了",genre:"女频/都市/恋爱",market:"国内、小说",date:"2026-06-15",cover:"script-1.jpg",synopsis:"女主意外闪婚，却发现丈夫是隐藏身份的商界大佬，两人在误会与相处中逐渐心动，共同面对家族阻挠与商战风波。"},{id:"novel-2",title:"重生千金归来",genre:"女频/重生/复仇",market:"国内、小说",date:"2026-06-10",cover:"script-2.jpg",synopsis:"前世被陷害致死的千金重生归来，誓要改写命运。她步步为营，揭露继母与继妹的真面目，收获爱情与事业。"},{id:"novel-3",title:"替嫁新娘：厉少的心尖宠",genre:"女频/豪门/甜宠",market:"国内、小说",date:"2026-06-08",cover:"script-3.jpg",synopsis:"被迫替嫁的她在婚礼上发现新郎竟是传说中的冷酷厉少。一段契约婚姻中，两人从彼此试探到深陷爱河。"},{id:"novel-4",title:"赘婿的逆袭人生",genre:"男频/都市/逆袭",market:"国内、小说",date:"2026-05-28",cover:"script-4.jpg",synopsis:"入赘三年受尽冷眼，一朝觉醒前世记忆，他凭实力翻身。商海纵横中收复失地，让曾经看不起他的人刮目相看。"},{id:"novel-5",title:"千金归来：总裁的隐婚甜妻",genre:"女频/都市/豪门",market:"国内、小说",date:"2026-05-20",cover:"script-5.jpg",synopsis:"隐婚三年的她带着秘密归来，总裁丈夫早已认出她的身份，一场追妻与反击在名利场同时上演。"},{id:"novel-6",title:"腹黑少爷的小娇妻",genre:"女频/豪门/虐恋",market:"国内、小说",date:"2026-05-16",cover:"script-6.jpg",synopsis:"一纸婚约把她送到少爷身边，看似冷漠的他步步设局，只为在家族纷争中护她周全。"}],ct=["默认项目","玄幻逆袭系列","都市甜宠合集"],pt=[{name:"常规剧",disabled:!0},{name:"解说剧"}],ut=["参考原剧集数","40集","50集","60集"],_t=["自行适配","600字","800字","1000字"],Y=[["解析剧本",180],["改编方案",60],["人物小传",60],["分集大纲",480]],F="请设定小说改编剧本的要求。",H=20,bt=/\.(txt|docx?|md)$/i,vt=800,N="解说剧",O={submit:"一键生成剧本",badType:"仅支持上传 TXT、Word、md 格式的文件"},o=s=>String(s??"").replace(/[&<>"']/g,p=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[p]),c=s=>`<svg class="i"><use href="#i-${s}" /></svg>`,ft=s=>{const p=s.map(l=>typeof l=="string"?{name:l}:l),m=p.find(l=>!l.disabled);return p.map(l=>`<option value="${o(l.name)}"${l.disabled?" disabled":""}${l===m?" selected":""}>${o(l.name)}</option>`).join("")},E=(s,p,m,l="")=>`
  <ty-select class="control control--select script-adapt__control" aria-label="${s}">
    <select class="control__input" name="${p}"${l}>${ft(m)}</select>
    <svg class="i control__chevron"><use href="#i-chevron" /></svg>
  </ty-select>`,mt=s=>s<1024*1024?`${Math.max(1,Math.round(s/1024))} KB`:`${(s/1024/1024).toFixed(1)} MB`,ht=s=>s.replace(/\.[^.]+$/,""),yt=s=>`
  <button type="button" class="script-adapt__novel" role="radio" aria-checked="false" tabindex="-1" aria-label="${o(s.title)}" data-novel="${o(s.id)}">
    <img class="script-adapt__cover" src="${o(new URL(s.cover,nt).href)}" alt="" loading="lazy" draggable="false" />
    <span class="script-adapt__novel-body">
      <span class="script-adapt__novel-head">
        <span class="script-adapt__novel-title">${o(s.title)}</span>
        <ty-tag variant="success" size="small">AI解析</ty-tag>
      </span>
      <span class="script-adapt__novel-meta">${o(s.genre)}<i aria-hidden="true"></i>${o(s.market)}</span>
      <span class="script-adapt__novel-desc">${o(s.synopsis)}</span>
      <time class="script-adapt__novel-date" datetime="${o(s.date)}">${o(s.date)}</time>
    </span>
  </button>`;let gt=0;function $t({novels:s=ot,projects:p=ct,onSubmit:m}={}){const l=`script-adapt-${++gt}`,J=Y.reduce((t,[,e])=>t+e,0),Q=`<button type="button" class="modal__close" aria-label="关闭" data-close>${c("close")}</button>`,i=document.createElement("div");i.className="modal-mask",i.hidden=!0,i.innerHTML=`
    <section class="modal script-adapt script-adapt--pick" role="dialog" aria-modal="true" aria-labelledby="${l}-pick-title" data-step="pick">
      <header class="modal__head">
        <h2 class="modal__title" id="${l}-pick-title">${F}</h2>
        ${Q}
      </header>

      <div class="script-adapt__top">
        <div class="script-adapt__head">
          <span class="script-adapt__label">选择小说<b class="modal__req" aria-hidden="true">*</b></span>
          <span class="script-adapt__hint">请选择或上传需要改编的小说，上传的小说需拥有合法版权。</span>
        </div>
        <div class="modal__seg" role="tablist" aria-label="小说来源" data-tabs>
          <button type="button" role="tab" id="${l}-tab-library" aria-controls="${l}-library" aria-selected="true" data-tab="library">从拉片库导入</button>
          <button type="button" role="tab" id="${l}-tab-local" aria-controls="${l}-local" aria-selected="false" tabindex="-1" data-tab="local">从本地导入</button>
        </div>
        <label class="control control--pill" data-search-box>
          <svg class="i control__lead" aria-hidden="true"><use href="#i-search" /></svg>
          <input type="search" class="control__input" aria-label="搜索小说" placeholder="输入剧名或者情节找对标小说" autocomplete="off" data-search />
        </label>
      </div>

      <div class="modal__body script-adapt__pick-body">
        <div class="script-adapt__panel" role="tabpanel" id="${l}-library" aria-labelledby="${l}-tab-library" data-panel="library">
          <div class="script-adapt__novels" role="radiogroup" aria-label="拉片库小说" data-novels>${s.map(yt).join("")}</div>
          <ty-empty type="project-sm" hidden data-empty>没有找到相关小说</ty-empty>
        </div>
        <div class="field script-adapt__panel" role="tabpanel" id="${l}-local" aria-labelledby="${l}-tab-local" data-panel="local" hidden>
          <div class="control script-adapt__drop" data-drop data-state="empty">
            <input type="file" accept=".txt,.doc,.docx,.md" hidden data-file />
            <button type="button" class="script-adapt__pick" data-pick>
              <span class="script-adapt__symbol" aria-hidden="true">${c("plus")}</span>
              <span class="script-adapt__pick-title">点击该区域上传文件，或拖拽小说文件至该区域上传</span>
              <span class="script-adapt__pick-note">支持上传 TXT、Word、md 格式</span>
            </button>
            <div class="script-adapt__file">
              <span class="script-adapt__file-icon" aria-hidden="true">${c("doc")}${c("loader")}</span>
              <span class="script-adapt__file-text">
                <span class="script-adapt__file-name" data-file-name></span>
                <span class="script-adapt__file-meta" data-file-meta aria-live="polite"></span>
              </span>
              <button type="button" class="script-adapt__file-remove" aria-label="移除文件" data-remove>${c("close")}</button>
            </div>
          </div>
          <p class="field__error" role="alert" hidden data-file-error></p>
        </div>
      </div>

      <footer class="modal__foot modal__foot--line">
        <button type="button" class="modal__btn" data-close>取消</button>
        <button type="button" class="modal__btn modal__btn--strong" data-pick-confirm disabled>确定，选择小说</button>
      </footer>
    </section>

    <section class="modal script-adapt" role="dialog" aria-modal="true" aria-labelledby="${l}-title" data-step="settings" hidden>
      <form class="script-adapt__form" data-validate>
        <header class="modal__head">
          <h2 class="modal__title" id="${l}-title">${F}</h2>
          ${Q}
        </header>

        <div class="modal__body">
          <div class="script-adapt__auto">
            <span class="script-adapt__auto-art" aria-hidden="true"><img src="${rt}" alt="" draggable="false" /></span>
            <div class="script-adapt__auto-text">
              <h3 class="script-adapt__auto-title" id="${l}-auto">一键生成剧本</h3>
              <p class="script-adapt__auto-desc">填写改编方向，自动生成剧本正文</p>
            </div>
            <button type="button" class="switch" role="switch" aria-checked="true" aria-labelledby="${l}-auto" data-auto><span class="switch__knob"></span></button>
          </div>

          <div class="script-adapt__row">
            <label class="field">
              <span class="script-adapt__label">剧名<b class="modal__req" aria-hidden="true">*</b></span>
              <span class="control script-adapt__control">
                <input class="control__input" name="title" required maxlength="${H}" placeholder="请输入剧名" autocomplete="off" data-error="请填写剧名" />
              </span>
            </label>
            <div class="field">
              <span class="script-adapt__label">所属项目</span>
              ${E("所属项目","project",p)}
            </div>
          </div>

          <div class="script-adapt__group">
            <h3 class="script-adapt__label">改编设置<b class="modal__req" aria-hidden="true">*</b></h3>
            <div class="script-adapt__settings">
              <div class="field">
                <span class="field__label">改编类型</span>
                ${E("改编类型","kind",pt)}
              </div>
              <div class="field">
                <span class="field__label">总集数</span>
                ${E("总集数","episodes",ut)}
              </div>
              <div class="field">
                <span class="field__label">每集字数</span>
                ${E("每集字数","words",_t," disabled")}
              </div>
            </div>
          </div>

          <label class="field" data-direction>
            <span class="script-adapt__label">改编方向<b class="modal__req" aria-hidden="true">*</b></span>
            <span class="control control--area">
              <textarea class="control__input" name="direction" rows="3" required placeholder="例如：保留男女主关系与核心反转；背景改为现代都市；强化女主事业线；前 3 集加快节奏。" data-error="请填写改编方向"></textarea>
            </span>
          </label>
        </div>

        <footer class="modal__foot modal__foot--line">
          <div class="script-adapt__cost" data-cost>
            <button type="button" class="script-adapt__cost-btn" aria-expanded="false" aria-controls="${l}-cost" data-cost-toggle>
              ${c("spark")}<span>预计消耗：<b>${J}</b></span><svg class="i script-adapt__cost-chevron"><use href="#i-chevron" /></svg>
            </button>
            <div class="script-adapt__cost-pop" id="${l}-cost" hidden data-cost-pop>
              <h3 class="script-adapt__cost-title">消耗明细</h3>
              <dl class="script-adapt__cost-list">
                ${Y.map(([t,e])=>`<div class="script-adapt__cost-row"><dt>${t}</dt><dd>${c("spark")}${e}</dd></div>`).join("")}
              </dl>
              <p class="script-adapt__cost-row script-adapt__cost-total"><span>总计</span><b>${c("spark")}${J}</b></p>
            </div>
          </div>
          <button type="button" class="modal__btn" data-close>取消</button>
          <button type="submit" class="modal__btn modal__btn--strong" data-submit>${O.submit}</button>
        </footer>
      </form>
    </section>`,document.body.append(i);const d=t=>i.querySelector(t),_=t=>[...i.querySelectorAll(t)],w=d("[data-step='pick']"),V=d("[data-step='settings']"),D=_("[data-tab]"),R=d("[data-search]"),b=_("[data-novel]"),Z=d("[data-pick-confirm]"),h=d("[data-file]"),r=d("[data-drop]"),M=d("[data-file-error]"),n=d("form"),L=d("[data-auto]"),y=n.elements.title,tt=n.elements.direction,x=n.elements.words,I=d("[data-cost-toggle]"),A=d("[data-cost-pop]");let T="library",v=null,j=null,C=null,U=0,g=null,z=null;window.TY?.validate(n);const K=t=>t.dispatchEvent(new Event("change",{bubbles:!0})),B=()=>b.filter(t=>!t.hidden),Et=()=>w.hidden?V:w;function f(){Z.disabled=T==="library"?!v:r.dataset.state!=="done"}function at(){const t=B(),e=t.find(a=>a.dataset.novel===v?.id)||t[0];b.forEach(a=>{a.tabIndex=a===e?0:-1})}function et(t,e){v=s.find(a=>a.id===t.dataset.novel),b.forEach(a=>a.setAttribute("aria-checked",String(a===t))),at(),f(),e&&t.focus()}function st(){const t=R.value.trim();b.forEach(e=>{const a=s.find(u=>u.id===e.dataset.novel);e.hidden=!!t&&!`${a.title}${a.genre}${a.synopsis}`.includes(t)}),d("[data-empty]").hidden=B().length>0,at()}function W(t,e){T=t,D.forEach(a=>{const u=a.dataset.tab===t;a.setAttribute("aria-selected",String(u)),a.tabIndex=u?0:-1,u&&e&&a.focus()}),_("[data-panel]").forEach(a=>{a.hidden=a.dataset.panel!==t}),d("[data-search-box]").hidden=t!=="library",w.dataset.tab=t,f()}function S(t){if(clearTimeout(U),r.classList.remove("is-error"),M.hidden=!0,j=null,t&&!bt.test(t.name))return h.value="",r.dataset.state="empty",r.classList.add("is-error"),M.textContent=O.badType,M.hidden=!1,f();if(!t)return h.value="",r.dataset.state="empty",f();d("[data-file-name]").textContent=t.name,d("[data-file-meta]").textContent="上传中…",r.dataset.state="uploading",f(),U=setTimeout(()=>{d("[data-file-meta]").textContent=`${mt(t.size)} · 上传成功`,r.dataset.state="done",j=t,f()},vt)}function wt(){v=null,R.value="",b.forEach(t=>t.setAttribute("aria-checked","false")),st(),S(null),W("library")}function $(t){A.hidden=!t,I.setAttribute("aria-expanded",String(t))}function lt(t){L.setAttribute("aria-checked",String(t));const e=n.elements.kind;[...e.options].forEach(a=>{a.disabled=t&&a.value!==N}),t&&(e.value=N),K(e)}function dt(){const t=n.elements.kind.value==="解说剧";t&&(x.selectedIndex=0),x.disabled=t,K(x)}function Lt(t){n.reset(),_(".is-error").forEach(e=>e.classList.remove("is-error")),_("form .field__error").forEach(e=>{e.hidden=!0}),d(".script-adapt__form .modal__body").scrollTop=0,y.value=t.slice(0,H),$(!1),lt(!0),dt(),[y,...n.querySelectorAll("select")].forEach(K)}function it(t){w.hidden=t!=="pick",V.hidden=t!=="settings"}function xt(){C=T==="library"?{id:v.id,title:v.title,source:"library",file:null}:{id:"",title:ht(j.name),source:"local",file:j},Lt(C.title),it("settings"),(y.value?tt:y).focus()}function At(){for(g=document.activeElement;g?.shadowRoot?.activeElement;)g=g.shadowRoot.activeElement;wt(),it("pick"),i.hidden=!1,z=kt(),D[0].focus()}function k(){clearTimeout(U),$(!1),i.hidden=!0,z?.(),z=null,g?.focus?.()}D.forEach(t=>t.addEventListener("click",()=>W(t.dataset.tab))),d("[data-tabs]").addEventListener("keydown",t=>{["ArrowLeft","ArrowRight"].includes(t.key)&&(t.preventDefault(),W(T==="library"?"local":"library",!0))}),R.addEventListener("input",st),b.forEach(t=>t.addEventListener("click",()=>et(t))),d("[data-novels]").addEventListener("keydown",t=>{const e={ArrowRight:1,ArrowLeft:-1,ArrowDown:2,ArrowUp:-2}[t.key],a=B(),u=a.indexOf(document.activeElement);!e||u<0||(t.preventDefault(),et(a[Math.min(a.length-1,Math.max(0,u+e))],!0))}),Z.addEventListener("click",xt),d("[data-pick]").addEventListener("click",()=>h.click()),d("[data-remove]").addEventListener("click",()=>{S(null),d("[data-pick]").focus()}),h.addEventListener("change",()=>S(h.files[0]||null));let q=0;const X=t=>r.classList.toggle("is-over",t);return r.addEventListener("dragenter",t=>{t.preventDefault(),q++,X(!0)}),r.addEventListener("dragover",t=>{t.preventDefault(),t.dataTransfer.dropEffect="copy"}),r.addEventListener("dragleave",()=>{--q<=0&&(q=0,X(!1))}),r.addEventListener("drop",t=>{t.preventDefault(),q=0,X(!1),t.dataTransfer.files[0]&&S(t.dataTransfer.files[0])}),L.addEventListener("click",()=>lt(L.getAttribute("aria-checked")!=="true")),n.elements.kind.addEventListener("change",dt),I.addEventListener("click",()=>$(A.hidden)),_("[data-close]").forEach(t=>t.addEventListener("click",k)),i.addEventListener("click",t=>{t.target===i&&k()}),i.addEventListener("pointerdown",t=>{!A.hidden&&!t.target.closest("[data-cost]")&&$(!1)}),i.addEventListener("keydown",t=>{if(t.key==="Escape"){if(t.target.closest?.("ty-select.is-open"))return;if(t.preventDefault(),!A.hidden){$(!1),I.focus();return}return k()}if(t.key!=="Tab")return;const e=[...Et().querySelectorAll("button:not([disabled]), input:not([type='file']):not([disabled]), textarea:not([disabled]), [tabindex='0']")].filter(a=>a.offsetParent&&a.tabIndex>=0);e.length&&(t.shiftKey&&document.activeElement===e[0]?(t.preventDefault(),e.at(-1).focus()):!t.shiftKey&&document.activeElement===e.at(-1)&&(t.preventDefault(),e[0].focus()))},!0),n.addEventListener("submit",t=>{t.preventDefault();const e=L.getAttribute("aria-checked")==="true",a={novel:C,auto:e,title:y.value.trim(),project:n.elements.project.value,kind:n.elements.kind.value,episodes:n.elements.episodes.value,words:x.value,direction:tt.value.trim()};k(),m?.(a)}),{open:At,close:k,el:i}}let P=0,G="";function kt(){P++||(G=document.body.style.overflow,document.body.style.overflow="hidden");let s=!0;return()=>{s&&(s=!1,--P||(document.body.style.overflow=G))}}window.TYScriptAdapt={create:$t}})();
