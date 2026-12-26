import{mountMemberBanner as st}from"../基座/组件/member-banner.js";import{icons as nt}from"../../icons/openai.js";import{cycles as L,getPlans as R,packs as F,customPack as u,modelGroups as ot,modelCredits as it}from"./plans.js?v=12";import{createPlanGlass as rt}from"./plan-glass.js?v=14";import{goldDigits as ct}from"./gold-digits.js?v=21";import{crystal as lt,materials as dt}from"./crystals.js?v=6";const n=t=>document.querySelector(t),y=t=>[...document.querySelectorAll(t)],i=t=>t.toLocaleString("en-US"),v=t=>{const{box:e,content:s}=nt[t];return`<svg class="icon" aria-hidden="true" viewBox="${e}" fill="currentColor">${s}</svg>`};y("[data-icon]").forEach(t=>t.outerHTML=v(t.dataset.icon));const D=document.documentElement,A=new URL(location.href),f=A.searchParams,ut=n("#catalog"),x=matchMedia("(prefers-reduced-motion: reduce)"),j=rt(x,n("dialog"));let $=f.get("kind");if(!["personal","team"].includes($)){try{$=localStorage.getItem("ty-identity")}catch{}$!=="team"&&($="personal")}let m=Object.hasOwn(L,f.get("period"))?f.get("period"):"year",h=f.get("page")==="points-store"||f.get("open")==="points",o=$==="team",p,C=F.findIndex(t=>t.recommended),b=u.min;const H=[];f.delete("theme");let M;const U=()=>{j.setLight(D.dataset.theme==="light"),M?.()};U(),new MutationObserver(U).observe(D,{attributes:!0,attributeFilter:["data-theme"]});const P=n("#exit");P.addEventListener("pointermove",t=>{x.matches||t.pointerType==="touch"||(P.style.setProperty("--shine-x",t.offsetX+"px"),P.style.setProperty("--shine-y",t.offsetY+"px"))}),document.referrer.startsWith(location.origin+"/")&&history.length>1&&(P.onclick=t=>{t.metaKey||t.ctrlKey||t.shiftKey||(t.preventDefault(),history.back())}),st(n(".banner"),{dialog:n("dialog")});function S(t){t.getAnimations().forEach(e=>e.cancel()),x.matches||t.animate([{opacity:.22,transform:"translateY(-6px)"},{opacity:1,transform:"translateY(0)"}],{duration:300,easing:"cubic-bezier(.2,.7,.25,1)"})}function O(t){return!o&&m==="year"?`加赠 <b>${t.rate}%</b> 积分`:`限时赠送<b>${t.promo??t.gift}</b>积分`}function G(t){const e=o?L.year:L[m],s=i(t.total),a=o?"其中加赠":"加赠",r=o||t.base+t.gift===t.total,d=r?` style="--bonus-share:${100*t.gift/t.total}%"`:"",c=o?`加赠 ${t.rate}% · 购买后 365 天有效`:`每 ${e.days} 天续费`;return`<div class="price"><span>¥</span>${i(t.price)}<small>/ ${e.unit}</small>${t.original?`<del>¥${i(t.original)}</del>`:""}</div>
    <p class="bill">${c}</p>
    <button type="button" data-gift aria-haspopup="dialog">
      <span class="sr">${t.name}，查看积分明细，</span>
      <span class="credit-total">
        <strong>${s}</strong><span>${o?"积分":"积分 / 月"}</span>${v("InfoCircle")}
      </span>
      <span class="credit-line${r?" split":""}" aria-hidden="true"${d}>${r?"<i></i>":""}</span>
      <span class="allowance">
        <span class="quantity">${o?"一次性到账":`基础 <strong>${i(t.base)}</strong>`}</span>
        <span class="bonus-quantity">${a} <strong>${i(t.gift)}</strong></span>
      </span>
      <span class="estimate">1 积分 ≈ ¥${t.unitCost}<span>约 ${i(t.images)} 张图</span></span>
    </button>`}function T(t){return"<ul>"+t.map(e=>`<li>${v("CheckLg")}${e}</li>`).join("")+"</ul>"}function Y(t){return T([`${o?"一次到账":"每月赠送"} ${i(t.total)} 积分`,`最多约 ${i(t.images)} 张图片`,`或 ${i(t.seconds)} 秒视频`])}function K(t){if(o||m==="year")return"";const e=R("personal","year").find(a=>a.tier===t.tier),s=e?"连续包年加赠 "+e.rate+"%":t.tier==="trial"?"包年至高加赠 37%":"";return'<div class="year-offer">'+(s?"<button data-year>"+s+" 积分 "+v("ArrowUpRight")+"</button>":"")+"</div>"}function X(t){return`<span class="plan-face" aria-hidden="true"></span>
    <svg class="plan-edge" aria-hidden="true" fill="none"><path/>${t?'<path pathLength="1000"/>':""}</svg>`}function mt(t,e){const s=p[e-1],a=[t.storage+" 云存储空间",o?"不限创作项目数量":t.projects+" 个独立创作项目","作品去水印"],r=o?`<h4>团队协作</h4>${T([t.seats+" 个团队协作席位","成员席位统一管理","积分额度精细化管控","共享资产库，支持跨项目复用"])}`:"";return`<article class="plan cut-card${t.recommended?" recommended":""}${t.accent?" "+t.accent:""}" data-tier="${t.tier}">
    ${X(t.accent==="gold")}
    <div class="plan-title">
      <h2>${t.name}</h2>
      <p class="caption">${t.caption}</p>
      <span class="plan-bonus">${O(t)}</span>
    </div>
    <div class="terms">${G(t)}</div>
    <button class="action${t.accent==="blue"?" primary":""}" data-plan="${e}">${o?"开通":"订阅"}${t.name}</button>
    ${K(t)}
    <h3>${s?`含${s.name}全部权益`:`${t.name}权益`}</h3>
    <h4>${o?"团队创作额度":"每月创作额度"}</h4>
    <div class="capacity">${Y(t)}</div>
    ${T([`${o?"每席位 ":""}${t.tasks} 个任务并行生成`,t.speed+"加速生成通道"])}
    <h4>项目与存储</h4>
    ${T(a)}${r}
  </article>`}function V(){const t=o?L.year:L[m],e=[["每"+t.unit+"费用",a=>"¥"+i(a.price)],[o?"一次性到账":"每月积分权益",a=>i(a.total)],...o?[]:[["每月基础积分",a=>i(a.base)]],[o?"其中限时赠送":m==="month"?"每月加赠（限时）":"每月加赠",a=>"+"+i(a.gift)],...!o&&m==="quarter"?[["限时赠送",a=>i(a.promo)]]:[],["每积分约",a=>"¥"+a.unitCost],["最多生成图片",a=>i(a.images)+" 张"],["最多生成视频",a=>i(a.seconds)+" 秒"],["云存储",a=>a.storage],["并行任务"+(o?" / 席位":""),a=>a.tasks],["独立项目",a=>a.projects??"不限"],["生成通道",a=>a.speed+"加速"],["使用权限",()=>o?"去水印、企业商用":"去水印、个体户商用"]];o&&e.push(["协作席位",a=>a.seats],["团队管理",()=>"管理席位与积分额度"]);const s=e.map(([a,r])=>`<tr><th scope="row">${a}</th>${p.map(d=>`<td>${r(d)}</td>`).join("")}</tr>`).join("");return`<div class="compare" id="comparison" hidden>
    <div class="table-wrap" tabindex="0" role="region" aria-label="套餐权益对比">
      <table>
        <thead><tr><th scope="col">套餐权益对比</th>${p.map((a,r)=>`<th scope="col">${a.name}
          <button data-plan="${r}" aria-label="${o?"开通":"订阅"}${a.name}">¥${i(a.price)} / ${t.unit} ${v("ArrowUpRight")}</button></th>`).join("")}</tr></thead>
        <tbody>${s}</tbody>
      </table>
    </div>
    <p class="hint">图片张数与视频时长分别为预估上限，实际消耗取决于模型与生成参数。</p>
  </div>`}function pt(){const t=o?"会员积分购买后一次性下发，可叠加，有效期见套餐，到期清零":"会员积分购买后按月下发，有效期 30 天，到期重置";return'<div class="grid'+(p.length===3?" three":"")+(o?" team":"")+'">'+p.map(mt).join("")+'</div><p class="hint credit-note">'+v("InfoCircle")+t+"</p>"}function ht(){const t=[[1,"官方资产限时不限"],[2,"模型使用限时不限"],[4,"关注公众号每日登录赠送积分"],[3,o?"企业商用授权":"个体户商用授权"]];return`${o?`<details class="enterprise">
      <summary>企业与机构商务服务</summary>
      <p>面向团队、企业和机构，提供一对一顾问对接、专属 AI 短剧工具支持、品牌定制、优先技术响应和商用通用授权，团队成员席位不限。请联系官方商务顾问了解详情。</p>
    </details>`:""}
    <button id="compare" aria-expanded="false" aria-controls="comparison">查看完整权益对比 ${v("ChevronDownLg")}</button>
    ${V()}
    <section class="common" id="benefits"><h2>所有${o?"团队":""}会员均享</h2>
      ${dt}
      <ul>${t.map(([e,s])=>`<li>${lt(e)}${s}</li>`).join("")}</ul>
    </section>`}const gt={seedance:"jimeng-color",seedream:"jimeng-color",wan:"qwen-color",minimax:"minimax-color",gimage:"openai",nanobanana:"nanobanana-color"};function ft(t){return`<img class="model-logo" data-logo="${t}" alt="" src="./assets/${gt[t]}.svg">`}function $t(){const t=n("#usage-panel"),e=n(".usage-nav"),[s,a]=e.children,r=()=>{const c=t.scrollWidth-t.clientWidth;e.hidden=c<=1,s.disabled=t.scrollLeft<=1,a.disabled=t.scrollLeft>=c-1},d=new ResizeObserver(r);d.observe(t),d.observe(t.querySelector("table")),t.addEventListener("scroll",r,{passive:!0});for(const c of[s,a])c.onclick=()=>{const l=t.querySelector("thead th:nth-child(2)").getBoundingClientRect().width;t.scrollBy({left:c===s?-l:l,behavior:x.matches?"auto":"smooth"})}}$t();function yt(t){const e=n("#model-usage"),s=e.hidden;if(e.hidden=o||h,e.hidden)return;const a=n(".usage-head .period");_(a,m,t&&!s);const r=n("#usage-panel table"),d=p.map((l,g)=>`<th scope="col">${l.name}
    <small>${i(it[m][g])} 积分/月</small></th>`).join(""),c=ot.map(l=>`<tbody>
    <tr><th scope="rowgroup" colspan="${p.length+1}"><span>${v(l.icon)}${l.title}<small>含参数</small></span></th></tr>
    ${l.rows.map(g=>`<tr>
      <th scope="row"><div>${ft(g.logo)}<span>${g.name}</span>${g.spec?`<small>${g.spec}</small>`:""}</div></th>
      ${g[m].map(k=>`<td>${i(k)} <small>${l.unit}</small></td>`).join("")}
    </tr>`).join("")}
  </tbody>`).join("");r.style.setProperty("--tiers",p.length),r.innerHTML=`<thead><tr><th scope="col">模型<small>每月可生成时长 / 张数</small></th>${d}</tr></thead>${c}`,n("#usage-panel").scrollLeft=0,t&&S(r)}function bt(){return`<section class="store">
    <div class="store-heading"><h2>通用积分</h2><p>全模型可用 · 到账后 365 天内有效</p></div>
    <div class="packs">${F.map((t,e)=>`<button class="pack cut-card" data-pack="${e}">
      ${X(!0)}
      <span class="plan-bonus${t.name==="原价"?" regular":""}">${v("CheckLg")}${t.name}</span>
      <span class="pack-qty"><strong>${i(t.qty)}</strong> 积分包</span>
      <span class="pack-price"><b>¥${i(t.price)}</b>
        <small>¥${(t.price/t.qty).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:3})} / 积分</small></span>
    </button>`).join("")}</div>
    <div class="custom">
      <span class="charge-aura" aria-hidden="true"></span>
      <label><input type="radio" name="custom"> 自定义充值</label>
      <span class="amount-entry">
        <input type="number" aria-label="自定义积分数量" aria-describedby="custom-rule" inputmode="numeric"
          min="${u.min}" max="${u.max}" step="1" value="${Number.isFinite(b)?b:""}">
        <span class="amount-motion" aria-hidden="true">
          <canvas class="gold-digits" hidden></canvas>
          <canvas class="gold-glint" hidden></canvas>
        </span>
        <i aria-hidden="true"></i>
      </span> 积分
      <small id="custom-rule">¥${(u.cents/100).toFixed(2)} / 积分，${i(u.min)} 至 ${i(u.max)} 积分</small>
      <div class="credit-slider">
        <input type="range" aria-label="调整自定义积分数量" aria-describedby="custom-rule" min="${u.min}" max="${u.max}" step="1" value="${Number.isFinite(b)?b:u.min}">
        <span class="credit-track" aria-hidden="true"><i></i></span>
      </div>
    </div>
    <p id="summary" role="status"></p>
    <button id="buy" class="action gold-action"></button>
    <p class="hint">充值积分不可转赠、提现或兑换人民币，购买后不支持退款。</p>
  </section>`}function W(){return F[C]??{qty:b,price:b*u.cents/100}}const z=t=>C<0?t.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}):i(t);function w(t){C=t;const e=W(),s=Number.isSafeInteger(e.qty)&&e.qty>=u.min&&e.qty<=u.max,a=t<0?n(".custom"):n('[data-pack="'+t+'"]');a.classList.contains("gold")||(y("[data-pack]").forEach((d,c)=>d.setAttribute("aria-pressed",t===c)),n(".store .gold")?.classList.remove("gold"),a.classList.add("gold"),j.attach(a)),n(".custom input[type=radio]").checked=C===-1,n(".custom input[type=number]").setAttribute("aria-invalid",!s),n("#summary").textContent=s?`充值至${o?"团队":"个人"}账户 · ${i(e.qty)} 积分`:`请输入 ${i(u.min)} 至 ${i(u.max)} 之间的整数积分`;const r=n("#buy");if(r.disabled=!s,s){let d=r.querySelector(".pay-amount");d||(d=document.createElement("span"),d.className="pay-amount",r.replaceChildren("支付 ¥",d)),d.textContent=z(e.price)}else r.style.removeProperty("--shine"),r.textContent="确认充值"}const Q=new Map,J=n(".period"),Z=t=>[...t.querySelectorAll("button:not([hidden])")];function _(t,e,s){const a=Z(t);a.forEach(r=>{const d=(r.dataset.cycle||r.dataset.usageCycle)===e;r.setAttribute("aria-selected",d),r.tabIndex=d?0:-1}),t.toggleAttribute("data-move",s),t.style.setProperty("--seg-count",a.length),t.style.setProperty("--seg-index",a.findIndex(r=>r.tabIndex===0))}y(".period").forEach(t=>t.addEventListener("keydown",e=>{const s=Z(t),a=s.indexOf(e.target);if(a<0)return;const r={ArrowLeft:(a+s.length-1)%s.length,ArrowRight:(a+1)%s.length,Home:0,End:s.length-1}[e.key];r!==void 0&&(e.preventDefault(),s[r].focus({preventScroll:!0}),s[r].click())}));function I(t=!0){const e=n(".grid"),s=e?.className;e&&Q.set(s,e.scrollLeft);const a=e&&!n("#comparison").hidden,r=o!==($==="team");o=$==="team",p=R($,m);const d=h?"points":o?"year":m;if(n(".kinds").classList.toggle("is-team",o),y("[data-kind]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.kind===$)),n("[data-cycle=year]").textContent=o?"年度套餐":"连续包年",y("[data-cycle=month],[data-cycle=quarter]").forEach(c=>c.hidden=o),_(J,d,t&&!r),r&&S(J),!r&&!h&&e?.children.length===p.length)y(".plan").forEach((c,l)=>{const g=c.querySelector(".terms");c.querySelector(".plan-bonus").innerHTML=O(p[l]);const k=c.querySelector("[data-plan]");c.querySelector(".year-offer")?.remove(),k.insertAdjacentHTML("afterend",K(p[l])),g.innerHTML=G(p[l]),c.querySelector(".capacity").innerHTML=Y(p[l]),S(g)}),n("#comparison").outerHTML=V();else{if(n("#packages").innerHTML=h?bt():pt(),M=void 0,j.observePlans(y(".cut-card")),n("#extras").innerHTML=h?"":ht(),h){w(C);const c=n(".custom input[type=number]"),l=n(".custom input[type=range]"),g=n(".custom");M=ct(c,x);const k=at=>{const N=(l.valueAsNumber-u.min)/(u.max-u.min);l.parentElement.style.setProperty("--progress",100*N+"%"),l.setAttribute("aria-valuetext",i(l.valueAsNumber)+" 积分");const B=c.value&&c.validity.valid?Math.sqrt(N):0;g.style.setProperty("--amount-power",B.toFixed(4)),M(B,at)};k(),c.oninput=()=>{b=c.valueAsNumber,l.value=Number.isFinite(b)?b:u.min,w(-1),k("input")},l.oninput=()=>{c.value=l.value,b=l.valueAsNumber,w(-1),k("slider")},c.onfocus=()=>w(-1),n(".custom").onclick=()=>w(-1)}else{const c=n(".grid");c.scrollLeft=Q.get(c.className)??0,j.attach(c.querySelector(".gold"))}t&&S(n(h?".store":".grid"))}yt(t),!h&&a&&(n("#comparison").hidden=!1,n("#compare").setAttribute("aria-expanded","true"),n("#compare").firstChild.textContent="收起权益对比 "),t&&(f.set("kind",$),f.set("period",m),f.delete("open"),h?f.set("page","points-store"):f.delete("page"),(o||h)&&A.hash==="#model-usage"&&(A.hash=""),history.replaceState(null,"",A))}y("[data-kind],[data-cycle]").forEach(t=>t.onclick=()=>{t.matches("[aria-pressed=true], [aria-selected=true]")||(t.dataset.kind?$=t.dataset.kind:(h=t.dataset.cycle==="points",!h&&!o&&(m=t.dataset.cycle)),I())}),y("[data-usage-cycle]").forEach(t=>t.onclick=()=>{if(m===t.dataset.usageCycle)return;const e=t.parentElement,s=e.getBoundingClientRect().top;m=t.dataset.usageCycle,I(),window.scrollBy(0,Math.round(e.getBoundingClientRect().top-s))}),I(!1),A.hash==="#model-usage"&&!h&&!o&&n("#model-usage").scrollIntoView();let tt=0;document.addEventListener("pointermove",t=>{const e=t.target.closest(".action:enabled");!e||x.matches||t.pointerType==="touch"||(cancelAnimationFrame(tt),tt=requestAnimationFrame(()=>{if(e.disabled||!e.matches(":hover")||x.matches)return;const{left:s,width:a}=e.getBoundingClientRect();a&&e.style.setProperty("--shine",(t.clientX-s)*100/a+"%")}))},{passive:!0}),document.addEventListener("pointerout",t=>{const e=t.target.closest(".action");e&&!e.contains(t.relatedTarget)&&e.style.removeProperty("--shine")});const q=n("dialog");function E(t,e){n("#dialog-title").textContent=t,n("#dialog-body").innerHTML=e,q.open?n("dialog form button").focus():q.showModal()}q.addEventListener("click",t=>{if(t.target!==q)return;const e=q.getBoundingClientRect();(t.clientX<e.x||t.clientX>e.right||t.clientY<e.y||t.clientY>e.bottom)&&q.close()});function et(t,e,s,a){const r=o?"团队":"个人";E("确认订单",`<h3>${r}账户 · ${t}</h3>
    <div class="due">¥${i(e)}</div><p>${s}</p><p>${a}</p>
    <p class="simulation">仅限本地演示，不会扣款或变更账户权益。</p>
    <button class="action primary" id="confirm">模拟支付</button>`),n("#confirm").onclick=()=>{H.unshift({name:t,amount:e,account:r}),E("模拟支付完成",`<p>${r}账户 · ${t}，¥${i(e)}。</p><p>本次演示订单可在页面右上角查看，刷新后清除。</p>
      <button class="action" id="finish">完成</button>`),n("#finish").onclick=()=>q.close()}}ut.onclick=t=>{const e=t.target.closest("button");if(!(!e||e.disabled)){if(e.hasAttribute("data-gift")){const s=e.closest(".plan").dataset.tier;vt(p.find(a=>a.tier===s))}else if(e.hasAttribute("data-year")){const s=e.closest(".plan").dataset.tier;n("[data-cycle=year]").click();const a=n(`.plan[data-tier="${s}"]`)||n(".plan.recommended");a.querySelector(".action").focus({preventScroll:!0}),a.scrollIntoView({block:"nearest",inline:"center",behavior:x.matches?"auto":"smooth"})}else if(e.id==="compare"){const s=n("#comparison");s.hidden=!s.hidden,e.setAttribute("aria-expanded",!s.hidden),e.firstChild.textContent=s.hidden?"查看完整权益对比 ":"收起权益对比 ",s.hidden||(S(s),e.scrollIntoView({block:"start",behavior:x.matches?"auto":"smooth"}))}else if(e.hasAttribute("data-pack"))w(+e.dataset.pack);else if(e.id==="buy"){const s=W();et("积分充值",z(s.price),i(s.qty)+" 通用积分","一次性到账，有效期 365 天。")}else if(e.hasAttribute("data-plan")){const s=p[+e.dataset.plan],a=L[m];et(s.name+" · "+(o?"年度套餐":a.label),s.price,`${o?"一次性到账":"每月发放"} ${i(s.total)} 积分。`,o?"购买后 365 天有效，不自动续费。":`每 ${a.days} 天自动续费，积分自到账起 30 天内有效。`)}}},n("#orders").onclick=()=>E("订单与发票",H.length?H.map(t=>`<div class="record"><span>${t.account} · ${t.name}</span><b>¥${i(t.amount)}</b></div>`).join("")+"<p>演示订单仅保留至页面刷新，不支持开票。</p>":"<p>暂无演示订单</p><p>模拟支付后可以在这里查看订单。本地预览不连接正式账户和开票服务。</p>");function vt(t){const e=o?"团队年付":L[m].label,s=o?`一次性到账 ${i(t.total)} 积分，其中已包含限时赠送的 ${i(t.gift)} 积分。`:`每月基础积分 ${i(t.base)}，每月加赠 ${i(t.gift)} 积分。`,a=t.promo?`限时赠送 ${i(t.promo)} 积分。各项活动数值分别展示，每月积分权益为 ${i(t.total)} 积分，请以正式订单为准。`:o?"团队共享使用，购买后 365 天内有效。":`每月共 ${i(t.total)} 积分，到账后 30 天内有效。`;E(`${t.name} · ${e}`,`<h3>${t.rate?"加赠 "+t.rate+"% 积分":"积分明细"}</h3>
    <p>${s}</p><p>${a}</p><p>1 积分约 ¥${t.unitCost}。最多约生成 ${i(t.images)} 张图片，或 ${i(t.seconds)} 秒视频，实际用量因模型和参数而异。</p>`)}y("[data-notice]").forEach(t=>t.onclick=()=>E(t.dataset.notice,t.dataset.notice==="自动续费规则"?n("#renewal p").outerHTML:"<p>会员积分用于站内创作，不可提现或转赠。个人积分按月发放，团队积分一次性到账。具体权益请查看套餐对比。</p>"));
