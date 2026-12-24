(()=>{if(window.TYDropdownMotion)return;!window.TYTabMotion&&document.currentScript?.src&&document.head.append(Object.assign(document.createElement("script"),{src:new URL("tab-motion.js?v=home-panel-fade-1",document.currentScript.src).href}));const u=[".dropdown-surface","[data-dropdown]","[role='menu']",".dropdown__menu",".select__menu",".mselect__menu",".spec__panel",".header__export-menu",".hqr__panel",".umenu__body",".umenu__switch",".umenu__tenants",".calendar",".agent-sess-menu",".agent-picker",".agent-preference-popover",".quote-ask",".skp-dropdown > .modal.skp",".toolbar__menu",".ending__pop",".script-adapt__cost-pop",".vip-biz__pop",".se-npop",".me-trpop",".cvt-pop","section.panel[id$='-panel']",".recover",".cp-slash",".cp-sess-menu",".me-menu",".clip-ref-pick",".hstyle-pop:not(.hstyle-pop--settings)",".sl-menu",".pop__panel",".pop[data-pop-panel]",".pop.mention-menu",".pop-wrap > .pop",".hd-pop",".se-menu",".se-revpop",".se-share",".menu[role='listbox']",".ds-dropdown",".cvt-la",".cvt-la__menu",".cvt-la__zoom",".cvx-menu",".lt-sharepop",".lt-share__pop",".link-pop",".skill-panel",".pmenu",".params-popover",".cv-gbar__pop",".script-history",".ipchat__plus-list",".ipchat__pop"].join(", "),p=[".modal-mask",".oc-mask",".join-mask",".mix-overlay",".cvl-overlay",".cvt-ed-wrap","._overlay_1q22d_1","._overlay_26myu_1"].join(", "),m=[`dialog:not(.mnav, :is(${p}))`,`[aria-modal="true"]:not(:is(${p}), .mnav, .ant-modal:is(.lt-pv,.lt-rc))`,".cvt-ed",".pg-zoom","[data-modal-panel]",".modal:not(.skp)",".oc-modal",".join-pop",".cvl-modal",".ds-modal",".cam-lib",".order-application-dialog",".promo",".wgift",".invite-dialog",`:is(${p}) > :only-child`].join(", "),W=".se-find, .cvs-panel, .cv-keys, .acv-vpop, .cvs-dbl, .cvl-palette, .cv-tip, .login-guide, .ch-up, .pv, .cvx-ed, .hpref--generation[popover], [popover][role=listbox], .lguide[data-lguide], .se-hisnotes, .style-lib[role=dialog], .err[popover][role=dialog], .oc-wallet .oc-points, .vt-menu[popover]",f=`${u}, ${m}, ${p}, ${W}`,O=`:is(${u}):not(:is(${u}) *):not(.hd-pop, .frosted-panel), .hd-pop__card`,M=["[data-modal-panel]",".modal:not(.skp)",".oc-modal",".join-pop",".cvl-modal",".ds-modal",".cam-lib",".order-application-dialog",".invite-dialog"].join(", "),L=`${M}, :is(${O}):has(:is(${u}))`,y=["[data-dropdown-panel]",".hpref",".fl-pref",".mselect__menu",".params-popover",".model-pop",".agent-preference-popover",".hstyle-pop:not(.hstyle-pop--settings)",".skp-dropdown > .modal.skp:not(.skp--choices)",".skill-panel",".queue-panel"].join(", "),ee=`${M}, dialog:not(:is(${p}), .mnav, .promo, .skp, .wgift), .cvt-ed`,k=`:is(${u}, [popover][role=listbox]):not(.hd-pop, .frosted-panel), .hd-pop__card`,te=["[data-menu-row]",".dropdown__option",".select__option",".mselect__opt",".header__export-menu button",".umenu__item",".umenu__tenant",".umenu__logout",".agent-choice-row",".agent-preference-model",".agent-preference-option",".skp-item",".recover__item",".cvs-mi",".cvs-hist__row",".cvs-row","[role=menuitem]","[role=menuitemradio]","[role=menuitemcheckbox]"].join(", "),r={duration:600,easing:"cubic-bezier(.3,.36,.23,1)"},P={...r,duration:500},ae={...r,duration:180},_={...r,duration:200},R=[{translate:"0 8px",scale:.98},{translate:"0 0",scale:1}],x=({duration:e,easing:t})=>`${e}ms ${t} backwards`,Y=`ty-panel-enter ${x(_)}, ty-panel-fade ${x(_)}`,S=`:is(
    button, a[href], [role="button"], [role="tab"], [role="menuitem"], summary, .hbtn--link, .hbtn--icon, .wallet__part, [data-icon-motion]
  ):not(
    :disabled, [disabled], [aria-disabled="true"], [aria-busy="true"], .disabled, .is-disabled,
    .is-loading, .is-busy, [data-icon-motion="none"]
  )`,w=`:is(svg.i, svg:only-child, svg:has(> use), .mode-tab__icon, [data-action-icon]):not(
    .spinner, .loading, .is-loading, .caret, .studio__entry-go, [class*="__arrow"], [class*="__caret"], [class*="__chevron"], [class*="__spinner"],
    [data-icon-motion="none"], :has(> use:is([href*="loading"], [href*="spinner"], [href*="chevron-d"], [href*="arrow-down-s"]))
  )`,T=e=>`
  .htools--silver .htool${e}:not(:disabled,[aria-disabled="true"]) ty-studio-icon,
  .entry${e} .entry__body .art-icon,
  .project--create${e} .plus-star,
  .banner.act${e} .act__mark,
  .studio__gate${e}:not(:disabled,[aria-disabled="true"]) .studio__gate-ico > ${w},
  ${S}${e} > :is(.nav__icon, ${w}),
  .mg-cell > .mg-slot:only-child${S}${e} > .mg-visual > ${w},
  .sv-slot:not(.is-filled) > .sv-slot__pick${S}${e} > .sv-slot__badge > ${w},
  ${S}${e} > :is(.cvs-rail__ic, .btn__icon, .icon, .tool__icon, [class$="__icon"]) > ${w}`,oe=`
/* Keep header glyphs upright even when a legacy header sheet is cached. */
:is(.hbtn--link,.hbtn--icon,.wallet__part):is(:hover,:focus-visible) > svg.i {
  transform: none;
  rotate: none;
  transform-origin: center;
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  /* 用过渡从当前缩放值接续，快速移出或按下时不重播首帧。 */
  ${T("")} {
    transition: scale 180ms ease-out, color 180ms ease, opacity 160ms ease;
  }
  ${T(":is(:hover,:focus-visible)")} {
    scale: 1.1;
    transition: scale 420ms linear(0, .12 5%, .53 12%, 1.22 23%, 1.52 31%, 1.6 38%, 1.52 44%, .75 60%, .6 68%, .66 74%, .95 92%, 1),
                color 180ms ease, opacity 160ms ease;
  }
  ${T(":active")} {
    scale: .94;
    transition: scale 90ms ease-out, color 180ms ease, opacity 160ms ease;
  }
}`,ne=`
@media (prefers-reduced-motion: no-preference) {
  .studio__tabs::before, :is(.ledger-toggle svg.i,.vh__acts,.cvs-stage,.cvs-bar,.cvs-start,.cvs-stage .cv-bb .cv-mm,
      .ty-preset-search, .ty-preset-search input, .me-search, .chat__search,
      .fl-tabs.is-ready .fl-tabs__thumb, .hseg__thumb,
      .ipchat, .ipchat__composer > .ipchat__tune, .vimo__more, .talk, .outline,
      .mnav, .mnav__panel, .hcard__cta, .sv-skill .hcard__line,
      .dropdown__arrow, .control__chevron, .htabs__filter > svg.i,
      .chat-fold__head svg.i, .ipchat__fold-head svg.i, .sl-fold svg.i,
      .toc__fold svg.i, .row__fold svg.i, .se-step .se-step__fold,
      .tip, .cv-tip__b, .vb__acts, .dh-card ty-like-button,
      .sidebar__logo,.sidebar__mark,.sidebar__fold,.sidebar__user-arrow,
      .cplayer__bar--overlay,.sd__fold) {
    transition-duration: ${r.duration}ms !important;
    transition-timing-function: ${r.easing} !important;
  }
  .ty-preset-search input { transition-property: opacity; }
  :is(.vip-usage__plan,.vip-usage__val,.voice-binding .is-entering,.vip-panel:not([hidden]),.vip-bar__title > span,
      .has-agent:not(.is-agent-fold) .agent-col,.cards.is-enter > li,.htabs__grid.is-enter) {
    animation-duration: ${r.duration}ms !important;
    animation-timing-function: ${r.easing} !important;
  }
  [data-stage] > [data-dock] { animation: none !important; }
  .se-share__view:not([hidden]) { animation: ty-panel-fade ${x(P)}; }
  .mnav.is-open, .mnav.is-open .mnav__panel,
  .mnav__qr.is-open .hqr__card, .mnav__course.is-open .course-qr {
    transition-duration: ${P.duration}ms !important;
  }

  [data-ledger-part] {
    transition: opacity ${r.duration}ms ${r.easing},
      display ${r.duration}ms allow-discrete;
  }
  [data-ledger-part][hidden] { opacity: 0; pointer-events: none; interactivity: inert; }
  @starting-style { [data-ledger-part] { opacity: 0; } }
  /* 固定工具栏与短提示不参与文档布局。display 在淡出末帧再切换。 */
  :is(.batch-bar,.artist__batch,.ty-toast,.vip-toast,.toast,.mnav__qr .hqr__card,.mnav__course .course-qr) {
    animation: none !important;
    transition: opacity ${r.duration}ms ${r.easing},
      translate ${r.duration}ms ${r.easing},
      display ${r.duration}ms allow-discrete !important;
  }
  :is(.batch-bar,.artist__batch,.ty-toast,.vip-toast,.toast)[hidden],
  :is(.mnav__qr:not(.is-open) .hqr__card,.mnav__course:not(.is-open) .course-qr) {
    opacity: 0;
    translate: 0 var(--spacing-spacing-xs);
    pointer-events: none;
    interactivity: inert;
  }
  @starting-style {
    :is(.batch-bar,.artist__batch,.ty-toast,.vip-toast,.toast,.mnav__qr .hqr__card,.mnav__course .course-qr) {
      opacity: 0;
      translate: 0 var(--spacing-spacing-xs);
    }
  }
}
@media (prefers-reduced-motion: reduce) {
  :is(.ledger-toggle svg.i,.vh__acts,.cvs-stage,.cvs-bar,.cvs-start,.cvs-stage .cv-bb .cv-mm,.vip-usage__plan,.vip-usage__val,
      .ty-preset-search,.ty-preset-search input,.me-search,.chat__search,.ipchat,.ipchat__composer > .ipchat__tune,
      .vimo__more,.talk,.outline,.fl-tabs__thumb,.hseg__thumb,.cv-tip__b,.tip,.dropdown__arrow,.control__chevron,
      .batch-bar,.artist__batch,.ty-toast,.vip-toast,.toast,.voice-binding .is-entering,.vip-panel,.vip-bar__title > span) {
    transition: none !important;
    animation: none !important;
  }
}`,F=`
@media (prefers-reduced-motion: reduce) {
  .ant-modal-root:has(.lt-pv,.lt-rc) .ant-modal-mask,
  .ant-modal:is(.lt-pv,.lt-rc) { animation-duration: 1ms !important; }
}${oe}
${ne}
/* 使用 :where 限制选择器权重，嵌在大型面板内的普通菜单仍用普通规格。 */
:is(${k}):not(:where(${y})) { border-radius: var(--dropdown-panel-radius, var(--radius-radius-base)) !important; }
:is(${y}) { border-radius: var(--radius-radius-xl) !important; }
:is(${ee}):not(:where(${k}, ${y})) {
  border-radius: calc(2 * var(--radius-radius-base)) !important;
}
:where(${k}, ${y}) :is(${te}), [data-menu-row] { border-radius: var(--radius-radius-m) !important; }
:where(${k}, ${y}) .dropdown__search { border-radius: var(--radius-radius-full) !important; }
:is(${f}) { transition: none !important; animation: none !important; }
:is(${m}, ${p})::backdrop { animation: none !important; transition: none !important; }
/* 原生弹窗在 open 生效的首帧启动，避免等待下一轮扫描时闪现全尺寸面板。 */
@keyframes ty-panel-enter { from { translate: ${R[0].translate}; scale: ${R[0].scale}; } to { translate: 0 0; scale: 1; } }
@keyframes ty-panel-fade { from { opacity: 0; } }
@media (prefers-reduced-motion: no-preference) {
  /* 画布版本预览和还原确认由 Ant 接管卸载，沿用其动画结束事件。 */
  .ant-modal-root:has(.lt-pv,.lt-rc) .ant-modal-mask,
  .ant-modal:is(.lt-pv,.lt-rc) {
    animation-duration: 1ms !important;
    animation-timing-function: ${r.easing} !important;
  }
  .ant-modal-root:has(.lt-pv,.lt-rc) .ant-modal-mask:is(.ant-fade-enter-active,.ant-fade-appear-active),
  .ant-modal:is(.lt-pv,.lt-rc):is(.ant-zoom-enter-active,.ant-zoom-appear-active) {
    animation-duration: ${_.duration}ms !important;
  }
  .ant-modal:is(.lt-pv,.lt-rc):is(.ant-zoom-enter-active,.ant-zoom-appear-active) {
    animation-name: ty-panel-enter, ty-panel-fade !important;
  }
  /* 独立整页弹层：跨文档跳转只动新视图；直接打开则动页面，避免两次淡入。 */
  :root[data-modal-page]::view-transition { background: var(--surface-background); }
  :root[data-modal-page]::view-transition-group(*) { animation-duration: ${_.duration}ms; }
  /* 原页的标题和文字不透过正在淡入的整页弹层。 */
  :root[data-modal-page]::view-transition-old(*) { display: none; }
  :root[data-modal-page="transition"]::view-transition-new(root) {
    mix-blend-mode: normal;
    animation: ${Y};
  }
  :root[data-modal-page=""] body { transform-origin: center 50vh; }
  :root[data-modal-page=""] body,
  dialog[open]:is(${m}):not(:is(${p})) {
    animation: ${Y} !important;
  }
  dialog[open]:is(${m}, ${p})::backdrop {
    animation: ty-panel-fade ${x(_)} !important;
  }
}
:is(${M}) {
  border: var(--dropdown-panel-border) !important;
  box-shadow: var(--shadow-dropdown) !important;
}
${O} {
  box-shadow: var(--shadow-dropdown) !important;
  border: var(--dropdown-menu-border, var(--dropdown-panel-border)) !important;
  background: var(--surface-dropdown-panel) !important;
  -webkit-backdrop-filter: var(--dropdown-backdrop-filter) !important;
  backdrop-filter: var(--dropdown-backdrop-filter) !important;
}
:where(:is(${L}):not(dialog)) { position: relative; }
:is(${L}) {
  isolation: isolate;
  background: var(--modal-panel-background, transparent) !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}
:is(${L})::before {
  content: var(--modal-panel-layer, "");
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: var(--surface-dropdown-panel);
  -webkit-backdrop-filter: var(--dropdown-backdrop-filter);
  backdrop-filter: var(--dropdown-backdrop-filter);
  pointer-events: none;
}`;let $=null;const re=e=>{try{$||($=new CSSStyleSheet,$.replaceSync(F)),e.adoptedStyleSheets.includes($)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,$])}catch{if(e!==document)return;document.head.append(Object.assign(document.createElement("style"),{textContent:F}))}},j=matchMedia("(prefers-reduced-motion: reduce)"),h=new WeakMap,ie=e=>{if(e.hidden||e.matches("dialog:not([open]),[popover]:not(:popover-open)")||!e.isConnected||!e.getClientRects().length)return!1;const t=getComputedStyle(e);return t.display!=="none"&&t.visibility!=="hidden"&&t.pointerEvents!=="none"},z=e=>{const t=e.dataset.side||e.dataset.placement;if(/^(top|above)(-|$)/.test(t))return!0;if(/^(bottom|below)(-|$)/.test(t))return!1;if(e.classList.contains("is-up"))return!0},se=e=>{const t=e.getRootNode(),o=e.parentElement||t.host,i=o?.matches(".skp-dropdown, [popover]")&&!o.matches(f),a=z(e)??(i?z(o):void 0);if(a!==void 0)return a;const n=e.getBoundingClientRect(),s=g.get(e)?.anchor||Q(e,t);if(s?.getClientRects().length){const c=s.getBoundingClientRect();if(n.bottom<=c.top+1)return!0;if(n.top>=c.bottom-1)return!1}if(!o||o===document.body||o.matches(f))return!1;const d=o.getBoundingClientRect();return z(o)??n.bottom<=d.top+d.height/2},E=new WeakMap,N=(e,t)=>{if(j.matches)return;const o=e.matches(p),i=e.matches(m);if(i&&!o&&e.matches("dialog[open]"))return;E.get(e)?.forEach(s=>s.cancel());const a=[],n=o||i?_:ae;if(t||a.push(e.animate([{opacity:0},{opacity:1}],n)),!o){const s=i?R:[{translate:se(e)?"0 4px":"0 -4px",scale:.98},{translate:"0 0",scale:1}];a.push(e.animate(s,{...n,composite:"add"}))}E.set(e,a)},de="button, [role='button'], [role='combobox'], [aria-haspopup], summary";let v=null;const A=e=>{const t=e.composedPath().find(o=>o instanceof Element&&o.matches(de));v=t?{el:t,at:performance.now()}:null};document.addEventListener("pointerdown",A,{capture:!0,passive:!0}),document.addEventListener("click",A,{capture:!0,passive:!0}),document.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&A(e)},{capture:!0,passive:!0});const C=new WeakMap,K=e=>{C.has(e)&&(e.style.translate=C.get(e),C.delete(e))},Q=(e,t)=>{const o=e.id&&CSS.escape(e.id);return o&&t.querySelector(`[aria-controls~="${o}"], [popovertarget="${o}"]`)||(!v||performance.now()-v.at>1e3||!v.el.isConnected||e.contains(v.el)?null:v.el)},g=new WeakMap,H=e=>e.style.cssText.replace(/(^|;)\s*translate:[^;]*;?/,"$1"),B=e=>{const t=g.get(e);!t||!t.anchor.isConnected||(K(e),ce(e,t.anchor),t.pos=H(e))},pe=(e,t)=>{if(e.matches(m)||e.matches(p))return;const o=Q(e,t);o&&(g.set(e,{anchor:o,pos:""}),B(e),requestAnimationFrame(()=>{h.get(e)&&B(e)}))},ce=(e,t)=>{const o=parseFloat(getComputedStyle(e).getPropertyValue("--dropdown-gap"))||8,i=e.getAnimations().filter(l=>l.playState==="running"&&!l.transitionProperty&&!l.animationName),a=i.map(l=>l.currentTime);i.forEach(l=>{l.currentTime=l.effect.getComputedTiming().endTime-1});const n=t.getBoundingClientRect(),s=e.getBoundingClientRect(),d=getComputedStyle(e).translate;i.forEach((l,ve)=>{l.currentTime=a[ve]});let c;if(s.top>=n.bottom-1)c=o-(s.top-n.bottom);else if(s.bottom<=n.top+1)c=n.top-s.bottom-o;else return;if(Math.abs(c)<.5||Math.abs(c)>24-o)return;const[D="0px",q="0px"]=d==="none"?[]:d.split(" ");C.set(e,e.style.translate),e.style.translate=`${D} calc(${q} + ${Math.round(c*10)/10}px)`},I=e=>{E.get(e)?.forEach(t=>t.cancel()),E.delete(e),K(e),g.delete(e),h.delete(e)},U=(e,t,o)=>{re(e);const i=[];for(const a of o)a.isConnected&&a.getRootNode()===e&&a.matches(f)||I(a);o.clear(),e.querySelectorAll(f).forEach(a=>{const n=ie(a);n&&o.add(a),!n&&h.get(a)?I(a):n&&h.get(a)&&g.has(a)&&g.get(a).pos!==H(a)&&B(a),n&&h.get(a)!==!0&&(t||a.matches(m)||a.matches(p))&&i.push(a),h.set(a,n)}),i.forEach(a=>{const n=i.find(s=>s!==a&&s.contains(a));n&&!(n.matches(p)&&a.matches(m))||(a.matches(W)||pe(a,e),N(a,!!n))})},V=new WeakSet,b=(e=document)=>{if(V.has(e))return;V.add(e);const t=new Set;let o=!1;const i=()=>{o=!1,U(e,!0,t)},a=()=>{o||(o=!0,requestAnimationFrame(i))},n=d=>!(d.type==="attributes"&&d.target.matches(".announcement__unit,#ty-releases .ty-release,#ty-releases .ty-release *,#studio .studio__outline,#studio .hseg__tab,#studio .ty-lens,#studio > .hstudio__panel,#studio [data-seg-thumb]")||!t.size&&e===document&&d.target.closest?.("#studio-film .hcomposer")&&document.getElementById("studio")?.tyContour?.applyingTool&&!["open","aria-expanded","data-open","data-state"].includes(d.attributeName)),s=d=>{(t.size||!d.target.closest?.("#studio .hseg,#studio .htools--silver,#studio-film textarea[data-prompt],#ty-releases .ty-release"))&&a()};new MutationObserver(d=>{d.some(n)&&a()}).observe(e,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["class","hidden","style","open","aria-expanded","data-open","data-state"]}),e.addEventListener("toggle",a,!0),["pointerover","pointerout","focusin","focusout"].forEach(d=>e.addEventListener(d,s,{passive:!0})),U(e,!1,t)},G=e=>e.querySelectorAll("*").forEach(t=>{t.shadowRoot&&(b(t.shadowRoot),G(t.shadowRoot))}),le=Element.prototype.attachShadow;Element.prototype.attachShadow=function(e){const t=le.call(this,e);return queueMicrotask(()=>b(t)),t},document.documentElement.hasAttribute("data-modal-page")&&addEventListener("pagereveal",e=>{e.viewTransition&&(document.documentElement.dataset.modalPage="transition")},{once:!0});const J=()=>{b(),G(document)},me=(e,t=e)=>{e.open&&e.close(),t.remove()},ue=e=>e?.remove(),X=new WeakMap;function _e(e){!e||j.matches||(X.get(e)?.cancel(),X.set(e,e.animate([{opacity:.22,translate:"0 var(--spacing-spacing-s)"},{opacity:1,translate:"0 0"}],r)))}const Z=new WeakMap;function he(e,t,o){Z.get(e)?.cancel();const i=e.querySelector("[data-dock]"),a=i?.getBoundingClientRect().width;if(t(),j.matches)return;const n=o?e.querySelector("[data-dock]"):i;if(!n)return;o||(n.inert=!0,e.append(n),e.classList.add("has-dock"));const s=a||n.getBoundingClientRect().width;if(getComputedStyle(n).position==="static"){const q=["minmax(0,1fr) 0px","minmax(0,1fr) "+s+"px"];n.style.width=s+"px",Z.set(e,e.animate({gridTemplateColumns:o?q:q.reverse()},r))}const d=[{opacity:0,translate:"var(--spacing-spacing-s) 0"},{opacity:1,translate:"0 0"}],c=n.animate(o?d:d.reverse(),r),D=()=>{n.parentElement===e&&(o?n.style.removeProperty("width"):(n.remove(),e.classList.remove("has-dock")))};c.onfinish=c.oncancel=D}window.TYDropdownMotion={swap:_e,dockChange:he,SELECTOR:u,MODAL:m,MASK:p,watch:b,play:N,dispose:me,dismiss:ue},(window.TYDropdownMotionQueue||[]).forEach(e=>b(e)),window.TYDropdownMotionQueue={push:e=>b(e)},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",J,{once:!0}):J()})();
