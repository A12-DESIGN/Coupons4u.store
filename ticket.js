/* Draws one ticket. Used by the home page and the preview on the submit page. */
(function () {
  "use strict";
  var TYPES = { coupon: "Coupon", deal: "Deal", discount: "Discount" };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function endOf(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], m[2] - 1, +m[3], 23, 59, 59) : null;
  }

  function daysLeft(d) {
    var end = endOf(d.expires);
    if (!end) return Infinity;
    var today = new Date();
    today.setHours(23, 59, 59, 0);
    return Math.round((end - today) / 864e5);
  }

  function endText(d) {
    var n = daysLeft(d);
    if (n === Infinity) return "No end date";
    if (n < 0) return "Ended";
    if (n === 0) return "Ends today";
    if (n === 1) return "Ends tomorrow";
    if (n <= 7) return "Ends in " + n + " days";
    return "Ends " + endOf(d.expires).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function safeUrl(u) {
    try {
      var x = new URL(u);
      return x.protocol === "https:" || x.protocol === "http:" ? x.href : "";
    } catch (e) { return ""; }
  }

  function saving(d) {
    if (d.save) return String(d.save);
    if (d.price >= 0 && d.was > d.price) return Math.round((1 - d.price / d.was) * 100) + "%";
    return "Sale";
  }

  /* USD shows as $, AUD as A$, GBP as £ and so on. */
  function money(n, d) {
    var code = String(d.currency || window.SITE.currency).trim().toUpperCase();
    var digits = Number(n) % 1 ? 2 : 0;
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency", currency: code, minimumFractionDigits: digits, maximumFractionDigits: digits
      }).format(n);
    } catch (e) { return code + " " + Number(n).toLocaleString("en-US"); }
  }

  function copy(text) {
    function old() {
      var t = el("textarea");
      t.value = text;
      t.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(t);
      t.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      t.remove();
      return ok;
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, old);
    }
    return Promise.resolve(old());
  }

  function storeLink(url, label) {
    var a = el("a", "btn", label);
    a.href = url;
    a.target = "_blank";
    a.rel = "sponsored noopener";
    return a;
  }

  function ticket(d, opts) {
    opts = opts || {};
    var type = TYPES[d.type] ? d.type : "discount";
    var url = safeUrl(d.url);
    var root = el("article", "ticket is-" + type + (opts.big ? " big" : ""));

    var stub = el("div", "stub");
    var s = saving(d);
    var fig = el("span", "figure", s);
    if (s.length > 5) fig.classList.add("long");
    stub.appendChild(fig);
    if (s !== "Sale") stub.appendChild(el("span", "figure-label", d.saveLabel || "off"));

    var body = el("div", "body");
    var top = el("p", "store");
    top.appendChild(el("span", "store-name", d.store));
    top.appendChild(el("span", "kind", TYPES[type]));
    body.appendChild(top);
    body.appendChild(el(opts.big ? "h2" : "h3", "title", d.title));

    if (type === "deal" && d.price >= 0) {
      var p = el("p", "price");
      p.appendChild(el("strong", "", money(d.price, d)));
      if (d.was > d.price) {
        p.appendChild(el("span", "sr", " was "));
        p.appendChild(el("s", "", money(d.was, d)));
      }
      body.appendChild(p);
    }
    if (d.note) body.appendChild(el("p", "note", d.note));

    var foot = el("div", "foot");
    var n = daysLeft(d);
    foot.appendChild(el("span", "ends" + (n <= 3 ? " soon" : ""), endText(d)));

    if (type === "coupon" && d.code) {
      var b = el("button", "btn", "Copy code");
      b.type = "button";
      b.setAttribute("aria-label", "Copy code for " + d.store + ": " + d.title);
      b.addEventListener("click", function () {
        copy(d.code).then(function (ok) {
          root.classList.add("torn");
          var row = root.querySelector(".code-row");
          if (!row) {
            row = el("div", "code-row");
            row.appendChild(el("code", "", d.code));
            row.appendChild(el("span", "code-msg"));
            if (url) row.appendChild(storeLink(url, "Open " + d.store));
            body.appendChild(row);
          }
          b.textContent = ok ? "Copied" : "Copy code";
          b.removeAttribute("aria-label");
          row.querySelector(".code-msg").textContent = ok
            ? "Copied. Paste it at checkout."
            : "Select this code to copy it.";
          var live = document.getElementById("live");
          if (live) live.textContent = "Code " + d.code + (ok ? " copied" : " shown");
          setTimeout(function () { b.textContent = "Copy code"; }, 2500);
        });
      });
      foot.appendChild(b);
    } else if (url) {
      foot.appendChild(storeLink(url, type === "deal" ? "Get deal" : "Shop sale"));
    }
    body.appendChild(foot);

    root.appendChild(stub);
    root.appendChild(body);
    return root;
  }

  window.Ticket = { draw: ticket, daysLeft: daysLeft, safeUrl: safeUrl };
})();
