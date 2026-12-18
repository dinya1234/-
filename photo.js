/* ============================================================
   СТРАНИЦА ФОТОГРАФИЙ — интерактивные плавающие объекты
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  if (reduceMotion || !finePointer) return;

  var hero = document.querySelector('.page-photo .hero');
  var floats = document.querySelector('.photo-floats');
  if (!hero || !floats) return;

  var items = floats.querySelectorAll('.photo-floats__item');
  hero.addEventListener('pointermove', function (e) {
    var rect = hero.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width - 0.5;
    var y = (e.clientY - rect.top) / rect.height - 0.5;
    items.forEach(function (item, i) {
      var strength = (i + 1) * 6;
      item.style.transform = 'translate(' + (x * strength).toFixed(1) + 'px,' + (y * strength).toFixed(1) + 'px)';
    });
  });
  hero.addEventListener('pointerleave', function () {
    items.forEach(function (item) {
      item.style.transform = '';
    });
  });

  items.forEach(function (item) {
    item.addEventListener('pointerenter', function () { item.classList.add('is-hovered'); });
    item.addEventListener('pointerleave', function () { item.classList.remove('is-hovered'); });
  });
})();
