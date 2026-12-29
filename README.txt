COUPONS4U.STORE

See it now: double-click index.html.

ADD A DEAL
Open deals.js in Notepad or VS Code, copy one { ... } block, change the text, save.
The top of that file explains every field. Delete the example deals before you go live.

RECEIVE SUBMITTED COUPONS (free, up to 250 a month)
1. Create a free account and form at https://web3forms.com with your email.
2. Copy the access key into config.js: formKey: "your-key"
Each submission arrives by email with a block ready to paste into deals.js.
Check the code and the link yourself before you publish it.

PUT IT ONLINE (free)
1. Put these files in a GitHub repository.
2. Cloudflare dashboard > Workers & Pages > create a Pages project > connect the repository.
   Leave the build command empty. The output folder is the main folder (/).
3. Add coupons4u.store to Cloudflare on the free plan. It gives you two nameservers.
4. GoDaddy > your domain > DNS > Nameservers > Change > I'll use my own nameservers.
   Paste both. If DNSSEC is on, turn it off first.
5. In the Pages project, open Custom domains and add coupons4u.store.

CURRENCY
Each deal can have its own: currency: "AUD". Without one it uses the default in config.js (USD).
