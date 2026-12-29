/* 首页配色：由四个参数推导出全部主题色，并应用访客自选的色相与深浅色。
 *
 * 在 <head> 中同步加载，首次绘制前就套用访客的选择，避免闪一下默认颜色。
 * 换默认参数：在 _demo/home.html 拖动滑轴，记下参数填到下面的 PARAMS，再运行
 *   node _demo/palette.js && python3 _demo/build.py
 */
(function (root) {
  'use strict';

  var PARAMS = {
    hue: 150,      // 色相：小 = 偏黄，大 = 偏绿
    chroma: 0.095, // 鲜艳度：0 为灰
    light: 0.48,   // 首屏底色的明度
    gap: 11        // 首屏内容到 Expertise 的距离（rem）
  };

  // 色相可调范围（偏黄绿 → 偏绿），访客滑轴与 demo 调参面板共用
  var HUE_RANGE = [95, 150];

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  /* --- OKLCH → sRGB ------------------------------------------------------ */
  function linear(L, chroma, hue) {
    var a = chroma * Math.cos(hue * Math.PI / 180);
    var b = chroma * Math.sin(hue * Math.PI / 180);
    var l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    var m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    var s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
    ];
  }

  function displayable(channels) {
    return channels.every(function (v) { return v > -0.0005 && v < 1.0005; });
  }

  // 屏幕显示不了的颜色只降低鲜艳度，保持色相与明度，文字对比度不受影响
  function rgb(color) {
    var channels = linear(color[0], color[1], color[2]);
    if (!displayable(channels)) {
      var low = 0;
      var high = color[1];
      for (var i = 0; i < 12; i++) {
        var middle = (low + high) / 2;
        if (displayable(linear(color[0], middle, color[2]))) low = middle; else high = middle;
      }
      channels = linear(color[0], low, color[2]);
    }
    return channels.map(function (v) {
      v = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
      return Math.round(255 * clamp(v, 0, 1));
    });
  }

  function hex(color) {
    return '#' + rgb(color).map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  }

  function contrast(first, second) {
    var values = [first, second].map(function (channels) {
      return channels.reduce(function (sum, v, i) {
        v /= 255;
        v = v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        return sum + v * [0.2126, 0.7152, 0.0722][i];
      }, 0) + 0.05;
    }).sort(function (x, y) { return y - x; });
    return values[0] / values[1];
  }

  /* --- 渐变色标 ---------------------------------------------------------- */
  function percent(t) {
    return +(100 * t).toFixed(1) + '%';
  }

  // lift：中段补的鲜艳度，避免发灰
  function gradient(from, to, ease, steps, lift) {
    var stops = [];
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var color = from.map(function (v, k) { return v + (to[k] - v) * ease(t); });
      color[1] += lift * Math.pow(Math.sin(Math.PI * t), 2);
      stops.push(hex(color) + ' ' + percent(t));
    }
    return 'linear-gradient(180deg, ' + stops.join(', ') + ')';
  }

  function glowStops(color) {
    var stops = [];
    for (var i = 0; i <= 6; i++) {
      var alpha = +(0.5 + 0.5 * Math.cos(Math.PI * i / 6)).toFixed(2);
      stops.push('rgba(' + rgb(color).join(', ') + ', ' + alpha + ') ' + percent(i / 6));
    }
    return stops.join(', ');
  }

  function fades(hero, glow, end, page, lift) {
    return {
      '--hero-bg': hex(hero),
      '--hero-glow': glowStops(glow),
      '--fade-hero': gradient(hero, end, function (t) { return t * t * (3 - 2 * t); }, 16, lift),
      '--fade-page': gradient(end, page, function (t) { return 1 - Math.pow(1 - t, 2.2); }, 10, 0),
      '--color-bg': hex(page)
    };
  }

  /* --- 由参数推导整套颜色 ------------------------------------------------ */
  function build(params) {
    var h = params.hue;
    var c = params.chroma;
    var l = params.light;
    var tint = c / 0.085; // 中性色带多少绿意
    function neutral(light, chroma) { return hex([light, chroma * clamp(tint, 0.2, 1.4), h - 4]); }

    var hero = [l, c, h];
    var glow = [l + 0.1, c * 1.15, h - 2];
    var soft = [0.95, 0.024, h - 4];

    var light = fades(hero, glow, [0.895, clamp(c * 0.6, 0.008, 0.06), h - 2],
      [0.96, clamp(c * 0.18, 0.003, 0.018), h - 6], c * 0.25);
    Object.assign(light, {
      '--color-bg-subtle': neutral(0.988, 0.006),
      '--color-surface': neutral(0.935, 0.014),
      '--color-text': neutral(0.235, 0.026),
      '--color-text-secondary': neutral(0.42, 0.03),
      '--color-text-tertiary': neutral(0.5, 0.03),
      '--color-accent': hex([0.47, clamp(c * 1.3, 0.05, 0.13), h]),
      '--color-border': neutral(0.88, 0.022),
      '--color-border-hover': neutral(0.74, 0.04),
      '--tint-olive': hex([0.47, clamp(c * 1.3, 0.05, 0.13), h]),
      '--hero-ink': hex([0.985, 0.01, h - 4]),
      '--hero-soft': hex(soft),
      '--hero-accent': hex([0.905, clamp(c * 1.5, 0.06, 0.16), h - 6]),
      '--hero-accent-hover': hex([0.95, clamp(c, 0.04, 0.1), h - 6]),
      '--hero-on-accent': hex([0.23, 0.035, h]),
      '--tone-olive': hex([0.47, clamp(c * 1.1, 0.03, 0.12), h]),
      '--home-gap': params.gap + 'rem'
    });

    var dark = fades([l * 0.7, c * 0.65, h], [l * 0.7 + 0.13, c * 0.9, h - 2],
      [0.235, clamp(c * 0.25, 0.005, 0.03), h - 2], [0.205, clamp(c * 0.18, 0.004, 0.022), h - 4], 0);
    Object.assign(dark, {
      '--color-bg-subtle': neutral(0.25, 0.02),
      '--color-surface': neutral(0.3, 0.026),
      '--color-text': neutral(0.945, 0.013),
      '--color-text-secondary': neutral(0.79, 0.026),
      '--color-text-tertiary': neutral(0.67, 0.032),
      '--color-accent': hex([0.85, clamp(c * 1.4, 0.05, 0.14), h - 4]),
      '--color-border': neutral(0.33, 0.028),
      '--color-border-hover': neutral(0.48, 0.045),
      '--tint-olive': hex([0.85, clamp(c * 1.4, 0.05, 0.14), h - 4])
    });

    // 首屏正文处的底色会混入少量光晕
    var behindText = rgb([l + 0.025, c, h]);
    return { light: light, dark: dark, contrast: contrast(rgb(soft), behindText) };
  }

  // 色相滑轴的轨道
  function track() {
    var stops = [];
    for (var i = 0; i <= 8; i++) {
      stops.push(hex([0.78, 0.13, HUE_RANGE[0] + (HUE_RANGE[1] - HUE_RANGE[0]) * i / 8]));
    }
    return 'linear-gradient(90deg, ' + stops.join(', ') + ')';
  }

  var api = root.homePalette = { params: PARAMS, hueRange: HUE_RANGE, build: build, track: track };
  if (typeof document === 'undefined') return;

  /* --- 访客偏好：保存在浏览器本地；没有选过时用默认色相，深浅色跟随系统 ---- */
  var html = document.documentElement;
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  var style = document.head.appendChild(document.createElement('style'));
  var tuned = false;
  var hue = load('home-hue');
  var theme = load('home-theme');

  // 隐私模式等情况下本地存储可能不可用，此时选择只在当前页面有效
  function load(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
  }

  function save(key, value) {
    try {
      if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value);
    } catch (error) { /* 忽略 */ }
  }

  function rules(values) {
    return '{' + Object.keys(values).map(function (key) { return key + ':' + values[key]; }).join(';') + '}';
  }

  function paint() {
    if (hue === null && !tuned) {
      style.textContent = ''; // 默认颜色已在样式表里
    } else {
      var themes = build(Object.assign({}, PARAMS, { hue: api.hue() }));
      style.textContent = '.home-root.home-root' + rules(themes.light) +
        '@media (prefers-color-scheme: dark){.home-root.home-root:not([data-theme=light])' + rules(themes.dark) + '}' +
        '.home-root.home-root[data-theme=dark]' + rules(themes.dark);
    }
    if (theme) html.setAttribute('data-theme', theme); else html.removeAttribute('data-theme');
    document.dispatchEvent(new Event('home:palette'));
  }

  api.hue = function () { return hue === null ? PARAMS.hue : hue; };
  api.isCustomHue = function () { return hue !== null; };
  api.isDark = function () { return theme ? theme === 'dark' : systemDark.matches; };

  // 传 null 恢复默认色相
  api.setHue = function (value) {
    hue = value === null || value === PARAMS.hue ? null : value;
    save('home-hue', hue);
    paint();
  };

  // 切回与系统一致时清除选择，重新跟随系统
  api.toggleTheme = function () {
    var dark = !api.isDark();
    theme = dark === systemDark.matches ? null : (dark ? 'dark' : 'light');
    save('home-theme', theme);
    paint();
  };

  // 仅预览页的调参面板使用：替换默认参数
  api.tune = function (params) {
    Object.assign(PARAMS, params);
    tuned = true;
    api.setHue(null);
  };

  hue = /^\d+$/.test(hue) && hue >= HUE_RANGE[0] && hue <= HUE_RANGE[1] ? Number(hue) : null;
  if (theme !== 'dark' && theme !== 'light') theme = null;
  if (systemDark.addEventListener) systemDark.addEventListener('change', paint);
  paint();
})(typeof window === 'undefined' ? globalThis : window);
