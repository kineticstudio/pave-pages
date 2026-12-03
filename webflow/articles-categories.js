/* Articles page: each category has its own link, like
   /insights/articles?category=eng-blog. This replaces the whole `articles()`
   function in the page's script; everything it calls (`pager`, `loadPages`,
   `featuredHref`) is already there. See "Category links" in the README. */
function articles() {
  var list = document.querySelector('[data-rows]');
  if (!list) return;
  var box = document.querySelector('[data-cats]');
  var all = box && box.querySelector('[data-cat="All"]');
  var draw = pager(list, 8);
  // "Culture & Total Rewards" becomes "culture-total-rewards"
  var slug = function (name) { return (name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  // '' is All. A link's category applies from the first frame, before every page of articles has loaded.
  var current = slug(new URLSearchParams(location.search).get('category'));
  var linked = !!current;

  // The featured article sits out of All, where it's already at the top, but stays in its own category.
  var apply = function () {
    var top = featuredHref();
    Array.prototype.forEach.call(list.children, function (i) {
      var row = i.querySelector('[data-cat]');
      var show = !!row && (current ? slug(row.getAttribute('data-cat')) === current : row.getAttribute('href') !== top);
      if (show) i.removeAttribute('data-out'); else i.setAttribute('data-out', '');
    });
    draw();
  };
  var mark = function () {
    if (!box) return;
    box.querySelectorAll('[data-cat]').forEach(function (b) {
      var on = b === all ? !current : slug(b.getAttribute('data-cat')) === current;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  };
  // Keeps the address in step, so it can be copied at any point. Other parameters stay.
  var address = function () {
    var url = new URL(location.href);
    if (current) url.searchParams.set('category', current); else url.searchParams.delete('category');
    history.replaceState(history.state, '', url);
  };
  var press = function (b) {
    current = b === all ? '' : slug(b.getAttribute('data-cat'));
    linked = false;
    mark();
    apply();
    address();
  };
  var chips = function () {
    if (!box || !all) return;
    var seen = {};
    box.querySelectorAll('[data-cat]').forEach(function (x) { if (x !== all) x.remove(); });
    Array.prototype.forEach.call(list.querySelectorAll('[data-cat]'), function (r) {
      var c = (r.getAttribute('data-cat') || '').trim();
      if (!c || seen[c]) return;
      seen[c] = 1;
      var b = all.cloneNode(true);
      b.setAttribute('data-cat', c);
      b.textContent = c;
      box.appendChild(b);
    });
    box.querySelectorAll('[data-cat]').forEach(function (b) { b.onclick = function () { press(b); }; });
    mark();
  };
  // A category link opens at the list, not the top of the page. Back and forward keep the reader's place.
  var toList = function () {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (!linked || location.hash || (nav && nav.type !== 'navigate')) return;
    var section = list.closest('section');
    if (section) section.scrollIntoView({ behavior: 'instant', block: 'start' });
  };

  chips();
  apply();
  toList();
  loadPages(list).then(function () {
    // An unknown or renamed category falls back to All.
    var known = !current || Array.prototype.some.call(list.querySelectorAll('[data-cat]'), function (r) { return slug(r.getAttribute('data-cat')) === current; });
    if (!known) { current = ''; address(); }
    chips();
    apply();
  });
}
