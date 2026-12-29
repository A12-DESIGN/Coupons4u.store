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
"type": "coupon",
"store": "Enjoy the wood",
"title": "40% off on your whole cart",
"save": "40%",
"code": "BIGDROP2026",
"category": "Home",
"url": "https://enjoythewood.com?sca_ref=5420267.JcKD2QarbY&utm_source=uppromote&utm_medium=affiliate&utm_campaign=classic-commission-rate-15%25&utm_term=Abdullah-Nadeem&utm_content=5420267",
"expires": "",
"added": "2026-12-29"
},
{
"type": "coupon",
"store": "Enjoy the wood",
"title": "25% off on your whole cart",
"save": "25%",
"code": "get25off",
"category": "Home",
"url": "https://enjoythewood.com?sca_ref=7571260.VVrqQSV5vN&utm_source=uppromote&utm_medium=affiliate&utm_campaign=classic-commission-rate-15%25&utm_term=Abood-ayy&utm_content=7571260",
"expires": "",
"added": "2026-12-30"
},
{
"type": "coupon",
"store": "Wood Bests",
"title": "Upto 60% off on your whole cart",
"save": "upto 60%",
"code": "WINTERSALE",
"category": "Home",
"url": "https://woodbests.com/?ref=atmkygwg",
"expires": "",
"added": "2026-12-30"
},
{
"type": "coupon",
"store": "homer steel",
"title": "Upto 55% off on your whole cart",
"save": "Upto 55%",
"code": "megadeal",
"category": "Home",
"url": "https://www.homersteel.com/?ref=megadeal",
"expires": "",
"added": "2026-12-30"
},
{
  "type": "coupon",
  "store": "Enjoy the wood",
  "title": "Flat 25% off on your whole purchase hurry up before the code expire",
  "save": "25%",
  "code": "SAVE25OFF",
  "category": "Home",
  "url": "https://enjoythewood.com?sca_ref=6269906.lv1yNdvVAk&utm_source=uppromote&utm_medium=affiliate&utm_campaign=classic-commission-rate-15%25&utm_term=Abdullah-Nadeem&utm_content=6269906",
  "expires": "",
  "added": "2026-12-30"
},
];
