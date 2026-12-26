import{getPlans as M}from"../会员/plans.js";import{bindUnpacking as K,bindParcelPreview as O,foilAsset as y}from"./首页-拆封.js";const p=window.TyLogin,T=e=>`<svg class="i" aria-hidden="true"><use href="#i-${e}"/></svg>`,I='<img class="perk-qr-image" width="172" height="172" src="../基座/assets/sidebar/course-qr.png?v=2" alt="企业微信二维码">',j="../会员/会员-个人创作会员.html?kind=personal&period=quarter",$=e=>e.toLocaleString("en-US"),g=M("personal","quarter").find(e=>e.tier==="standard"),P=570,C=g.total*3,x={guide:"新人创作礼包",vip:"限时特惠，季度会员，3 个月",qr:"新人专属礼包"},D=599,L="ty-glass-row ty-glass-action",h="perk-primary "+L;function b(){const e=p.loggedIn()&&p.accountId?.();return e?"ty-newcomer-gift-claimed:"+e:null}function q(e){try{return localStorage.getItem(e)==="1"}catch{return null}}const E=()=>window.TY.toast("新人礼包已领取，欢迎回来"),S=()=>window.TY.toast("暂时无法确认礼包状态，请稍后再试","i-alert");function G(){if(p.loggedIn())return k(!0);p.openLogin?p.openLogin({newcomer:!0}):p.enter()}function k(e,a=!1){const o=b(),i=o&&q(o);i===null?e&&S():i?e&&E():w("guide",document.querySelector("ty-header .avatar"),a)}function z(e){return`<div class="unpack-stage">
    <div class="unpack-box">
      <button class="parcel" type="button" aria-label="撕开${x[e]}">
        <span class="unpack-light"></span>
        <span class="unpack-film">
          <img class="parcel-art" src="${y(e)}" alt="" draggable="false">
        </span>
        <canvas class="unpack-strip" width="0" height="0" aria-hidden="true"></canvas>
        <span class="parcel-cue" aria-hidden="true">从这撕开
          <svg viewBox="0 0 56 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 2Q9 30 52 22M41 14L53 22L40 29"/>
          </svg>
        </span>
      </button>
    </div>
    <div class="unpack-invite">
      <button class="${h}" type="button" data-rip>拆开看看</button>
    </div>
  </div>`}function F(e,[a,o,i],s){return`<div class="perk-card-slot">
    <div class="perk-card">
      <div class="perk-water" aria-hidden="true"></div>
      <div class="perk-engraving">
        <span class="parcel-brand" aria-hidden="true"></span>
        <span class="perk-metal perk-inscription">${e}</span>
        <div class="perk-summary">
          <div class="perk-metal perk-value"><span>${a}</span><strong>${o}</strong><span>${i}</span></div>
          ${s?`<p class="perk-metal perk-caption">${s}</p>`:""}
        </div>
      </div>
    </div>
  </div>`}function A({title:e,name:a,value:o,caption:i,benefits:s,actions:t,code:l=""}){const d=s.map(([n,r,c])=>c?`<li><button class="perk-benefit" type="button" ${c==="code"?'data-code aria-expanded="false" aria-controls="perk-code"':"data-prizes"}>
      <span>${n}<small>${r}<span class="perk-link"><span>${c==="code"?"显示二维码":"查看礼包"}</span>${T("chevron-r")}</span></small></span>
    </button></li>`:`<li><span>${n}<small>${r}</small></span></li>`);return`<div class="perk-result" inert>
    <h2 id="perk-title">${e}</h2>
    ${F(a,o,i)}
    <div class="perk-info">
      <div class="perk-details">
        <ul class="perk-prizes">${d.join("")}</ul>
        ${l}
      </div>
      <div class="perk-actions">${t}</div>
    </div>
  </div>`}function Y(){return A({title:"新人创作礼包",name:"创作补给卡",value:["价值",D,"元"],benefits:[["每日赠送创作积分","<b>5</b> 万+ 精品资产一键使用，算力成本再降 <b>30%</b>"],["AI 创作入门课","附赠爆款视频提示词"],["旧梦留声机工作流开源，画布同步开放","导演级 AI + 全能 Agent，一句话成片"]],actions:`<button type="button" class="${h}" data-claim>领取并开始创作</button>`})}function B(){return A({title:"季度会员限时特惠",name:`个人会员 · ${g.name}`,value:["¥",g.price,"/ 季"],caption:`<s>原价 ¥${g.original}</s>立减 ¥${g.original-g.price}`,benefits:[[`最高可得 <b>${$(C+P)}</b> 积分`,`每月到账 <b>${$(g.total)}</b> 积分，季度共 <b>${$(C)}</b> 积分`],["赠送《3 天 AIGC 训练营》","直播教学 + 作业点评","course"],[`企微另领 <b>${P}</b> 积分`,"添加企微领取","code"]],code:`<div id="perk-code" hidden>${I}</div>`,actions:`<a class="${h}" href="${j}">立即开通</a>`})}function H(){const e=["AI 创作基础课","3 天 AIGC 训练营"],a=["爆款提示词模板包","社群 1v1 陪跑"];return A({title:"新人专属礼包",name:"新人权益卡",value:["共",e.length+a.length,"项"],caption:"微信扫码添加企微领取",benefits:[[e.join(" · "),"从认识工具到出图、生成视频、独立完成短片"],[a.join(" · "),"公式与案例拆解 PDF、答疑、方向建议及专属折扣"]],code:I,actions:`<button class="${h}" ${p.loggedIn()?"data-dismiss>我已添加，开始创作":"data-signin>登录领取"}</button>`})}function N(e,a,o){e.setAttribute("aria-modal","true"),e.querySelector("[data-rip]").autofocus=!0,e.show();const i=()=>(e.querySelector("[data-rip]")||e.querySelector("[data-claim]")).focus({preventScroll:!0});document.addEventListener("focusin",s=>{e.open&&!e.contains(s.target)&&i()},{capture:!0,signal:a}),document.addEventListener("keydown",s=>{if(s.key==="Escape")s.preventDefault(),s.stopPropagation(),s.repeat||o();else if(s.key==="Tab"){const t=e.querySelectorAll("button:enabled:not([inert] *)"),l=t[0],d=t[t.length-1];if(s.target!==(s.shiftKey?l:d)&&e.contains(s.target))return;s.preventDefault(),(s.shiftKey?d:l).focus({preventScroll:!0})}},{capture:!0,signal:a})}let m;function w(e,a=document.activeElement,o=!1){if(m?.kind===e||document.querySelector(".ty-account[open]"))return;const i=e==="guide"?b():null;if(m?.close(!1),document.querySelector("dialog[open]"))return;const s=e==="preview",t=document.createElement(s?"section":"dialog");window.TY?.bindControlLight?.(t,".ty-glass-row");const l=new AbortController,{signal:d}=l;function n(c=!0){d.aborted||(l.abort(),m=null,s?(a.removeAttribute("aria-controls"),a.removeAttribute("aria-expanded")):(document.body.removeAttribute("data-ty-perk-open"),t.close()),t.remove(),c&&a?.isConnected&&document.activeElement!==a&&a.focus({preventScroll:!0}))}if(m={kind:e,close:n},s){if(t.id="perk-guide",t.className="perk-preview",a.setAttribute("aria-controls",t.id),a.setAttribute("aria-expanded","true"),t.innerHTML=`<div class="perk-rays" aria-hidden="true"></div>
    <button type="button" aria-haspopup="dialog">
      <span class="mini-slot" aria-hidden="true">
        <span class="mini-parcel"><img class="parcel-art" src="${y("guide")}" alt="" draggable="false"></span>
      </span>
      <span class="perk-preview-copy">
        <strong>新人创作大礼包</strong>
        <span class="perk-preview-value">价值 <b>¥<span>${D}</span></b> 新人专享</span>
        <span class="perk-preview-detail">每日送创作积分 · AI 创作入门课</span>
        <span class="perk-preview-link ${L}">登录领取</span>
      </span>
    </button>`,document.body.append(t),V(t,a,n,d),d.aborted)return;O(t,d),t.querySelector("button").onclick=()=>{n(!1),G()};return}const r={guide:Y,vip:B,qr:H};t.className="ty-perk perk-"+e,t.dataset.wgift=e,t.dataset.phase="sealed",o&&t.setAttribute("data-from-login",""),t.setAttribute("aria-label",x[e]),t.innerHTML=`<button type="button" class="perk-close ${L}" aria-label="关闭" data-dismiss>${T("close")}</button>
    ${r[e]()}
    ${z(e)}`,t.addEventListener("close",()=>n(),{signal:d}),t.addEventListener("click",c=>{const f=c.target;if(f.closest("[data-dismiss]"))return n();if(f===t||f.matches(".unpack-stage"))return e==="guide"&&t.dataset.phase!=="open"?void 0:n();if(f.closest("[data-claim]")){if(t.dataset.phase!=="open")return;if(!i||i!==b())return n();const u=q(i);if(u===null)return n(),S();if(!u)try{localStorage.setItem(i,"1")}catch{return n(),S()}n(),u?E():window.TY.toast("新人创作礼包已领取")}else if(f.closest("[data-signin]"))n(!1),p.enter();else if(f.closest("[data-prizes]"))w("qr",a);else if(f.closest("[data-code]")){const u=t.querySelector("#perk-code"),v=f.closest("[data-code]");u.hidden=!u.hidden,v.setAttribute("aria-expanded",String(!u.hidden)),v.querySelector(".perk-link span").textContent=u.hidden?"显示二维码":"收起二维码",u.hidden||u.scrollIntoView({block:"nearest",behavior:"instant"})}},{signal:d}),document.body.append(t),o?N(t,d,n):t.showModal(),document.body.dataset.tyPerkOpen=o?"guide":"",K(t,d)}function V(e,a,o,i){const s=n=>e.contains(n)||a.contains(n);let t;function l(){clearTimeout(t),e.removeAttribute("data-closing")}function d(){clearTimeout(t),t=setTimeout(()=>{if(!(e.contains(document.activeElement)||a.matches(":focus-visible"))){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return o(!1);e.setAttribute("data-closing",""),t=setTimeout(()=>o(!1),230)}},70)}i.addEventListener("abort",l,{once:!0});for(const n of[e,a])n.addEventListener("pointerenter",l,{signal:i}),n.addEventListener("pointerleave",d,{signal:i});window.addEventListener("resize",()=>{a.offsetWidth||o(!1)},{signal:i});for(const n of["pointerdown","focusin"])document.addEventListener(n,r=>{s(r.target)||o(!1)},{capture:!0,signal:i});document.addEventListener("keydown",n=>{n.key==="Escape"?(n.preventDefault(),o(e.contains(document.activeElement))):n.key==="Tab"&&!n.shiftKey&&n.target===a?(n.preventDefault(),e.querySelector("button").focus({preventScroll:!0})):n.key==="Tab"&&n.shiftKey&&e.contains(n.target)&&(n.preventDefault(),a.focus({preventScroll:!0}))},{signal:i})}function U(){const e=document.querySelector("ty-header");let a,o,i=!1;function s(){clearTimeout(a),a=null}function t(r){!p.loggedIn()&&r?.getBoundingClientRect().width&&w("preview",r)}e.addEventListener("pointermove",r=>{if(r.pointerType==="touch"||m||a)return;const c=r.target.closest("[data-header-login]");c&&(o||(o=new Image,o.src=y("guide"),o.decode().catch(()=>{o=null})),a=setTimeout(()=>{a=null,c.matches(":hover")&&!m&&t(c)},175))},{passive:!0}),e.addEventListener("pointerout",r=>{const c=r.target.closest("[data-header-login]");!c||c.contains(r.relatedTarget)||s()}),document.addEventListener("keydown",r=>{r.key==="Tab"&&(i=!0,requestAnimationFrame(()=>{i=!1}))},{capture:!0}),e.addEventListener("focusin",r=>{i&&r.target.matches("[data-header-login]")&&t(r.target)}),e.addEventListener("click",r=>{r.target.closest("[data-header-login]")&&(s(),m?.close(!1))});let l=p.loggedIn();const d=document.documentElement.dataset.welcomeLogin==="1";delete document.documentElement.dataset.welcomeLogin;const n=()=>{document.body.dataset.tyPerkOpen==="pending"&&delete document.body.dataset.tyPerkOpen};document.addEventListener("ty-login-change",()=>{const r=l;if(l=p.loggedIn(),r===l||(m?.close(!1),n(),!l))return;const c=document.querySelector("#ty-signin[open]"),f=!!c?.hasAttribute("data-newcomer");if(window.top!==window&&!f)return;if(!c)return k(!1);const u=b();if(u&&q(u)===!1){document.body.dataset.tyPerkOpen="pending";const v=new Image;v.src=y("guide"),v.decode().catch(()=>{})}c.addEventListener("close",()=>{const v=document.body.dataset.tyPerkOpen==="pending";p.loggedIn()&&u===b()&&!document.querySelector("dialog[open]")&&(k(f,v),v&&!m&&e.querySelector(".avatar")?.focus({preventScroll:!0})),n()},{once:!0})}),l&&d&&window.top===window&&k(!1),window.addEventListener("storage",r=>{m?.kind==="guide"&&r.key===b()&&r.newValue==="1"&&(m.close(),E())}),window.TyWelcome={open(r,c){r==="preview"&&t(c||e.querySelector("[data-header-login]")),r==="guide"&&G(),(r==="vip"||r==="qr")&&w(r,c)}},window.addEventListener("pagehide",()=>{n(),m?.close(!1)})}p&&document.querySelector("ty-header")&&U();
