// ==================== v3.0 天气/季节 UI 管理器 ====================
const WeatherManager = (function() {
  var engine, overlayEl;

  function init(engineInst) {
    engine = engineInst;
    // 【P03】创建天气 overlay（z-index=1，body 背景层，不影响战斗/Modal/Toast）
    overlayEl = document.createElement('div');
    overlayEl.className = 'weather-overlay';
    overlayEl.id = 'weather-overlay';
    document.body.insertBefore(overlayEl, document.body.firstChild);
    applyWeather();
  }

  function applyWeather() {
    if (!engine || !overlayEl) return;
    var world = engine.getState('world');
    var weather = (world && world.weather) || 'clear';
    overlayEl.className = 'weather-overlay';
    if (weather === 'rain') overlayEl.classList.add('weather-rain');
    else if (weather === 'snow') { overlayEl.classList.add('weather-snow'); spawnSnow(); }
    else if (weather === 'fog') overlayEl.classList.add('weather-fog');
    else if (weather === 'storm') overlayEl.classList.add('weather-storm');
    // 晴：no extra class
  }

  function spawnSnow() {
    // 复用 leaf-particle 模式生成飘雪
    var existing = document.querySelectorAll('.snow-particle');
    existing.forEach(function(el) { el.remove(); });
    for (var i = 0; i < 12; i++) {
      var snow = document.createElement('div');
      snow.className = 'snow-particle';
      snow.textContent = '❄';
      snow.style.left = (Math.random() * 100) + '%';
      snow.style.animationDuration = (6 + Math.random() * 8) + 's';
      snow.style.animationDelay = (Math.random() * 5) + 's';
      snow.style.fontSize = (8 + Math.random() * 10) + 'px';
      snow.style.opacity = (0.4 + Math.random() * 0.4);
      document.body.appendChild(snow);
    }
  }

  function removeSnow() {
    var snows = document.querySelectorAll('.snow-particle');
    snows.forEach(function(s) { s.remove(); });
  }

  // 暴露给 SeasonEngine 调用（季节切换时刷新天气）
  function refresh() {
    removeSnow();
    applyWeather();
  }

  return { init: init, refresh: refresh, applyWeather: applyWeather };
})();
