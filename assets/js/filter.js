// Home page project filter. Without JavaScript every project simply stays visible.
(function () {
  var group = document.querySelector('.filter-chips');
  if (!group) return;
  var items = document.querySelectorAll('.home-projects [data-cat]');
  group.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    var f = btn.getAttribute('data-filter');
    group.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    items.forEach(function (el) {
      var cats = el.getAttribute('data-cat').split(' ');
      el.hidden = !(f === 'all' || cats.indexOf(f) !== -1);
    });
  });
})();
