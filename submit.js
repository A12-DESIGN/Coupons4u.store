(function () {
  "use strict";
  var form = document.getElementById("form");
  var f = form.elements;
  var preview = document.getElementById("preview");
  var status = document.getElementById("status");
  var send = document.getElementById("send");
  var now = new Date();
  var today = [now.getFullYear(), ("0" + (now.getMonth() + 1)).slice(-2), ("0" + now.getDate()).slice(-2)].join("-");
  f.expires.min = today;

  function val(n) { return f[n].value.trim(); }

  function deal() {
    var t = f.type.value, d = { type: t, store: val("store"), title: val("title") };
    if (t === "deal") {
      if (val("price")) d.price = Number(val("price"));
      if (val("was")) d.was = Number(val("was"));
      d.currency = f.currency.value;
    } else if (val("save")) d.save = val("save");
    if (t === "coupon") d.code = val("code");
    d.category = f.category.value;
    d.url = val("url");
    d.expires = f.expires.value;
    d.added = today;
    if (val("note")) d.note = val("note");
    return d;
  }

  function sync() {
    var t = f.type.value;
    document.querySelectorAll("[data-for]").forEach(function (box) {
      var on = box.dataset.for.split(" ").indexOf(t) >= 0;
      box.hidden = !on;
      box.querySelectorAll("input, select").forEach(function (i) { i.disabled = !on; });
    });
    f.was.setCustomValidity(t === "deal" && val("was") && val("price") && Number(val("was")) <= Number(val("price"))
      ? "The old price must be higher than the new price." : "");
    var d = deal();
    d.store = d.store || "Store name";
    d.title = d.title || "What shoppers get";
    var card = Ticket.draw(d);
    card.inert = true;
    preview.replaceChildren(card);
  }

  form.addEventListener("input", sync);
  form.addEventListener("change", sync);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (f.botcheck.checked) return;
    if (!window.SITE.formKey) {
      status.className = "status bad";
      status.textContent = "Sending is not switched on yet, so nothing was sent. Site owner: add your form key in config.js.";
      return;
    }
    var d = deal();
    var data = {
      access_key: window.SITE.formKey,
      subject: "New " + d.type + " for Coupons4u: " + d.store,
      from_name: "Coupons4u.store",
      type: d.type, store: d.store, title: d.title,
      link: d.url, expires: d.expires || "No end date",
      paste_into_deals_js: JSON.stringify(d, null, 2) + ","
    };
    if (d.code) data.code = d.code;
    if (val("email")) data.email = val("email");
    send.disabled = true;
    send.textContent = "Sending";
    status.className = "status";
    status.textContent = "";
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    }).then(function (r) {
      return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(); });
    }).then(function () {
      form.reset();
      sync();
      status.className = "status good";
      status.textContent = "Coupon sent. We check it before it goes on the site.";
    }).catch(function () {
      status.className = "status bad";
      status.textContent = "The coupon was not sent. Check your connection and send it again. Your details are still here.";
    }).then(function () {
      send.disabled = false;
      send.textContent = "Send coupon";
    });
  });
  sync();
})();
