(()=>{const r=window.ACADEMY,s=window.TY?.HOME_TABS;if(!r||!s)return;const c=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),u=Object.values(r.courses||{}),o=e=>`./学院-课程详情.html?id=${encodeURIComponent(e)}`,n=e=>window.TY.icon(e),i={free:["i-gift-fill","免费"],member:["i-crown","会员专享"],team:["i-nav-team-on","团队专享"]},m=e=>{const a=(r.home.categories||[]).find(t=>t.categoryId===e.categoryId)?.categoryName||e.categoryName||"";return a.includes("团队")?"team":a.includes("精选")||a.includes("会员")?"member":a.includes("公开")||a.includes("免费")?"free":e.memberOnly?"member":"free"},g=e=>(e=Number(e)||0,e<1e3?String(e):`${(e/1e3).toFixed(1).replace(/\.0$/,"")}k`),d=(e,a=!1)=>{const t=m(e),_=`<span class="hcard__author"><img src="${c(e.instructorAvatarUrl)}" alt="" loading="lazy" /><span>${c(e.instructorName)}</span></span>`,l=a?"a":"article";return`
      <${l} class="hcard hcard--video ac-course" data-course="${c(e.courseId)}"${a?` href="${o(e.courseId)}"`:""}>
        <div class="hcard__media">
          <img src="${c(e.thumbnailUrl||e.coverUrl)}" alt="" loading="lazy" decoding="async" />
          <ty-tag variant="overlay" class="ac-course__type ac-course__type--${t}">${n(i[t][0])}${i[t][1]}</ty-tag>
          <span class="ac-course__cap"><span class="hcard__title" title="${c(e.title)}">${c(e.title)}</span></span>
          <ty-like-button class="hcard__like" count="${Number(e.likeCount)||0}"${window.ACADEMY_LIKES?.has(e.courseId)?" pressed":""}></ty-like-button>
        </div>
        <div class="hcard__body">
          <div class="ac-course__row">
            ${_}
            <span class="hcard__metrics"><span title="浏览">${n("i-eye")}${g(e.learnerCount)}</span></span>
          </div>
        </div>
      </${l}>`};window.ACADEMY_CARD=d,document.addEventListener("click",e=>{e.target.closest("a.ac-course ty-like-button")&&e.preventDefault()}),document.addEventListener("like-change",e=>{const a=e.target.closest?.("[data-course]")?.dataset.course;a&&window.ACADEMY_LIKES?.set(a,e.detail.pressed)}),(r.home.categories||[]).forEach(e=>{const a=u.filter(t=>t.categoryId===e.categoryId);s[`academy-${e.categoryId}`]={label:e.categoryName,cols:3,items:a,render:t=>d(t),open:t=>{t&&(location.href=o(t.courseId))}}})})();
