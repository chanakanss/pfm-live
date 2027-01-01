/* ============================================================
   CONTENT FILE — change prices, show times and the poster here.
   Nothing else needs to be touched for a routine update.

   IMPORTANT: every value marked SAMPLE is a placeholder, not a
   confirmed fact. Replace it with the real value from the market,
   then set the matching "sample" switch to false.
   ============================================================ */
window.PFM = {

  /* ---- Opening hours (from the current official site; to be confirmed) ---- */
  hours: { open: "09:00", close: "19:00", lastTicket: "18:30" },

  /* ---- Contact (phone and email from the current official site) ---- */
  contact: {
    phone: "+66 88 444 7777",
    email: "pfm4.reservation@gmail.com",
    facebook: "https://www.facebook.com/pattayafloatingmarket.pfm4/",
    instagram: "",   // not supplied yet
    youtube: "",     // not supplied yet
    line: "@PTY-FLOATINGMARKET",        // LINE ID, e.g. "@pattayafloatingmarket" — not supplied yet
    whatsapp: "",    // digits only, e.g. "66884447777" — not supplied yet
    address: "451/304 Moo 12, Sukhumvit Rd, Nong Prue, Bang Lamung, Chonburi 20150",
    map: "https://www.google.com/maps/search/?api=1&query=Pattaya+Floating+Market",
    mapChina: "https://uri.amap.com/search?keyword=%E8%8A%AD%E6%8F%90%E9%9B%85%E5%9B%9B%E6%96%B9%E6%B0%B4%E4%B8%8A%E5%B8%82%E5%9C%BA&callnative=1"   // Amap (高德地图): used on the Chinese site, because Google Maps is blocked in mainland China
  },

  /* ---- Tickets ---- */
  /* From the team's answers, 2026-12-26 and 2026-12-27 (prices for foreign visitors; Thais enter free and pay 100 for
     the boat, which the site does not show yet: the family has not decided whether to show Thai prices):
       entry: adult 200, child 100 (child = under 120 cm)
       package: adult 800, child 400 = entry + boat ride (rowing or amphibious, one of them) + the show + one photo each;
                for foreigners the boat is sold only in this package
       entry + Thai costume: adult 600, child 300. It does NOT include the boat, the show or the photo.
                The team is still re-confirming this price with the sales team, so it carries "unconfirmed".
     An add-on is charged per person on top of the entry ticket: "price" for an adult, "child" for a child
     (no "child" = the same as the adult price). So boat = 800-200 / 400-100, costume = 600-200 / 300-100. */
  pricesAreSample: false,           // the numbers are the market's own since 2026-12-27
  tickets: [
    { id: "adult", price: 200 },
    { id: "child", price: 100 }     // child = under 120 cm
  ],
  addons: [                         // charged per person
    { id: "boat",    price: 600, child: 300, photo: "images/pfm/rowing-boat.jpg" },
    { id: "costume", price: 400, child: 200, unconfirmed: true, photo: "images/pfm/thai-costume.jpg" }   // remove "unconfirmed" when the sales team confirms
  ],

  /* ---- Shows and round times ----
     These are the market's OWN times, copied on 2026-12-15 from the "Map + Show Schedule" poster in the family's
     Google Drive. They replace the times from travel websites. The date of that poster is not known, so the site
     still says "to be confirmed" until the family says the poster is current. Times are start times. */
  scheduleIsSample: false,          // confirmed current by the owner on 2026-12-15
  shows: [
    { id: "seabox",   photo: "images/pfm/sea-boxing.jpg", more: ["images/pfm/sea-boxing-kick.jpg", "images/pfm/sea-boxing-clinch.jpg", "images/pfm/sea-boxing-hang.jpg"], times: ["10:00", "12:00", "13:30", "15:50", "17:10"] },
    { id: "theater",  photo: "images/pfm/khon-masks.jpg", more: ["images/pfm/ruen-siam-theater.jpg"], times: ["10:30", "11:30", "13:30", "14:25", "15:20", "16:15", "17:10", "18:30"] },
    { id: "boatshow", photo: "images/pfm/boat-performance.jpg",    times: ["11:00", "16:30"] },
    { id: "band",     photo: "images/pfm/band-raft.jpg", more: ["images/pfm/band-raft-canal.jpg", "images/pfm/band-keys.jpg", "images/pfm/band-steps.jpg"], times: ["12:30", "14:00", "15:00"] }
  ],

  /* ---- Activities page ----
     From the same public listings; the market must confirm the list, the details and every price.
     price: a number shows that price (with the sample badge while pricesAreSample is true);
            null shows "Price to be confirmed".
     photo: put a picture in /images and write its path; empty shows a plain tile with the market's logo.
     more:  extra pictures for the same card (shows and activities); the visitor flips through them with the arrows.
     2027-01-01: photos from the team's Drive folder "ภาพรวมกิจกรรมในตลาดน้ำ" (one subfolder per activity). The VIP boat and
     the small amphibious car are new cards made from that folder; their prices and details are NOT confirmed. */
  activities: [
    { id: "boat",    photo: "images/pfm/rowing-boat-purple.jpg", more: ["images/pfm/rowing-boat-blue.jpg", "images/pfm/rowing-boat-flowers.jpg", "images/pfm/rowing-boat-yellow.jpg"], price: null, inPackage: true },   // foreigners: only in the package (800 / 400)
    { id: "vip",     photo: "images/pfm/vip-boat.jpg", more: ["images/pfm/vip-boat-roofs.jpg", "images/pfm/vip-boat-willow.jpg", "images/pfm/vip-boat-close.jpg", "images/pfm/boat-ride-south.jpg"], price: null },   // price not known
    { id: "amph",    photo: "images/pfm/amphibious-boat-road.jpg", more: ["images/pfm/amphibious-boat-shore.jpg", "images/pfm/amphibious-boat-lake.jpg", "images/pfm/amphibious-boat-canal.jpg"], price: null },
    { id: "watercar", photo: "images/pfm/water-car-yellow.jpg", more: ["images/pfm/water-car-orange.jpg", "images/pfm/water-car-shore.jpg", "images/pfm/water-car-purple.jpg"], price: null },   // team said "100 baht, 15 minutes, self-drive"; whether that is the foreigner price is not confirmed
    { id: "costume", photo: "images/pfm/thai-costume-friends.jpg", more: ["images/pfm/thai-costume.jpg", "images/pfm/thai-dress-couple.jpg", "images/pfm/thai-dress-portrait.jpg"], price: null, addon: "costume" },   // price comes from the add-on above
    { id: "village", photo: "",                 price: null }
  ],

  /* ---- Shop page (shop.html): items for sale ----
     REAL: Dula Yellow Oil, from the team on 2026-12-27: 388 baht a bottle, sold as a pack of 3 bottles (so 1,164 a pack;
     the owner confirmed on 2026-12-27 that 388 is the price of one bottle). "real: true" keeps the Sample badge off it.
     SAMPLE: the eight other items were only seen in the family's photo of a souvenir stall; the names and prices are
     placeholders. Replace them with the market's real items, then set shopIsSample to false.
     To add an item, copy one line. id: any short word, different for each item. price: in THB.
     photo: put a square picture in /images and write its path; empty shows a plain tile with the market's logo.
     inStock: true = ready for sale; false = shown as "Sold out" and cannot be added to the basket.
     name: the item's name in each language (English is used where a language is missing). */
  shopIsSample: true,
  products: [   // every line without "real: true" is a SAMPLE
    { id: "yellowoil", price: 1164, photo: "images/shop/dula-yellow-oil.jpg", inStock: true, real: true, name: { en: "Dula Yellow Oil · pack of 3 bottles", th: "น้ำมันเหลืองดูลา · แพ็ก 3 ขวด", zh: "杜拉黄金油 · 3瓶装", ar: "زيت دولا الأصفر · عبوة من 3 زجاجات" } },
    { id: "keyring",  price: 100, photo: "", inStock: true,  name: { en: "Leather elephant keyring", th: "พวงกุญแจช้างหนัง",   zh: "皮质大象钥匙扣", ar: "ميدالية فيل جلدية" } },
    { id: "keyring2", price: 100, photo: "", inStock: true,  name: { en: "Fabric elephant keyring",  th: "พวงกุญแจช้างผ้า",    zh: "布艺大象钥匙扣", ar: "ميدالية فيل قماشية" } },
    { id: "bracelet", price: 150, photo: "", inStock: true,  name: { en: "Beaded bracelet",          th: "สร้อยข้อมือลูกปัด",   zh: "串珠手链",       ar: "سوار خرز" } },
    { id: "bangle",   price: 200, photo: "", inStock: true,  name: { en: "Painted bangle",           th: "กำไลลงสี",           zh: "彩绘手镯",       ar: "سوار ملوّن" } },
    { id: "tassel",   price: 80,  photo: "", inStock: true,  name: { en: "Tassel charm",             th: "พู่ห้อยกระเป๋า",      zh: "流苏挂饰",       ar: "حِلية بشرّابة" } },
    { id: "earrings", price: 120, photo: "", inStock: true,  name: { en: "Earrings",                 th: "ต่างหู",             zh: "耳环",           ar: "أقراط" } },
    { id: "skirt",    price: 300, photo: "", inStock: true,  name: { en: "Elephant-print skirt",     th: "กระโปรงลายช้าง",     zh: "大象印花裙",     ar: "تنورة بنقشة الفيل" } },
    { id: "pants",    price: 250, photo: "", inStock: false, name: { en: "Elephant-print trousers",  th: "กางเกงช้าง",         zh: "大象裤",         ar: "سروال بنقشة الفيل" } }   // set to "sold out" to show how that looks
  ],

  /* ---- Photos on the three option cards of the Tickets page ---- */
  packagePhotos: ["images/pfm/lantern-walkway.jpg", "images/pfm/rowing-boat.jpg", "images/pfm/thai-costume.jpg"],

  /* ---- Pop-up poster on the home page ----
     Shows between "from" and "to" (inclusive), once per day per visitor.
     Put a poster image in /images and write its path in "image".
     Leave "image" empty to show the plain text poster. */
  /* Automatic booking email (added 2026-12-17). Uses the free service formsubmit.co: the request is emailed to the market
     and the visitor gets a copy. The FIRST request ever sent makes the service email an activation link to the market's
     address; someone must click it once. Until then nothing is delivered. Set enabled to false to go back to the manual buttons only. */
  /* ---- Online payment (Opn Payments), book.html ----
     enabled: false = the Book page works as before (the visitor sends a request, no payment).
              true  = the last step becomes "Pay": card, PromptPay, Alipay, WeChat Pay.
     publicKey: Opn's PUBLIC key (starts with pkey_test_ for testing, pkey_ for real money). It is safe to write here.
                The SECRET key (skey_...) must NEVER be written in this project: it lives only in Supabase's secrets.
     methods: which ways to pay are offered, in this order.
     Turn it on only after the server function "pay" is deployed (see docs/10-payment-setup.md). */
  payment: {
    enabled: false,
    publicKey: "",
    methods: ["card", "promptpay", "alipay", "wechat"]
  },

  autoEmail: {
    enabled: true,
    endpoint: "https://formsubmit.co/",
    to: ""                            // empty = contact.email above. After activation the service gives a random code; put it here to hide the address.
  },

  poster: {
    enabled: true,
    oncePerDay: false,              // false = shows every time the home page opens; true = after closing it stays away until the next day
    isSample: false,                // the market's own poster (alms-giving by boat, 31 Dec 2026), sent by the owner on 2026-12-29
    from: "2026-12-29",
    to: "2026-12-31",
    image: "images/poster-alms-2026-12-31.jpg",   // a finished poster picture; replaces everything below
    photo: "images/pfm/floating-stage.jpg",   // background photo behind the poster words (used when "image" is empty)
    link: "shows.html"
  }
};

