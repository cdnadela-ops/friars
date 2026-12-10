# Friar's Heating & Air — Instant Estimate

A Typeform-style HVAC estimator plus a personalized estimate ("thank you") page, branded for [Friar's Heating & Air](https://friarsair.com).

- `index.html`: the 12-question estimator form (one question per screen, keyboard shortcuts, ZIP service-area check)
- `estimate/index.html`: the personalized estimate page (`?fname=Jane&sys=central&fuel=gas&need=both&ton=3`)
- `assets/config.js`: **edit this file** to change prices, phone, booking link, GHL webhook, or service-area ZIPs

## Pricing

| System size | Installed price |
|---|---|
| 2 Ton | $7,998 |
| 3 Ton | $8,895 |
| 4 Ton | $9,495 |
| 5 Ton | $9,998 |

Central systems are sized from home square footage. Ductless systems are sized from the number of rooms or zones. You can change both maps in `config.js`.

## Hooking up GoHighLevel

1. Paste a GHL **inbound webhook** URL into `webhookUrl`. Each completed form is POSTed as JSON with every answer, name, phone, email, SMS consent, tonnage, price, and the UTM, fbclid and gclid values.
2. Paste a GHL **calendar embed** URL into `calendarEmbedUrl` to show the booking calendar on the estimate page.

Plain static HTML with no build step. It can be hosted on GitHub Pages, in a GHL custom code element, or anywhere else.
