/*
  YOUR DEALS LIVE HERE. Edit this file to add, change or remove a deal.

  Copy one { ... } block, paste it at the top of the list, change the text, save.
  Keep the comma after every closing brace.

  type      "coupon"   needs a code at checkout
            "deal"     one product with a lower price (fill in price and was)
            "discount" a sale that needs no code
  store     Store name
  title     What the shopper gets
  save      The big text on the ticket: "30%", "$10", "A$10", "Free"
            (for a deal, leave it out: it is worked out from price and was)
  saveLabel Small word under it. Leave it out and it says "off"
  code      Coupon code (coupons only)
  price/was Numbers only, no commas (deals only)
  currency  Three-letter code for price and was: "USD", "AUD", "GBP", "EUR"...
            Leave it out and it uses the default in config.js
  category  Any word. New categories appear in the filter by themselves
  url       Full link, starting with https:// (put your affiliate link here)
  expires   "YYYY-MM-DD". The deal disappears after this day. "" means no end date
  added     "YYYY-MM-DD". Newest shows first
  note      Optional terms, such as "Orders over $50"
  featured  true puts it in the big spot at the top. Use it on one deal
  sample    Marks an invented example. Leave this out of your real deals
*/
window.DEALS = [
  {
    type: "coupon", store: "Sample Threads", title: "30% off your whole order",
    save: "30%", code: "SAMPLE30", category: "Fashion", url: "",
    expires: "2027-03-31", added: "2026-12-29", note: "Orders over $50",
    featured: true, sample: true
  },
  {
    type: "deal", store: "Sample Gadgets", title: "Wireless earbuds with charging case",
    price: 24.99, was: 49.98, currency: "USD", category: "Electronics", url: "",
    expires: "2027-02-28", added: "2026-12-29", sample: true
  },
  {
    type: "discount", store: "Sample Home", title: "End of season bedding sale",
    save: "40%", category: "Home", url: "",
    expires: "2027-02-15", added: "2026-12-28", note: "Price drops in the cart", sample: true
  },
  {
    type: "coupon", store: "Sample Kitchen", title: "$10 off your first food order",
    save: "$10", code: "SAMPLE10", category: "Food", url: "",
    expires: "2027-03-15", added: "2026-12-28", note: "New customers only", sample: true
  },
  {
    type: "coupon", store: "Sample Beauty", title: "Free delivery on skincare",
    save: "Free", saveLabel: "delivery", code: "SAMPLESHIP", category: "Beauty", url: "",
    expires: "", added: "2026-12-27", sample: true
  },
  {
    type: "deal", store: "Sample Sports", title: "Running shoes, all sizes",
    price: 90, was: 120, currency: "AUD", category: "Fashion", url: "",
    expires: "2027-03-01", added: "2026-12-26", sample: true
  },
  {
    type: "discount", store: "Sample Travel", title: "Weekday hotel stays",
    save: "15%", category: "Travel", url: "",
    expires: "2027-04-30", added: "2026-12-25", sample: true
  }
];
