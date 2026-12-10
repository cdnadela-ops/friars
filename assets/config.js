/* =========================================================
   FRIAR'S HEATING & AIR — Instant Estimate settings
   Edit this file to change prices, phone, links, or the
   GHL webhook. Both pages (form + estimate) read from it.
   ========================================================= */
window.FRIARS = {
  company: "Friar's Heating & Air",
  phoneDisplay: "(619) 317-1730",
  phoneTel: "+16193171730",
  website: "https://friarsair.com",
  financingUrl: "https://friarsair.com/financing/",
  bookUrl: "https://friarsair.com/#booknow",
  reviewsUrl: "https://www.google.com/search?q=Friar%27s+Plumbing+Heating+%26+Air+San+Diego+reviews",

  // Optional: paste a GHL calendar embed URL here and the estimate
  // page will show the calendar inline (e.g. https://api.leadconnectorhq.com/widget/booking/XXXX)
  calendarEmbedUrl: "",

  // Optional: paste a GHL inbound-webhook URL here. Every completed form
  // is POSTed to it as JSON (answers + contact + estimate + UTM params).
  webhookUrl: "",

  // ---- PRICING (installed price per system size) ----
  prices: { 2: 7998, 3: 8895, 4: 9495, 5: 9998 },

  // Home size answer -> system tonnage (central systems)
  sqftToTon: {
    "0-1,000 sq ft": 2,
    "1,001-1,250 sq ft": 2,
    "1,251-1,500 sq ft": 3,
    "1,501-1,750 sq ft": 3,
    "1,751-2,000 sq ft": 4,
    "2,001-3,000 sq ft": 5,
    "3,001 sq ft +": 5
  },

  // Rooms/zones answer -> system tonnage (ductless systems)
  zonesToTon: { 1: 2, 2: 2, 3: 3, 4: 4, 5: 5, 6: 5 },

  // Extra charge added for mobile homes (the original form added $500). 0 = none.
  mobileHomeAddOn: 0,

  // Efficiency slider on the estimate page. It starts at the price above
  // (standard efficiency) and slides up to that price + this percentage
  // (premium efficiency), moving in $100 steps. 30 = up to 30% more.
  efficiencyRangePct: 30,
  efficiencyStep: 100,

  // Financing terms shown on the estimate (first one is the big headline number)
  financing: [
    { years: 15, apr: 9.99 },
    { years: 7, apr: 6.99 },
    { years: 5, apr: 0 }
  ],

  // Service area: ZIPs between these numbers (San Diego County), plus extras
  zipMin: 91901,
  zipMax: 92199,
  zipExtra: ["92562", "92591", "92595"]
};

/* ---------- shared helpers ---------- */
window.FRIARS.money = function (n) {
  return "$" + Math.round(n).toLocaleString("en-US");
};

window.FRIARS.monthly = function (price, years, apr) {
  var n = years * 12;
  if (!apr) return price / n;
  var r = apr / 100 / 12;
  return (price * r) / (1 - Math.pow(1 + r, -n));
};

window.FRIARS.priceFor = function (ton, home) {
  var cfg = window.FRIARS;
  var t = Math.min(5, Math.max(2, parseInt(ton, 10) || 3));
  var p = cfg.prices[t];
  if (home === "Mobile") p += cfg.mobileHomeAddOn || 0;
  return p;
};

window.FRIARS.inArea = function (zip) {
  var cfg = window.FRIARS;
  var z = parseInt(zip, 10);
  if (!/^\d{5}$/.test(String(zip))) return false;
  return (z >= cfg.zipMin && z <= cfg.zipMax) || cfg.zipExtra.indexOf(String(zip)) > -1;
};
