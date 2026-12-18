/* ============================================================
   Сайт-визитка — общий JavaScript
   ============================================================ */
(function () {
  'use strict';

  /* Текущий год в подвале */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Мобильное меню */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');

  if (toggle && nav) {
    function setMenu(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) setMenu(false);
    });
  }

  /* Появление блоков при прокрутке */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* Фильтр галереи */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var allPhotos = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var visiblePhotos = allPhotos.slice();

  if (filterButtons.length && allPhotos.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.dataset.filter;

        filterButtons.forEach(function (item) {
          var active = item === button;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });

        visiblePhotos = allPhotos.filter(function (item) {
          return filter === 'all' || item.dataset.category === filter;
        });

        allPhotos.forEach(function (item) {
          item.hidden = visiblePhotos.indexOf(item) === -1;
        });
      });
    });
  }

  /* Просмотр фотографий (лайтбокс) */
  var lightbox = document.querySelector('.lightbox');
  if (lightbox && allPhotos.length) {
    var lbImage = lightbox.querySelector('.lightbox__img');
    var lbCaption = lightbox.querySelector('.lightbox__caption');
    var lbCounter = lightbox.querySelector('.lightbox__counter');
    var lbClose = lightbox.querySelector('.lightbox__close');
    var lbPrev = lightbox.querySelector('.lightbox__btn--prev');
    var lbNext = lightbox.querySelector('.lightbox__btn--next');
    var activeIndex = 0;
    var trigger = null;

    function render() {
      if (!visiblePhotos.length) return;
      activeIndex = (activeIndex + visiblePhotos.length) % visiblePhotos.length;
      var item = visiblePhotos[activeIndex];
      var image = item.querySelector('img');
      var caption = item.querySelector('.gallery-item__caption');

      lbImage.src = image.src;
      lbImage.alt = image.alt;
      lbCaption.textContent = caption ? caption.textContent.trim() : '';
      lbCounter.textContent = (activeIndex + 1) + ' / ' + visiblePhotos.length;
    }

    function openLightbox(item) {
      trigger = item;
      activeIndex = Math.max(0, visiblePhotos.indexOf(item));
      render();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      if (trigger) trigger.focus();
    }

    allPhotos.forEach(function (item) {
      item.addEventListener('click', function () { openLightbox(item); });
    });

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function () { activeIndex -= 1; render(); });
    lbNext.addEventListener('click', function () { activeIndex += 1; render(); });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (event) {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') { activeIndex -= 1; render(); }
      if (event.key === 'ArrowRight') { activeIndex += 1; render(); }
    });
  }

  /* ---------- Декоративные эффекты ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  /* Звенья цепей (число можно поменять здесь) */
  document.querySelectorAll('.decor-chain').forEach(function (chain) {
    for (var i = 0; i < 9; i += 1) chain.appendChild(document.createElement('span'));
    var pendant = document.createElement('i');
    pendant.className = 'decor-chain__pendant';
    chain.appendChild(pendant);
  });

  /* Полоска прогресса прокрутки */
  var progress = document.createElement('div');
  progress.className = 'scroll-progress';
  document.body.appendChild(progress);

  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  if (!reduceMotion && finePointer) {
    /* Свечение под курсором */
    var glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    window.addEventListener('pointermove', function (event) {
      glow.style.transform = 'translate3d(' + (event.clientX - 180) + 'px,' + (event.clientY - 180) + 'px,0)';
    }, { passive: true });

    /* Лёгкий 3D-наклон карточек под курсором */
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    });
  }
})();
