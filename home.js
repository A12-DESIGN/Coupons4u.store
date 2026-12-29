(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var list = $("list"), empty = $("empty"), search = $("search"), category = $("category"), sort = $("sort");
  var tabs = [].slice.call(document.querySelectorAll("[data-type]"));

  if (!Array.isArray(window.DEALS)) {
    empty.hidden = false;
    $("empty-text").textContent = "The deals list could not load. Refresh the page to try again.";
    $("reset").hidden = true;
    return;
  }

  var live = window.DEALS.filter(function (d) { return d && Ticket.daysLeft(d) >= 0; });
  $("sample-note").hidden = !live.some(function (d) { return d.sample; });

  var hero = live.filter(function (d) { return d.featured; })[0];
  if (hero) $("featured").appendChild(Ticket.draw(hero, { big: true }));

  var cats = [];
  live.forEach(function (d) { if (d.category && cats.indexOf(d.category) < 0) cats.push(d.category); });
  cats.sort().forEach(function (c) { category.add(new Option(c, c)); });

  var type = "all";
  var hash = location.hash.slice(1);
  if (tabs.some(function (t) { return t.dataset.type === hash; })) type = hash;

  function show() {
    var words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var base = live.filter(function (d) {
      var text = [d.store, d.title, d.category, d.note].join(" ").toLowerCase();
      return (!category.value || d.category === category.value) &&
        words.every(function (w) { return text.indexOf(w) >= 0; });
    });
    tabs.forEach(function (t) {
      var k = t.dataset.type;
      t.setAttribute("aria-pressed", String(k === type));
      t.querySelector("span").textContent = base.filter(function (d) { return k === "all" || d.type === k; }).length;
    });
    var out = base.filter(function (d) { return type === "all" || d.type === type; });
    out.sort(sort.value === "ending"
      ? function (a, b) {
          var x = Ticket.daysLeft(a), y = Ticket.daysLeft(b);
          return x === y ? 0 : x - y;
        }
      : function (a, b) { return String(b.added || "").localeCompare(String(a.added || "")); });
    list.replaceChildren.apply(list, out.map(function (d) { return Ticket.draw(d); }));
    empty.hidden = out.length > 0;
    if (!live.length) {
      $("empty-text").textContent = "No live deals right now. Know one? Send it in.";
      $("reset").hidden = true;
    }
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      type = t.dataset.type;
      history.replaceState(null, "", type === "all" ? location.pathname + location.search : "#" + type);
      show();
    });
  });
  search.addEventListener("input", show);
  category.addEventListener("change", show);
  sort.addEventListener("change", show);
  $("search-form").addEventListener("submit", function (e) {
    e.preventDefault();
    $("deals").scrollIntoView();
  });
  $("reset").addEventListener("click", function () {
    search.value = ""; category.value = ""; type = "all";
    show();
    search.focus();
  });
  show();
})();
