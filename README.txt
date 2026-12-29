COUPON4U.STORE

See it now: double-click index.html.

ADD A DEAL
Open deals.js in Notepad or VS Code, copy one { ... } block, change the text, save.
The top of that file explains every field. Delete the example deals before you go live.

RECEIVE SUBMITTED COUPONS (free, up to 250 a month)
1. Create a free account and form at https://web3forms.com with your email.
2. Copy the access key into config.js: formKey: "your-key"
Each submission arrives by email with a block ready to paste into deals.js.
Check the code and the link yourself before you publish it.

PUBLISH CHANGES
The site is hosted free on Cloudflare (Workers & Pages > coupons4u-store).
Every change pushed to the main branch on GitHub goes live by itself.
build.js runs on Cloudflare and makes a page for each store from deals.js.

CURRENCY
Each deal can have its own: currency: "AUD". Without one it uses the default in config.js (USD).
