/* 首页交互：滚动显现、CV 弹窗、配色控件、Hero 点阵。无第三方依赖。 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initReveal();
  initCv();
  initTools();
  initHeroField();

  /* --- 滚动显现 ---------------------------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (item) { item.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    items.forEach(function (item) { observer.observe(item); });
  }

  /* --- CV 弹窗：焦点约束、Esc 关闭和焦点归还由原生 <dialog> 负责 ---------- */
  function initCv() {
    var dialog = document.getElementById('cv-modal');
    var opener = document.querySelector('[data-cv-open]');
    if (!dialog || !opener || !dialog.showModal) return;

    opener.addEventListener('click', function () {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    });

    dialog.querySelector('[data-cv-close]').addEventListener('click', function () {
      dialog.close();
    });

    // 内容区铺满 dialog，因此直接点到 dialog 本身就是点在遮罩上
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', function () {
      document.body.style.overflow = '';
    });
  }

  /* --- 右上角配色控件：颜色计算与保存见 home-palette.js -------------------- */
  function initTools() {
    var palette = window.homePalette;
    var slider = document.querySelector('[data-hue]');
    var reset = document.querySelector('[data-hue-reset]');
    var toggle = document.querySelector('[data-theme-toggle]');
    if (!palette || !slider || !reset || !toggle) return;

    function sync() {
      var label = palette.isDark() ? 'Switch to light mode' : 'Switch to dark mode';
      slider.value = palette.hue();
      reset.hidden = !palette.isCustomHue();
      toggle.toggleAttribute('data-dark', palette.isDark());
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    }

    slider.min = palette.hueRange[0];
    slider.max = palette.hueRange[1];
    slider.style.setProperty('--hue-track', palette.track());
    slider.addEventListener('input', function () { palette.setHue(Number(slider.value)); });
    reset.addEventListener('click', function () {
      palette.setHue(null);
      slider.focus(); // 按钮随即隐藏，把焦点交还给滑轴
    });
    toggle.addEventListener('click', palette.toggleTheme);
    document.addEventListener('home:palette', sync);
    sync();
  }

  /* --- Hero 点阵：从随机噪声收敛成以照片为中心的波纹（类似扩散去噪） ------ */
  function initHeroField() {
    var canvas = document.querySelector('[data-hero-field]');
    var photo = document.querySelector('[data-hero-photo]');
    var ctx = canvas && canvas.getContext && canvas.getContext('2d');
    if (!ctx || !photo) return;

    var GAP = 16;            // 点间距（CSS 像素）
    var MAX_RADIUS = 3.1;    // 最大点半径
    var SETTLE_MS = 2400;    // 收敛时长
    var POINTER_REACH = 130; // 指针影响半径

    var hero = canvas.parentElement;
    var dots = [];
    var width = 0;
    var height = 0;
    var startTime = null;
    var progress = reduceMotion ? 1 : 0;
    var frame = 0;
    var pointer = { x: 0, y: 0, strength: 0, target: 0 };

    function clamp01(value) {
      return Math.max(0, Math.min(1, value));
    }

    function layout() {
      var heroBox = hero.getBoundingClientRect();
      var photoBox = photo.getBoundingClientRect();
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      var sourceX = photoBox.left - heroBox.left + photoBox.width / 2;
      var sourceY = photoBox.top - heroBox.top + photoBox.height / 2;

      width = heroBox.width;
      height = heroBox.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      var reach = Math.max(width, height) * 0.85;
      dots = [];
      for (var y = GAP / 2; y < height; y += GAP) {
        for (var x = GAP / 2; x < width; x += GAP) {
          var dx = x - sourceX;
          var dy = y - sourceY;
          var distance = Math.sqrt(dx * dx + dy * dy);
          var warp = Math.sin(x * 0.012 + Math.sin(y * 0.014) * 1.6) * 1.5;
          var ripple = 0.5 + 0.5 * Math.sin(distance / 30 + warp);
          var falloff = clamp01(1 - distance / reach);
          dots.push({
            x: x,
            y: y,
            delay: clamp01(distance / reach) * 0.5,
            noise: Math.random() * 0.75,
            shape: 0.1 + ripple * falloff * 0.9
          });
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = window.getComputedStyle(canvas).color;

      dots.forEach(function (dot) {
        var local = clamp01((progress - dot.delay) / 0.5);
        var eased = 1 - Math.pow(1 - local, 3);
        var value = dot.noise * (1 - eased) + dot.shape * eased;

        if (pointer.strength > 0.01) {
          var dx = dot.x - pointer.x;
          var dy = dot.y - pointer.y;
          var near = clamp01(1 - Math.sqrt(dx * dx + dy * dy) / POINTER_REACH);
          value = Math.min(1.2, value + near * near * pointer.strength * 0.8);
        }

        ctx.globalAlpha = Math.min(1, 0.12 + value * 0.6);
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 0.5 + value * (MAX_RADIUS - 0.5), 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    function tick(now) {
      frame = 0;
      if (startTime === null) startTime = now;
      if (progress < 1) progress = clamp01((now - startTime) / SETTLE_MS);
      pointer.strength += (pointer.target - pointer.strength) * 0.14;
      draw();

      // 收敛完成且指针静止后停止循环，不做常驻动画
      if (progress < 1 || Math.abs(pointer.target - pointer.strength) > 0.01) requestTick();
    }

    function requestTick() {
      if (!frame) frame = window.requestAnimationFrame(tick);
    }

    function relayout() {
      layout();
      draw();
    }

    relayout();
    if ('ResizeObserver' in window) {
      new ResizeObserver(relayout).observe(hero);
    } else {
      window.addEventListener('resize', relayout);
    }

    // 换色后用新颜色重画
    document.addEventListener('home:palette', requestTick);

    if (reduceMotion) return;
    requestTick();

    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    hero.addEventListener('pointermove', function (event) {
      var box = hero.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.target = 1;
      requestTick();
    });
    hero.addEventListener('pointerleave', function () {
      pointer.target = 0;
      requestTick();
    });
  }
})();
