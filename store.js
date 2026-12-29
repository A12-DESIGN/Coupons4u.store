/* Turns the plain coupons on a store page into working tickets. */
(function () {
  "use strict";
  var list = document.getElementById("list");
  if (!Array.isArray(window.DEALS)) return;
  function slug(s) {
    return String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  var mine = window.DEALS.filter(function (d) {
    return slug(d.store) === list.dataset.store && Ticket.daysLeft(d) >= 0;
  }).sort(function (a, b) { return String(b.added || "").localeCompare(String(a.added || "")); });
  list.replaceChildren.apply(list, mine.map(function (d) { return Ticket.draw(d); }));
})();