/* ============================================================
   LIVE VALUES FROM THE DATABASE (2026-12-26; replaces the demo layer that read "pfm_admin").
   Staff edit these sections in the dashboard (admin.html); the edits are stored in the database
   (table site_content, one row per section) and laid over the values written above.
   The values in this file stay as the fallback: if the database cannot be reached, visitors
   still see them. The last values received are kept in this browser (key "pfm_live") so the
   next page opens at once; js/site.js reloads the page once when newer values arrive.
   ============================================================ */
(function () {
  var P = window.PFM, DB = window.PFM_DB, CK = "pfm_live";
  var KEYS = ["hours", "contact", "pricesAreSample", "tickets", "addons", "scheduleIsSample", "shows", "activities", "shopIsSample", "products", "poster"];
  var DEF = window.PFM_DEFAULT = JSON.parse(JSON.stringify(P));   // the values written in this file
  function plain(v) { return v && typeof v === "object" && !Array.isArray(v); }
  /* On the real address (not the local preview, not the dashboard) placeholders are left out: the sample poster and
     the sample shop items written in this file. Items and posters the staff make in the dashboard always show. */
  var LIVE = /(^|\.)pattayafloatingmarket\.com$/.test(location.hostname) && !/admin\.html$/.test(location.pathname);
  var SAMPLE_IDS = DEF.products.filter(function (x) { return !x.real; }).map(function (x) { return x.id; });
  function lay(o) {
    KEYS.forEach(function (k) {
      P[k] = JSON.parse(JSON.stringify(DEF[k]));
      if (!o || !(k in o)) return;
      var v = o[k];
      if (typeof v !== typeof DEF[k] || Array.isArray(v) !== Array.isArray(DEF[k]) || v === null) return;   // wrong shape: keep the file's value
      if (plain(v)) Object.assign(P[k], v); else P[k] = v;
    });
    if (LIVE) {   // the public site never shows placeholders (2026-12-28)
      var po = P.poster;
      if (po.isSample && !po.image && !po.title && !po.text) po.enabled = false;          // the sample poster words
      if (P.shopIsSample) P.products = P.products.filter(function (x) { return x.real || SAMPLE_IDS.indexOf(x.id) < 0; });   // the file's sample items
    }
  }
  var text = null, cached = null;
  try { text = localStorage.getItem(CK); cached = text ? JSON.parse(text) : null; } catch (e) {}
  lay(cached);
  function fresh() {                       // resolves true when the database had something newer
    return DB.read("site_content?select=key,value").then(function (rows) {
      var o = {};
      rows.map(function (r) { return r.key; }).sort().forEach(function (k) { o[k] = rows.filter(function (r) { return r.key === k; })[0].value; });
      var t = JSON.stringify(o), changed = t !== (text || "{}");
      text = t; lay(o);
      try { localStorage.setItem(CK, t); } catch (e) {}
      return changed;
    });
  }
  var wait = new Promise(function (ok) { setTimeout(function () { ok(false); }, 2500); });
  window.PFM_LIVE = {
    cached: !!cached, keys: KEYS, fresh: DB ? fresh : function () { return Promise.resolve(false); },
    ready: DB && !/admin\.html$/.test(location.pathname) ? Promise.race([fresh().catch(function () { return false; }), wait]) : Promise.resolve(false)
  };
})();
