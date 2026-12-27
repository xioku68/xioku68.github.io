(function () {
  'use strict';

  // Embedded labs keep the surrounding article's navigation only.
  try {
    if (window.self !== window.top) document.documentElement.classList.add('xnav-embedded');
  } catch (_) {}

  // NexT PJAX pages and standalone learning apps have different document
  // structures. Use normal navigation when moving from NexT into an app.
  document.addEventListener('click', function (event) {
    if (document.body && document.body.hasAttribute('data-xnav-page')) return;
    const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!target || event.defaultPrevented) return;
    const url = new URL(target.href, location.href);
    if (url.origin === location.origin && /^\/(notes|papers)(?:\/|$)/.test(url.pathname)) {
      event.stopImmediatePropagation();
    }
  }, true);
}());
