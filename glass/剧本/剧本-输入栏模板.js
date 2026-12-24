(()=>{const a=document.currentScript.closest("form"),e=a.classList.contains("ty-chat-composer");a.innerHTML=`
    <div class="composer__body">
      <div class="js-ref-slot" data-modes="adapt novel" hidden>
        <button type="button" class="js-ref-tile" data-attach aria-label="上传剧本"><svg class="i" aria-hidden="true"><use href="#i-plus" /></svg><span data-tile-label>剧本</span></button>
        <div class="js-ref-docs" data-docs hidden></div>
      </div>
      <div class="composer__writing">
        <textarea class="composer__input" rows="4" maxlength="10000" data-input data-prompt placeholder="描述你想创作的剧本，也可以添加小说、剧本或图片。" aria-label="创作想法"></textarea>
        <ul class="composer__media js-att" data-media data-attachments hidden></ul>
        <p class="js-status" role="status" data-status hidden></p>
      </div>
    </div>

    <div class="composer__bar">
      <div class="composer__tools">
        <div class="composer__pop" data-pop data-modes="chat original">
          <button type="button" class="dropdown__trigger dropdown__trigger--toolbar" data-tip="添加文档/图片" aria-label="添加文档/图片" aria-haspopup="menu" popovertarget="upload-menu" data-upload-btn><svg class="i" aria-hidden="true"><use href="#i-add-ref" /></svg></button>
          <div class="dropdown__menu dropdown__menu--actions dropdown__menu--toolbar composer__upload-pop" role="menu" id="upload-menu" popover="auto" data-upload-menu>
            <button type="button" class="dropdown__option" role="menuitem" data-pick="script"><svg class="i dropdown__icon" aria-hidden="true"><use href="#i-doc" /></svg>上传剧本</button>
            <button type="button" class="dropdown__option" role="menuitem" data-pick="novel"><svg class="i dropdown__icon" aria-hidden="true"><use href="#i-book-open" /></svg>上传小说</button>
            <button type="button" class="dropdown__option" role="menuitem" data-pick="other"><svg class="i dropdown__icon" aria-hidden="true"><use href="#i-image" /></svg>其他/图片</button>
          </div>
        </div>
        <button type="button" class="dropdown__trigger dropdown__trigger--toolbar" aria-haspopup="dialog" aria-expanded="false" data-skill-trigger data-modes="chat" ${e?'data-tip="技能" aria-labelledby="script-skill-label"':""}><svg class="i" aria-hidden="true"><use href="#i-skill" /></svg><span data-menu-label ${e?'id="script-skill-label" hidden':""}>技能</span></button>
        <div class="js-type" data-type-picker>
          <button type="button" class="dropdown__trigger dropdown__trigger--toolbar" aria-haspopup="dialog" aria-expanded="false" data-type-trigger><span data-type-label>国内剧本</span><svg class="i dropdown__arrow" aria-hidden="true"><use href="#i-chevron" /></svg></button>
          <div class="js-type__panel dropdown-surface" role="dialog" aria-label="剧本类型" hidden data-type-panel>
            <fieldset class="js-type__group" data-market-group aria-label="剧本市场"><span class="js-type__note" data-market-note hidden>当前类型无需选择市场</span><label class="js-type__opt"><input type="radio" name="js-market" value="domestic" checked /><span><strong>国内剧本</strong><small>全中文，面向国内观众</small></span><svg class="i" aria-hidden="true"><use href="#i-check" /></svg></label><label class="js-type__opt"><input type="radio" name="js-market" value="overseas" /><span><strong>出海剧本（全中文）</strong><small>全中文呈现，剧情和文化元素适配海外观众</small></span><svg class="i" aria-hidden="true"><use href="#i-check" /></svg></label></fieldset>
            <fieldset class="js-type__group" hidden><legend>内容类型</legend>
              <label class="js-type__opt"><input type="radio" name="js-format" value="短剧" checked /><span><strong>短剧</strong><small>通过场景和人物对白推进剧情</small></span><svg class="i" aria-hidden="true"><use href="#i-check" /></svg></label>
              <label class="js-type__opt"><input type="radio" name="js-format" value="解说剧" /><span><strong>解说剧</strong><small>用旁白解说串联剧情和关键画面</small></span><svg class="i" aria-hidden="true"><use href="#i-check" /></svg></label>
              <label class="js-type__opt" hidden><input type="radio" name="js-format" value="海外二创" data-no-market disabled /><span><strong>海外二创</strong><small>将已有剧本改编为适配海外受众的版本</small></span><svg class="i" aria-hidden="true"><use href="#i-check" /></svg></label>
              <label class="js-type__opt" hidden><input type="radio" name="js-format" value="网文创作" data-no-market disabled /><span><strong>网文创作</strong><small>写一个短篇故事</small></span><svg class="i" aria-hidden="true"><use href="#i-check" /></svg></label>
              <label class="js-type__opt" hidden><input type="radio" name="js-format" value="短视频" data-no-market disabled /><span><strong>短视频</strong><small>创作适合短视频的口播或分镜脚本</small></span><svg class="i" aria-hidden="true"><use href="#i-check" /></svg></label>
            </fieldset>
          </div>
        </div>
        <div class="js-ep" data-ep-picker="adapt" data-modes="adapt novel" hidden>
          <button type="button" class="dropdown__trigger dropdown__trigger--toolbar" aria-haspopup="dialog" aria-expanded="false" data-ep-trigger><span>改编目标：参考原文</span><svg class="i dropdown__arrow" aria-hidden="true"><use href="#i-chevron" /></svg></button>
        </div>
        <ty-model-select class="js-model" drop="down" desc="always" data-modes="chat"><select aria-label="模型" data-model>
          <option value="long" data-icon="doc" data-desc="适合通读长篇剧本和梳理大纲" selected>长文本</option>
          <option value="complex" data-icon="network" data-desc="适合剧情推演和故事结构设计">复杂任务</option>
          <option value="doubao" data-icon="chat-bubble" data-desc="对话创作与台词润色">豆包</option>
          <option value="qwen" data-icon="pencil" data-desc="扩写情节与调整文风">千问</option>
          <option value="deepseek" data-icon="search" data-desc="梳理线索与检查逻辑">DeepSeek</option>
        </select></ty-model-select>
        <ty-dropdown appearance="toolbar" trigger-icon="selected" data-modes="chat"><select aria-label="模式" data-run-mode>
          <option value="quick" data-icon="zap" data-desc="适合通用场景，响应快">快速模式</option>
          <option value="expert" data-icon="brain" data-desc="擅长复杂问题，强推理" selected>专家模式</option>
        </select></ty-dropdown>
        <div class="js-topic" data-topic-picker data-modes="original" hidden>
          <button type="button" class="dropdown__trigger dropdown__trigger--toolbar" aria-haspopup="dialog" aria-expanded="false" data-topic-trigger><span>题材看点</span><span class="js-topic__count" data-topic-count hidden></span><svg class="i dropdown__arrow" aria-hidden="true"><use href="#i-chevron" /></svg></button>
        </div>
        <div class="js-ep" data-ep-picker="original" data-modes="original" hidden>
          <button type="button" class="dropdown__trigger dropdown__trigger--toolbar" aria-haspopup="dialog" aria-expanded="false" data-ep-trigger><span data-ep-summary>60集 自动时长</span><svg class="i dropdown__arrow" aria-hidden="true"><use href="#i-chevron" /></svg></button>
        </div>
      </div>
      <div class="composer__actions">
        <button type="button" class="dropdown__trigger dropdown__trigger--toolbar" data-preset aria-haspopup="dialog" data-modes="chat"><svg class="i" aria-hidden="true"><use href="#i-js-prompt" /></svg><span>预设提示词</span></button>
        <label class="js-auto" data-modes="adapt novel" title="关闭时先拆解原文，开启时直接生成剧本正文" hidden><span>一键出本</span><button type="button" class="switch" role="switch" aria-checked="false" aria-label="一键出本" data-one-click><span class="switch__knob"></span></button></label>
        <ty-dropdown appearance="toolbar" align="end" data-target-project><select aria-label="创作空间" data-space data-composer-project>
          <option selected>元兔创作组</option>
          <option>逆袭之路·第一季</option>
          <option>重生千金不好惹</option>
          <option>都市悬疑解说合集</option>
        </select></ty-dropdown>
        <span class="composer__cost" data-modes="adapt novel original" aria-label="预计消耗 4 积分" hidden><svg class="i" aria-hidden="true"><use href="#i-spark" /></svg><span>4</span></span>
        <button type="submit" class="composer__send" aria-label="发送创作需求" title="发送创作需求" data-send disabled><svg class="i" aria-hidden="true"><use href="#i-arrow-up" /></svg></button>
      </div>
    </div>

    <input type="file" multiple hidden data-file />
  `})();
