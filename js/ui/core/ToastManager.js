// ==================== Toast 提示管理器 ====================
// 这个模块负责在屏幕底部显示短暂的提示消息

const ToastManager = (function() {
  // 获取 HTML 中用于显示 Toast 的元素
  const toastContainer = document.getElementById('toast-container');
  
  // 用于存储定时器的 ID
  let timeoutId = null;
  let lastToastTime = 0;
  const MIN_TOAST_GAP = 500; // 毫秒

  /**
   * 显示一条提示消息
   * @param {string} message - 要显示的文字
   * @param {number} duration - 显示时长（毫秒），默认 2000（2秒）
   */
  function show(message, duration = 2000) {
    const now = Date.now();
    lastToastTime = now;
    // 如果页面中没有 toast 容器，就不执行
    if (!toastContainer) return;
    
    // 如果之前有一个定时器还没结束，先取消它
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    
    // 把消息文字放到容器里
    toastContainer.textContent = message;
    
    // 让容器显示出来（移除 hidden 类）
    toastContainer.classList.remove('hidden');
    
    // 设置一个定时器，在指定时间后自动隐藏
    timeoutId = setTimeout(() => {
      toastContainer.classList.add('hidden');
      timeoutId = null;
    }, duration);
  }

  // 初始化：确保一开始 Toast 是隐藏的
  function init() {
    if (toastContainer) {
      toastContainer.classList.add('hidden');
    }
  }

  // 对外公开两个方法：show 和 init
  return { 
    show: show, 
    init: init 
  };
})();