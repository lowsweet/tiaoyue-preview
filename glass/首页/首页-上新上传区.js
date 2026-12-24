export function mountNewsUpload(e,{mode:t,accept:s,onFiles:l,onLibrary:n}){e.classList.add("nt-drop","fl-drop"),e.dataset.media=t,e.innerHTML=`
    <input type="file" hidden>
    <div class="nt-empty fl-drop__empty">
      <span class="upload-folder" aria-hidden="true"><i class="upload-folder__sheet"></i><span class="upload-folder__front">${window.TY.icon("i-arrow-up")}</span></span>
      <div class="fl-drop__acts">
        <button type="button" class="fl-drop__act" data-local>从本地上传</button>
        <i class="fl-drop__sep" aria-hidden="true"></i>
        <button type="button" class="fl-drop__act" data-library>从资产库选择</button>
      </div>
      <p class="fl-drop__note">将文件拖到此处添加</p>
    </div>`;const r=e.querySelector("input"),d=e.querySelector(".nt-empty"),o=e.querySelector("[data-library]");return r.accept=s,o.onclick=()=>n(o),e.onclick=a=>{!d.hidden&&!a.target.closest("input, [data-library], .fl-drop__ready")&&r.click()},r.onchange=()=>{r.files.length&&l([...r.files]),r.value=""},e.ondragover=a=>{a.preventDefault(),e.classList.add("is-over")},e.ondragleave=a=>{e.contains(a.relatedTarget)||e.classList.remove("is-over")},e.ondrop=a=>{a.preventDefault(),e.classList.remove("is-over"),a.dataTransfer.files.length&&l([...a.dataTransfer.files])},r}
