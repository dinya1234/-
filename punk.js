/* ============================================================
   ПАНК-СЛОЙ: лозунги, наклейки и глитч по наведению
   Подключается после script.js
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  /* Лозунги в бегущей строке */
  var slogan = 'DO IT YOURSELF <b>✦</b> NO RULES <b>✦</b> CODE / PHOTO / CHAOS <b>✦</b> ';
  document.querySelectorAll('.marquee__track span').forEach(function (item) {
    item.innerHTML = slogan + slogan;
  });

  /* Наклейки на hero */
  var hero = document.querySelector('.hero');
  if (hero) {
    var stickers = document.createElement('div');
    stickers.className = 'punk-stickers';
    stickers.setAttribute('aria-hidden', 'true');
    stickers.innerHTML =
      '<span class="punk-sticker punk-sticker--1">NO RULES</span>' +
      '<span class="punk-sticker punk-sticker--2">DIY ✦ 2026</span>' +
      '<span class="punk-sticker punk-sticker--3">CODE / PHOTO / CHAOS</span>';
    hero.appendChild(stickers);
  }

  /* Глитч-слой и «перезапись» текста при наведении */
  var glyphs = '!@#$%&*?/\\<>+=-_';
  document.querySelectorAll('.hero__title .text-pink').forEach(function (el) {
    var original = el.textContent.trim();
    el.setAttribute('data-text', original);
    el.classList.add('punk-glitch');

    if (reduceMotion || !finePointer) return;

    var running = false;
    el.addEventListener('pointerenter', function () {
      if (running) return;
      running = true;
      var tick = 0;
      var timer = setInterval(function () {
        tick += 1;
        el.textContent = original.split('').map(function (char, index) {
          return index < tick ? char : glyphs[Math.floor(Math.random() * glyphs.length)];
        }).join('');

        if (tick > original.length + 2) {
          clearInterval(timer);
          el.textContent = original;
          running = false;
        }
      }, 45);
    });
  });
})();
