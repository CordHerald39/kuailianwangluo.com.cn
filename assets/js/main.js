/* ============================================================
   快连加速器 官网 kuailianwangluo.com.cn — main.js
   1. 弹窗广告：每次打开页面 / 每次刷新都弹出（不写 localStorage、
      sessionStorage、Cookie，关闭只对当前这一次访问有效）
   2. 移动端导航
   3. 滚动时头部加边框
   4. 当前页面导航高亮
   5. 进场动效
   6. 年份自动更新
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. 弹窗广告 ---------- */
  function initAdPopup() {
    var popup = document.querySelector('.popup-content');
    if (!popup) return;

    // 关闭按钮
    var closeBtn = popup.querySelector('.popup-close');
    var closed = false;

    function hidePopup() {
      if (closed) return;
      closed = true;
      popup.classList.remove('is-visible');
      popup.classList.add('is-closing');
      window.setTimeout(function () {
        popup.style.display = 'none';
      }, 340);
      if (closeBtn) closeBtn.blur();
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        hidePopup();
      });
    }

    // ESC 关闭
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.keyCode === 27) && !closed) hidePopup();
    });

    // 每次页面载入都重新弹出：延迟 1.2s，先让首屏内容（H1/正文）完成渲染，
    // 避免遮挡首屏内容、减少 CLS，对 SEO 友好；刷新后同样重新弹出。
    var show = function () {
      popup.style.display = '';
      // 强制 reflow，保证动画每次都能播
      void popup.offsetWidth;
      popup.classList.add('is-visible');
    };
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      window.setTimeout(show, 1200);
    } else {
      window.addEventListener('DOMContentLoaded', function () {
        window.setTimeout(show, 1200);
      });
    }
  }

  /* ---------- 2. 移动端导航 ---------- */
  function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // 点击导航项后收起
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    // 点击空白处收起
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  /* ---------- 3. 头部滚动状态 ---------- */
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 4. 当前页导航高亮 ---------- */
  function initActiveNav() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;
      var file = href.split('/').pop();
      if (file === path) a.setAttribute('aria-current', 'page');
    });
  }

  /* ---------- 5. 进场动效 ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 6. 页脚年份 ---------- */
  function initYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function boot() {
    initAdPopup();
    initNav();
    initHeaderScroll();
    initActiveNav();
    initReveal();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
