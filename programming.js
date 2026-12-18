/* ============================================================
   СТРАНИЦА ПРОГРАММИРОВАНИЯ — игровые эффекты
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) return;

  /* Простая «прокачка» XP-полосы при появлении консоли в экране */
  var hudBar = document.querySelector('.dev-hud-bar--xp i');
  if (hudBar && 'IntersectionObserver' in window) {
    var target = parseInt(hudBar.style.width, 10) || 45;
    hudBar.style.width = '0%';

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var start = 0;
        var duration = 1200;
        var startTime = null;

        function step(ts) {
          if (!startTime) startTime = ts;
          var p = Math.min((ts - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          hudBar.style.width = (eased * target).toFixed(1) + '%';
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        obs.disconnect();
      });
    }, { threshold: 0.4 });

    obs.observe(hudBar);
  }

  /* Лёгкий парящий эффект для пикселей (дополнительная случайность по таймеру) */
  var pixels = document.querySelectorAll('.dev-pixel');
  if (pixels.length) {
    setInterval(function () {
      var px = pixels[Math.floor(Math.random() * pixels.length)];
      px.style.transform = 'translate(' + (Math.random() * 6 - 3) + 'px,' + (Math.random() * 6 - 3) + 'px)';
      setTimeout(function () { px.style.transform = ''; }, 420);
    }, 1800);
  }
})();
