// ==================== DeepSeek API 模块 ====================
const DeepSeekAPI = (function() {
  var API_URL = 'https://api.deepseek.com/chat/completions';
  var enabled = false;
  var apiKey = '';
  var totalTokensUsed = 0;
  var requestCount = 0;

  // 从 localStorage 加载配置
  function loadConfig() {
    try {
      var saved = JSON.parse(localStorage.getItem('ds_api_config') || '{}');
      enabled = saved.enabled || false;
      apiKey = saved.apiKey || '';
      totalTokensUsed = saved.totalTokensUsed || 0;
      requestCount = saved.requestCount || 0;
    } catch(e) {
      enabled = false; apiKey = '';
    }
  }

  function saveConfig() {
    localStorage.setItem('ds_api_config', JSON.stringify({
      enabled: enabled, apiKey: apiKey,
      totalTokensUsed: totalTokensUsed, requestCount: requestCount
    }));
  }

  function setEnabled(val) { enabled = val; saveConfig(); }
  function setApiKey(key) { apiKey = key; saveConfig(); }
  function isEnabled() { return enabled && apiKey.length > 10; }
  function getStats() { return { totalTokensUsed: totalTokensUsed, requestCount: requestCount }; }

  // 核心调用
  function chat(systemPrompt, userMessage, options) {
    if (!isEnabled()) return Promise.resolve(null);
    var opts = options || {};
    var maxTokens = opts.maxTokens || 200;
    var temperature = opts.temperature || 0.8;

    return fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        max_tokens: maxTokens,
        temperature: temperature,
        stream: false
      })
    })
    .then(function(res) {
      if (!res.ok) throw new Error('API error: ' + res.status);
      return res.json();
    })
    .then(function(data) {
      if (data.choices && data.choices[0]) {
        var content = data.choices[0].message.content;
        if (data.usage) {
          totalTokensUsed += data.usage.total_tokens || 0;
          requestCount++;
          saveConfig();
        }
        return content;
      }
      return null;
    })
    .catch(function(err) {
      console.warn('DeepSeek API:', err.message);
      return null;
    });
  }

  // 简短对话（限制 150 tokens）
  function quickChat(systemPrompt, userMessage) {
    return chat(systemPrompt, userMessage, { maxTokens: 150, temperature: 0.9 });
  }

  // 事件生成（限制 300 tokens）
  function generateEvent(context) {
    var system = '你是一个武侠游戏的事件生成器。根据玩家当前的情况，生成一个简短有趣的江湖奇遇。格式：事件描述（1-2句）|选项1描述|选项2描述|选项1结果|选项2结果。用|分隔。纯文本，不要markdown。';
    return chat(system, context, { maxTokens: 300, temperature: 1.0 });
  }

  // 初始化加载
  loadConfig();

  return {
    chat: chat,
    quickChat: quickChat,
    generateEvent: generateEvent,
    setEnabled: setEnabled,
    setApiKey: setApiKey,
    isEnabled: isEnabled,
    getStats: getStats,
  };
})();

window.DeepSeekAPI = DeepSeekAPI;
