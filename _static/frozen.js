/* SuperMemo.wiki frozen copy: the only script on the site.
   It restores the two interactions the static snapshot loses:
   switching tabs in tabset blocks, and opening the navigation drawer on narrow screens. */
(function () {
  'use strict';
  var root = document.documentElement;

  function selectTab(li) {
    var tabs = li.parentNode;
    var set = tabs.parentNode;
    var index = Array.prototype.indexOf.call(tabs.children, li);
    var content = null;
    for (var i = 0; i < set.children.length; i++) {
      if (set.children[i].classList.contains('tabset-content')) content = set.children[i];
    }
    Array.prototype.forEach.call(tabs.children, function (t, j) {
      t.classList.toggle('is-active', j === index);
      t.setAttribute('aria-selected', j === index ? 'true' : 'false');
    });
    if (content) {
      Array.prototype.forEach.call(content.children, function (p, j) {
        p.classList.toggle('is-active', j === index);
      });
    }
  }

  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var tab = target.closest('.tabset > .tabset-tabs > li');
    if (tab && !target.closest('a')) { selectTab(tab); return; }
    if (target.closest('.frozen-nav-toggle')) { root.classList.toggle('frozen-nav-open'); return; }
    if (target.closest('.frozen-scrim')) { root.classList.remove('frozen-nav-open'); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { root.classList.remove('frozen-nav-open'); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.matches && e.target.matches('.tabset > .tabset-tabs > li')) {
      e.preventDefault();
      selectTab(e.target);
    }
  });
})();
