// js/ui/core/ModalManager.js
// 这个文件负责所有弹窗的显示、隐藏，以及底部对话筐

const ModalManager = (function() {
  const overlay = document.getElementById('modal-overlay');
  const container = document.getElementById('modal-container');

  // ========== 修复 P4：统一事件注册/销毁框架 ==========
  var _eventRegistrations = []; // { element, event, handler }

  /**
   * 注册事件并自动追踪，以便在弹窗销毁时统一清理。
   * 用法替代 element.addEventListener(...)：
   *   ModalManager.registerEvent(document.getElementById('btn'), 'click', handler);
   */
  function registerEvent(element, event, handler) {
    if (!element) return;
    element.addEventListener(event, handler);
    _eventRegistrations.push({ element: element, event: event, handler: handler });
  }

  /** 清除所有已追踪的事件监听器 */
  function clearTrackedEvents() {
    for (var i = _eventRegistrations.length - 1; i >= 0; i--) {
      var reg = _eventRegistrations[i];
      if (reg.element) {
        reg.element.removeEventListener(reg.event, reg.handler);
      }
    }
    _eventRegistrations = [];
  }

  // 显示弹窗
  function show(content, title = '') {
    if (!overlay || !container) return;
    // 销毁旧弹窗前清理所有追踪的事件监听器（修复 L7/P4）
    clearTrackedEvents();
    _overlayShownAt = Date.now();  // 记录弹窗打开时间，防止合成 click 误关
    container.classList.remove('battle-modal'); // 清除战斗样式残留
    container.innerHTML = `
      ${title ? `<div class="modal-title">${title}</div>` : ''}
      <div class="modal-content">${content}</div>
    `;
    overlay.classList.remove('hidden');
  }

  // 关闭弹窗
  function hide() {
    if (!overlay) return;
    clearTrackedEvents();
    overlay.classList.add('hidden');
    container.innerHTML = '';
  }

  // 确认弹窗（备用）
  function confirm(message, onConfirm, onCancel) {
    const content = `
      <div style="text-align:center; margin-bottom:20px;">${message}</div>
      <div class="modal-buttons">
        <button class="btn btn-primary" id="modal-confirm">确认</button>
        <button class="btn" id="modal-cancel">取消</button>
      </div>
    `;
    show(content, '提示');
    document.getElementById('modal-confirm')?.addEventListener('click', () => {
      hide();
      if (onConfirm) onConfirm();
    });
    document.getElementById('modal-cancel')?.addEventListener('click', () => {
      hide();
      if (onCancel) onCancel();
    });
  }

  // 初始化：点击遮罩关闭弹窗
  var _overlayShownAt = 0;
  function init() {
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          // 防止移动端合成 click 误关弹窗（弹窗打开后400ms内的遮罩点击忽略）
          if (Date.now() - _overlayShownAt < 400) return;
          const battleContainer = document.getElementById('battle-container');
          if (battleContainer) return;
          hide();
        }
      });
    }
  }

  // ========== 底部对话筐 ==========
  function showDialogueBar(speaker, message, options, onClose) {
     let existing = document.getElementById('dialogue-bar');
     if (existing) existing.remove();
     const bar = document.createElement('div');
     bar.id = 'dialogue-bar';
     bar.className = 'dialogue-bar';
     
     // 生成说话人头像（取名字首字）
     const avatar = generateSpeakerAvatar(speaker);
     
     let optionsHtml = '';
     if (options && options.length > 0) {
       optionsHtml = '<div class="dialogue-options">';
       options.forEach((opt, idx) => {
         let extraClass = '';
         if (opt.cls === 'primary') extraClass = ' dialogue-option-primary';
         else if (opt.cls === 'danger') extraClass = ' dialogue-option-danger';
         else if (opt.cls === 'back') extraClass = ' dialogue-option-back';
         optionsHtml += `<button class="dialogue-option-btn${extraClass}" data-opt-idx="${idx}">${opt.text}</button>`;
       });
       optionsHtml += '</div>';
     }
     
     bar.innerHTML = `
       <div class="dialogue-speaker">
         <span class="dialogue-speaker-avatar">${avatar}</span>
         <span class="dialogue-speaker-name">${speaker}</span>
       </div>
       <div class="dialogue-text">${message}</div>
       ${optionsHtml}
       <div class="dialogue-options"><button id="dialogue-close" class="dialogue-option-back">✕ 离开</button></div>
     `;
     document.body.appendChild(bar);
     
    // 统一的关闭处理：任何退出方式都触发 onClose，但只触发一次
    var _onCloseFired = false;
    function _fireOnClose() {
      if (_onCloseFired) return;
      _onCloseFired = true;
      if (onClose) onClose();
    }
    if (options) {
      var optionBtns = bar.querySelectorAll('.dialogue-option-btn[data-opt-idx]');
      options.forEach(function(opt, idx) {
        var btn = bar.querySelector('.dialogue-option-btn[data-opt-idx="' + idx + '"]');
        if (btn) {
          btn.addEventListener('click', function() {
            _fireOnClose();  // 修复：点击任何对话选项都触发 quest progress
            bar.remove();
            opt.callback();
          });
        }
      });
    }
     document.getElementById('dialogue-close').addEventListener('click', () => {
       _fireOnClose();
       bar.remove();
     });
     
     // 自动滚动到底部
     setTimeout(() => {
       bar.scrollTop = bar.scrollHeight;
     }, 50);
   }
   
   // 生成说话人头像 emoji
   function generateSpeakerAvatar(speaker) {
     const avatars = {
       '老乞丐': '🧓', '顾炎武': '📚', '戚继光': '⚔️', '捕快': '👮',
       '佟湘玉': '💃', '小龙女': '🧝‍♀️', '燕大捕头': '🐉', '李白': '🍷',
       '梦华真人': '👤', '阴阳子': '☯️', '燕行长老': '🕊️',
       '怒目金刚': '😠', '天残子': '💪', '一苇渡江': '🌊',
       '血魂': '🩸', '刀狂': '🔪', '血影行者': '💨',
       '霸王魂': '🛡️', '霸王念': '🔥', '八步赶蝉': '🐛',
       '封魔子': '🔮', '破军': '⚡', '百变行者': '🦎',
       '独孤求败': '🗡️', '逍遥子': '🦋', '星魂': '⭐',
       '扫地的和尚': '🧹', '天池怪侠': '🏔️', '雪谷隐士': '❄️',
       '北地老兵': '🧊', '星火长老': '🔥', '清虚道长': '☁️',
       '道人隐士': '🎋', '天山童姥': '👶', '判官笔': '✒️',
       '日本武士': '🗾', '破戒僧': '🍖', '退役镖师': '🚩',
       '李寻欢': '🍂', '伤重的拳师': '🤕',
       '唐傲天': '🎭', '李莫愁': '💔', '踏雪行者': '👣',
       'default': '👤'
     };
     return avatars[speaker] || avatars['default'];
   }

  // 对外提供的方法
  return {
    show: show,
    hide: hide,
    confirm: confirm,
    init: init,
    showDialogueBar: showDialogueBar,
    // P4：统一事件管理
    registerEvent: registerEvent,
    clearTrackedEvents: clearTrackedEvents
  };
})();