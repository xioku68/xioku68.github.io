/* ===== 站点交互 ===== */
(function () {
  'use strict';

  // 科目筛选（首页 / 错题页）
  var chips = document.querySelectorAll('.filterbar .chip[data-filter]');
  chips.forEach(function (btn) {
    btn.addEventListener('click', function () {
      chips.forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      var f = btn.getAttribute('data-filter');
      document.querySelectorAll('[data-subject]').forEach(function (el) {
        el.style.display = (f === 'all' || el.getAttribute('data-subject') === f) ? '' : 'none';
      });
    });
  });

  // 只看错题
  var ow = document.getElementById('only-wrong');
  if (ow) {
    ow.addEventListener('click', function () {
      document.body.classList.toggle('only-wrong');
      var on = document.body.classList.contains('only-wrong');
      ow.classList.toggle('on', on);
      if (on) window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 隐藏/显示答案
  var ta = document.getElementById('toggle-ans');
  if (ta) {
    ta.addEventListener('click', function () {
      document.body.classList.toggle('hide-ans');
      var hidden = document.body.classList.contains('hide-ans');
      ta.textContent = hidden ? '显示答案' : '隐藏答案';
      ta.classList.toggle('on', hidden);
    });
  }

  // 打印页眉里的日期（PDF 由 _tools/make_wrong_pdfs.py 预生成）
  function fillPrintDate() {
    var el = document.getElementById('print-date');
    if (!el) return;
    var d = new Date();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    el.textContent = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  fillPrintDate();

  // 阅读进度
  var bar = document.getElementById('progressbar');
  if (bar) {
    var upd = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    document.addEventListener('scroll', upd, { passive: true });
    upd();
  }

  // 目录高亮
  var tocLinks = document.querySelectorAll('.toc-sub a');
  if (tocLinks.length) {
    var map = {};
    tocLinks.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (el) map[id] = a;
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          tocLinks.forEach(function (a) { a.classList.remove('on'); });
          var a = map[e.target.id];
          if (a) a.classList.add('on');
        }
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  // 公式渲染完成后修正表格宽度
  if (window.MathJax && window.MathJax.startup) {
    window.MathJax.startup.promise.then(function () {
      document.querySelectorAll('mjx-container').forEach(function (c) {
        c.style.maxWidth = '100%';
      });
    });
  }
})();
