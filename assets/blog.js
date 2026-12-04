/* Tellyro Blog: mobile menu and the device filter on /blog/. Everything works without this file
   (all guides are real links in the HTML); it only adds convenience. */
(function () {
  'use strict';
  var d = document;

  var burger = d.querySelector('.b-burger');
  var nav = d.getElementById('bnav');
  if (burger && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    burger.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); burger.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setOpen(false); });
  }

  var bar = d.querySelector('[data-filters]');
  var items = d.querySelectorAll('.b-grid > .b-li[data-cat]');
  if (bar && items.length) {
    var status = d.getElementById('b-count');
    bar.hidden = false;
    bar.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('.b-filter');
      if (!btn) return;
      var f = btn.getAttribute('data-filter');
      var shown = 0;
      Array.prototype.forEach.call(bar.querySelectorAll('.b-filter'), function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      Array.prototype.forEach.call(items, function (li) {
        var show = f === 'all' || li.getAttribute('data-cat') === f;
        li.hidden = !show;
        if (show) shown++;
      });
      if (status) status.textContent = 'Showing ' + shown + (shown === 1 ? ' guide' : ' guides');
    });
  }
})();
