(()=>{const s=t=>String(t).replace(/[&<>"]/g,p=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[p]),o=t=>`<svg class="i" aria-hidden="true"><use href="#i-${t}"/></svg>`;window.TYPromptCard=(t,{marketing:p=!1,liked:l=!1}={})=>{const e=s(t.id),a=s(t.name),c=`<p>${s(t.prompt)}</p>`;return p?`<article class="cvs-pz cvs-pz--txt ty-preset-card">
        <div class="cvs-pz__txt">
          <b>${a}</b>
          <button type="button" class="ty-preset-apply" aria-label="使用${a}"><span>${s(t.prompt)}</span></button>
          <ty-like-button size="small" icon-only plain ${l?"pressed":""}></ty-like-button>
          <button type="button" class="cvs-pz__use" data-prompt-add="${e}">使用</button>
          <button type="button" class="modal__close" data-more aria-label="${a}的更多操作" aria-haspopup="true">${o("more")}</button>
        </div>
      </article>`:`<article class="cvs-pz cvs-pz--txt" data-prompt="${e}" title="${a}">
      <div class="cvs-pz__txt">${c}
        <button type="button" class="cvs-ib cvs-ib--s cvs-pz__eye" data-prompt-view="${e}" aria-label="查看" data-tip="查看">${o("eye")}</button>
        <button type="button" class="cvs-pz__use" data-prompt-add="${e}">添加到画布</button>
      </div><b>${a}</b></article>`}})();
