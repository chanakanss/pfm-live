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
  /* 2027-01-02: the market's own product list (the team's document "รายละเอียดสินค้า", 28 kinds of goods, with photos
     from their Drive folder "รูปภาพสินค้าในตลาดน้ำ"). The eight sample items are gone. The Thai descriptions are the
     team's words; English, Chinese and Arabic were translated from them. The document gives NO prices:
     price: null shows "Price at the market" and the item cannot be put in the basket. Write a number to sell it online.
     desc: the description in each language (optional). pos: which part of the photo the square card shows (optional).
     The packaging spells the market's herbal brand DULALA / ดูลาลา (the document wrote ดู้ลาลา). */
  shopIsSample: false,
  products: [
    { id: "yellowoil", price: 1164, photo: "images/shop/dula-yellow-oil.jpg", inStock: true, real: true,
      name: { en: "Dulala Yellow Oil · pack of 3 bottles", th: "น้ำมันเหลืองดูลาลา · แพ็ก 3 ขวด", zh: "杜拉拉黄金油 · 3瓶装", ar: "زيت دولالا الأصفر · عبوة من 3 زجاجات" },
      desc: {"en": "A Thai herbal oil of Pattaya Floating Market, with a scent of its own. Rub it in and massage for relaxation. Easy to carry, and a gift to take home from the floating market.", "th": "ผลิตภัณฑ์น้ำมันสมุนไพรไทยของตลาดน้ำ 4 ภาค พัทยา มีกลิ่นหอมเป็นเอกลักษณ์ ใช้สำหรับทาถูนวดเพื่อความผ่อนคลาย เหมาะสำหรับพกพาและซื้อเป็นของฝากจากตลาดน้ำ", "zh": "芭提雅四方水上市场自有的泰式草本精油，香气独特，可涂抹按摩，帮助放松。便于随身携带，也是来自水上市场的伴手礼。", "ar": "زيت عشبي تايلاندي من سوق باتايا العائم برائحة مميّزة. يُدهن ويُدلَّك به للاسترخاء. سهل الحمل وهدية تأخذها معك من السوق العائم."} },
    { id: "miniclay", price: null, photo: "images/shop/01-mini-clay.jpg", inStock: true, real: true,
      name: {"en": "Miniature clay figures", "th": "ดินปั้นจิ๋ว", "zh": "迷你泥塑", "ar": "مجسّمات طينية صغيرة"},
      desc: {"en": "Handicrafts made from Thai clay, shaped with care into many small figures that reflect Thai identity and ways of life. Good for collecting, for decorating and as a souvenir.", "th": "งานหัตถกรรมที่ทำจากดินไทย นำมาปั้นเป็นรูปทรงต่าง ๆ ด้วยความประณีต สะท้อนเอกลักษณ์และวิถีชีวิตความเป็นไทย เหมาะสำหรับเป็นของสะสม ของตกแต่ง และของที่ระลึก", "zh": "以泰国陶土手工精心捏制的各式小摆件，展现泰国特色与生活风貌，适合收藏、装饰或作纪念品。", "ar": "أعمال يدوية من الطين التايلاندي تُشكَّل بعناية في مجسّمات صغيرة متنوعة تعكس الهوية التايلاندية وأسلوب الحياة فيها. مناسبة للاقتناء والزينة وكتذكار."} },
    { id: "leathercarving", price: null, photo: "images/shop/03-leather-carving.jpg", inStock: true, real: true,
      name: {"en": "Carved cowhide art", "th": "งานแกะสลักหนังวัว", "zh": "牛皮雕刻画", "ar": "لوحات جلد البقر المنقوش"},
      desc: {"en": "A Thai handicraft: cowhide carved and cut by hand into fine patterns such as elephants, deities and old Thai motifs, then framed. For decorating the home, for collecting, and as a gift that carries the value of Thai art and culture.", "th": "งานหัตถกรรมไทยที่นำหนังวัวมาแกะสลักและฉลุลวดลายด้วยมืออย่างประณีต อาทิ ลายช้าง ลายเทพ และลายไทยโบราณ นำมาจัดใส่กรอบเพื่อเป็นของประดับตกแต่งบ้าน ของสะสม และของฝากที่สะท้อนคุณค่าทางศิลปวัฒนธรรมไทย", "zh": "泰国传统手工艺：在牛皮上手工雕刻、镂空出精细图案，如大象、神像和泰式古典纹样，并装框成画。可作家居装饰、收藏品，也是体现泰国艺术文化价值的礼物。", "ar": "حرفة تايلاندية يدوية: جلد بقر يُنقش ويُفرَّغ باليد بزخارف دقيقة مثل الفيلة والآلهة والنقوش التايلاندية القديمة، ثم يوضع في إطار. لتزيين المنزل وللاقتناء وكهدية تحمل قيمة الفن والثقافة التايلاندية."} },
    { id: "charmbar", price: null, photo: "images/shop/04-charm-bar.jpg", pos: "43% 50%", inStock: true, real: true,
      name: {"en": "DIY charm bar jewellery", "th": "เครื่องประดับชาร์มบาร์ DIY", "zh": "DIY 串饰首饰", "ar": "إكسسوارات «تشارم بار» تصنعها بنفسك"},
      desc: {"en": "Choose from many kinds of charms and put them together into a necklace, a bracelet or another piece in your own style. A do-it-yourself activity that ends in a piece unlike anyone else's. Good as a gift or a souvenir.", "th": "เครื่องประดับที่สามารถให้ลูกค้าเลือกตัวชาร์มหลากหลายรูปแบบและนำมาประกอบเป็นสร้อยคอ สร้อยข้อมือ หรือเครื่องประดับตามสไตล์ของตนเอง เป็นกิจกรรม DIY ที่ช่วยสร้างสรรค์ชิ้นงานที่มีเอกลักษณ์เฉพาะตัว เหมาะสำหรับเป็นของขวัญและของที่ระลึก", "zh": "从多种款式的小吊饰中自由挑选，组合成项链、手链或其他饰品，打造自己的风格。这是一项 DIY 体验，做出的作品独一无二，适合作礼物或纪念品。", "ar": "اختر من بين أشكال كثيرة من الدلايات وركّبها في قلادة أو سوار أو قطعة أخرى على ذوقك. نشاط تصنعه بنفسك وتخرج منه بقطعة لا تشبه غيرها. مناسبة كهدية أو تذكار."} },
    { id: "spoonring", price: null, photo: "images/shop/05-spoon-ring.jpg", inStock: true, real: true,
      name: {"en": "Spoon rings", "th": "แหวนจากช้อน", "zh": "勺子戒指", "ar": "خواتم من الملاعق"},
      desc: {"en": "Handmade jewellery: a spoon is reshaped into a ring, keeping the spoon's original pattern. Creativity and craft together make a ring with its own character, unlike any other.", "th": "เครื่องประดับแฮนด์เมดที่นำช้อนมาดัดแปลงและขึ้นรูปเป็นแหวน โดยคงไว้ซึ่งลวดลายดั้งเดิมของช้อน ผสมผสานความคิดสร้างสรรค์เข้ากับงานฝีมือ เกิดเป็นเครื่องประดับที่มีเอกลักษณ์เฉพาะตัวและไม่เหมือนใคร", "zh": "手工饰品：把勺子重新弯制成戒指，并保留勺柄原有的花纹。创意与手艺结合，每一枚都有自己的个性，与众不同。", "ar": "حُليّ مصنوعة يدوياً: تُعاد تشكيل الملعقة لتصبح خاتماً مع الحفاظ على نقشها الأصلي. إبداع وحرفة يجتمعان في خاتم له طابعه الخاص ولا يشبه غيره."} },
    { id: "herbalcompress", price: null, photo: "images/shop/06-herbal-compress.jpg", inStock: true, real: true,
      name: {"en": "Dulala herbal compress ball", "th": "ลูกประคบสมุนไพรดูลาลา", "zh": "杜拉拉泰式草药热敷球", "ar": "كمّادة الأعشاب «دولالا»"},
      desc: {"en": "A Thai herbal product of Pattaya Floating Market: many kinds of herbs wrapped together in cloth, used as a hot compress for relaxation. It reflects traditional Thai wisdom in caring for the body. For everyday use and as a gift.", "th": "ผลิตภัณฑ์สมุนไพรไทยของตลาดน้ำ 4 ภาค พัทยา ที่นำสมุนไพรนานาชนิดมาห่อรวมกันด้วยผ้า สำหรับใช้ประคบร้อนเพื่อความผ่อนคลาย สะท้อนภูมิปัญญาการดูแลสุขภาพแบบไทยดั้งเดิม เหมาะสำหรับใช้ในชีวิตประจำวันและเป็นของฝาก", "zh": "芭提雅四方水上市场自有的泰式草药产品：将多种草药包裹在布中，加热后热敷，帮助放松。体现泰国传统的养生智慧，适合日常使用，也可作伴手礼。", "ar": "منتج عشبي تايلاندي من سوق باتايا العائم: أعشاب متنوعة تُلفّ معاً في قطعة قماش وتُستخدم ككمّادة ساخنة للاسترخاء. يعكس الحكمة التايلاندية التقليدية في العناية بالجسم. للاستخدام اليومي وكهدية."} },
    { id: "thaibag", price: null, photo: "images/shop/07-thai-premium-bag.jpg", inStock: true, real: true,
      name: {"en": "Premium handmade Thai bags", "th": "กระเป๋าแฮนด์เมดพรีเมียมไทย", "zh": "泰式手工精品包", "ar": "حقائب تايلاندية فاخرة مصنوعة يدوياً"},
      desc: {"en": "Handcrafted bags that bring local woven fabric and Thai patterns together with contemporary fashion design. Fine, elegant and distinctive: Thai know-how in something you can use every day.", "th": "กระเป๋างานฝีมือที่นำผ้าทอพื้นเมืองและลวดลายไทยมาผสมผสานกับการออกแบบแฟชั่นร่วมสมัย โดดเด่นด้วยความประณีต หรูหรา และมีเอกลักษณ์ สะท้อนคุณค่าภูมิปัญญาไทยผ่านผลิตภัณฑ์ที่สามารถใช้งานได้ในชีวิตประจำวัน", "zh": "手工包袋，将本地手织布与泰式图案融入当代时尚设计，做工精细、典雅而有特色，把泰国传统技艺带进日常使用。", "ar": "حقائب مصنوعة يدوياً تجمع الأقمشة المنسوجة المحلية والنقوش التايلاندية مع تصميم الأزياء المعاصر. متقنة وأنيقة ومميّزة: خبرة تايلاندية في قطعة تستعملها كل يوم."} },
    { id: "wovenbag", price: null, photo: "images/shop/08-woven-bag.jpg", inStock: true, real: true,
      name: {"en": "Woven bags", "th": "กระเป๋าสาน", "zh": "编织包", "ar": "حقائب منسوجة"},
      desc: {"en": "Handicraft bags made with basket-weaving techniques, joining folk know-how with contemporary fashion design. Many shapes, colours and patterns. For everyday use and as a gift with a Thai character.", "th": "กระเป๋างานหัตถกรรมที่ใช้เทคนิคการจักสาน ผสมผสานภูมิปัญญาพื้นบ้านเข้ากับการออกแบบแฟชั่นร่วมสมัย มีหลากหลายรูปทรง สีสัน และลวดลาย เหมาะสำหรับใช้งานในชีวิตประจำวันและเป็นของฝากที่มีเอกลักษณ์ความเป็นไทย", "zh": "采用编织工艺制作的手工包，把民间技艺与当代时尚设计结合起来，造型、颜色和花纹多样，适合日常使用，也是富有泰国特色的伴手礼。", "ar": "حقائب حِرفية تُصنع بتقنيات النسج والجدل، تجمع الخبرة الشعبية مع تصميم الأزياء المعاصر. بأشكال وألوان ونقوش كثيرة. للاستخدام اليومي وكهدية ذات طابع تايلاندي."} },
    { id: "thailandtote", price: null, photo: "images/shop/09-thailand-tote.jpg", pos: "36% 50%", inStock: true, real: true,
      name: {"en": "Thailand print canvas bags", "th": "กระเป๋าผ้าดิบสกรีนลายไทยแลนด์", "zh": "泰国印花帆布包", "ar": "حقائب قماشية بطبعة «تايلاند»"},
      desc: {"en": "Cloth bags screen-printed with elephants and words about Thailand. Many colours, light, and reusable. For everyday use and as a souvenir for travellers.", "th": "กระเป๋าผ้าที่ตกแต่งด้วยเทคนิคการสกรีนลวดลายช้างและข้อความที่สื่อถึงประเทศไทย มีสีสันหลากหลาย น้ำหนักเบา สามารถนำกลับมาใช้ซ้ำได้ เหมาะสำหรับใช้งานในชีวิตประจำวันและเป็นของที่ระลึกสำหรับนักท่องเที่ยว", "zh": "布包上丝网印有大象图案和与泰国有关的文字，颜色多样，轻便且可重复使用，适合日常使用，也是游客的纪念品。", "ar": "حقائب قماشية مطبوعة بالشاشة الحريرية بصور الفيلة وعبارات عن تايلاند. بألوان كثيرة، خفيفة ويمكن استعمالها مراراً. للاستخدام اليومي وكتذكار للمسافرين."} },
    { id: "elephantbag", price: null, photo: "images/shop/10-elephant-bag.jpg", inStock: true, real: true,
      name: {"en": "Embroidered elephant bags", "th": "กระเป๋าผ้าลายช้างปัก", "zh": "大象刺绣布包", "ar": "حقائب قماشية مطرّزة بالفيلة"},
      desc: {"en": "Cloth bags that stand out for their embroidered elephants and Thai patterns, in beautiful colours and many styles. Thailand's identity in a piece of fashion. For everyday use and as a gift for travellers.", "th": "กระเป๋าผ้าที่โดดเด่นด้วยลวดลายปักรูปช้างและลวดลายไทย มีสีสันสวยงามและรูปแบบหลากหลาย สะท้อนเอกลักษณ์ของประเทศไทยผ่านงานแฟชั่น เหมาะสำหรับใช้งานในชีวิตประจำวันและเป็นของฝากสำหรับนักท่องเที่ยว", "zh": "以大象刺绣和泰式图案为特色的布包，色彩漂亮，款式多样，用时尚单品展现泰国特色，适合日常使用，也可作游客的伴手礼。", "ar": "حقائب قماشية تتميّز بتطريز الفيلة والنقوش التايلاندية، بألوان جميلة وأشكال كثيرة. هوية تايلاند في قطعة أزياء. للاستخدام اليومي وكهدية للمسافرين."} },
    { id: "muaythaishorts", price: null, photo: "images/shop/11-muay-thai-shorts.jpg", pos: "65% 80%", inStock: true, real: true,
      name: {"en": "Muay Thai shorts", "th": "กางเกงมวยไทย", "zh": "泰拳短裤", "ar": "سراويل المواي تاي"},
      desc: {"en": "Clothing that carries the identity of Thailand's national martial art: bright colours, patterns and Thai lettering, cut to move freely. For Muay Thai training, for exercise, and as a souvenir.", "th": "เครื่องแต่งกายที่สะท้อนเอกลักษณ์ศิลปะการต่อสู้ประจำชาติไทย โดดเด่นด้วยสีสัน ลวดลาย และตัวอักษรไทย ออกแบบให้เคลื่อนไหวได้อย่างคล่องตัว เหมาะสำหรับการฝึกซ้อมมวยไทย การออกกำลังกาย และเป็นของฝากสำหรับนักท่องเที่ยว", "zh": "体现泰国国技特色的服装：色彩鲜明，带有图案和泰文字样，剪裁便于活动。适合泰拳训练、运动健身，也可作纪念品。", "ar": "ملابس تحمل هوية الفن القتالي الوطني في تايلاند: ألوان زاهية ونقوش وحروف تايلاندية، بقصّة تسمح بحرية الحركة. لتدريب المواي تاي وللرياضة وكتذكار."} },
    { id: "kashmir", price: null, photo: "images/shop/12-kashmir-fabric.jpg", inStock: true, real: true,
      name: {"en": "Kashmir fabrics", "th": "ผ้าแคชเมียร์", "zh": "克什米尔织品", "ar": "أقمشة كشميرية"},
      desc: {"en": "Fabrics from Kashmir, known for their distinctive artistic patterns, beautiful colours and fine work: scarves, shawls, clothing and fabrics for decorating the home. They carry the charm of Kashmir's handicraft and local culture.", "th": "ผลิตภัณฑ์ผ้าจากแคว้นแคชเมียร์ โดดเด่นด้วยลวดลายศิลปะอันเป็นเอกลักษณ์ สีสันสวยงาม และความประณีต มีทั้งผ้าพันคอ ผ้าคลุมไหล่ เครื่องแต่งกาย และผ้าประดับตกแต่งบ้าน สะท้อนเสน่ห์งานหัตถกรรมและวัฒนธรรมท้องถิ่นของแคชเมียร์", "zh": "来自克什米尔地区的织品，以独特的艺术纹样、漂亮的色彩和精细的做工著称，有围巾、披肩、服装和家居装饰布，展现克什米尔手工艺与当地文化的魅力。", "ar": "أقمشة من كشمير تتميّز بنقوشها الفنية الفريدة وألوانها الجميلة ودقّة صنعها: أوشحة وشالات وملابس وأقمشة لتزيين المنزل. تحمل سحر الحِرف اليدوية والثقافة المحلية في كشمير."} },
    { id: "crochetdoll", price: null, photo: "images/shop/13-crochet-doll.jpg", inStock: true, real: true,
      name: {"en": "Crochet dolls", "th": "ตุ๊กตาถักไหมพรม", "zh": "毛线钩织玩偶", "ar": "دمى كروشيه"},
      desc: {"en": "Handmade dolls crocheted from yarn in many forms: animals, vegetables, fruit and cute cartoon characters, in bright colours and neat work. Use one as a keyring, a bag charm, a collectable or a gift for any occasion.", "th": "ผลิตภัณฑ์งานฝีมือที่นำไหมพรมมาถักเป็นตุ๊กตารูปแบบต่าง ๆ อาทิ สัตว์ ผัก ผลไม้ และตัวการ์ตูนน่ารัก โดดเด่นด้วยสีสันสดใสและความประณีต สามารถใช้เป็นพวงกุญแจ เครื่องประดับกระเป๋า ของสะสม และของขวัญสำหรับทุกโอกาส", "zh": "用毛线手工钩织的各式玩偶，有动物、蔬菜、水果和可爱的卡通形象，色彩鲜艳，做工细致。可作钥匙扣、包挂、收藏品，或各种场合的礼物。", "ar": "دمى مصنوعة يدوياً بالكروشيه من خيوط الصوف بأشكال كثيرة: حيوانات وخضار وفواكه وشخصيات كرتونية لطيفة، بألوان زاهية وصنعة متقنة. تصلح ميدالية مفاتيح أو حِلية للحقيبة أو قطعة للاقتناء أو هدية لكل مناسبة."} },
    { id: "woodgun", price: null, photo: "images/shop/14-wooden-gun.jpg", inStock: true, real: true,
      name: {"en": "Wooden rubber-band guns", "th": "ปืนไม้ยิงหนังยาง", "zh": "木制橡皮筋枪", "ar": "بنادق خشبية لرمي الأربطة المطاطية"},
      desc: {"en": "Toys made of wood, designed and shaped like guns of many forms and sizes, for shooting rubber bands. Neatly made, with the natural grain of the wood, they show the creativity of the woodworker. For play and for collecting. Please use with care.", "th": "ของเล่นที่ผลิตจากไม้ นำมาออกแบบและขึ้นรูปเลียนแบบปืนหลากหลายรูปทรงและขนาด สำหรับใช้ยิงหนังยาง โดดเด่นด้วยความประณีตและลวดลายธรรมชาติของเนื้อไม้ สะท้อนความคิดสร้างสรรค์ของงานช่างไม้ เหมาะสำหรับเป็นของเล่นและของสะสม โดยควรใช้งานอย่างระมัดระวัง", "zh": "木制玩具，设计成各种造型和大小的枪，用来发射橡皮筋。做工细致，保留木材的天然纹理，体现木工的创意。可作玩具和收藏品，请小心使用。", "ar": "ألعاب من الخشب مصمَّمة على هيئة بنادق بأشكال وأحجام كثيرة، لرمي الأربطة المطاطية. متقنة الصنع وتُظهر عروق الخشب الطبيعية وإبداع النجّار. للّعب وللاقتناء. يُرجى استعمالها بحذر."} },
    { id: "tuktukmodel", price: null, photo: "images/shop/15-tuk-tuk-model.jpg", pos: "30% 55%", inStock: true, real: true,
      name: {"en": "Recycled-can tuk-tuk models", "th": "โมเดลรถตุ๊กตุ๊กรีไซเคิล", "zh": "易拉罐嘟嘟车模型", "ar": "مجسّمات توك توك من علب معاد تدويرها"},
      desc: {"en": "Creative craft from reused aluminium drink cans, turned into miniature tuk-tuks. They show Thailand's own way of getting around, together with the idea of giving new value to leftover material. For decorating, for collecting, and as a souvenir.", "th": "งานประดิษฐ์สร้างสรรค์จากกระป๋องเครื่องดื่มอะลูมิเนียมที่นำกลับมาใช้ใหม่ โดยนำมาดัดแปลงเป็นโมเดลรถตุ๊กตุ๊กขนาดจิ๋ว สะท้อนเอกลักษณ์การเดินทางของประเทศไทย ควบคู่กับแนวคิดการเพิ่มมูลค่าให้วัสดุเหลือใช้ เหมาะสำหรับเป็นของตกแต่ง ของสะสม และของที่ระลึกสำหรับนักท่องเที่ยว", "zh": "用回收的铝制饮料罐创意改造而成的迷你嘟嘟车模型，既展现泰国特有的出行方式，也体现让废旧材料重新增值的理念。适合作装饰、收藏和纪念品。", "ar": "عمل إبداعي من علب المشروبات الألمنيوم المعاد استخدامها، تتحوّل إلى مجسّمات توك توك صغيرة. تُظهر وسيلة التنقّل المميِّزة لتايلاند مع فكرة إعطاء قيمة جديدة للمواد المهملة. للزينة وللاقتناء وكتذكار."} },
    { id: "magnet", price: null, photo: "images/shop/16-magnet.jpg", inStock: true, real: true,
      name: {"en": "Souvenir magnets", "th": "แม็กเน็ต", "zh": "冰箱贴", "ar": "مغناطيسات تذكارية"},
      desc: {"en": "Small souvenirs in the shape of Thailand's sights and symbols, such as the floating market, Thai elephants and tuk-tuks, with fine colours and detail. For the fridge, for collecting, and as a gift that keeps the memory of a trip to Thailand.", "th": "ของที่ระลึกขนาดกะทัดรัดที่ออกแบบเป็นรูปสถานที่ท่องเที่ยวและสัญลักษณ์ของประเทศไทย อาทิ ตลาดน้ำ ช้างไทย และรถตุ๊กตุ๊ก โดดเด่นด้วยสีสันและรายละเอียดที่สวยงาม เหมาะสำหรับใช้ตกแต่งตู้เย็น เป็นของสะสม และเป็นของฝากเพื่อเก็บความทรงจำจากการเดินทางท่องเที่ยวในประเทศไทย", "zh": "小巧的纪念品，做成泰国景点和象征物的造型，如水上市场、大象和嘟嘟车，色彩和细节都很漂亮。可贴在冰箱上、用来收藏，或作为留住泰国旅行回忆的伴手礼。", "ar": "تذكارات صغيرة على شكل معالم تايلاند ورموزها، مثل السوق العائم والفيل التايلاندي والتوك توك، بألوان وتفاصيل جميلة. للثلاجة وللاقتناء وكهدية تحفظ ذكرى الرحلة إلى تايلاند."} },
    { id: "comfortsandals", price: null, photo: "images/shop/17-comfort-sandals.jpg", inStock: true, real: true,
      name: {"en": "Comfort sandals", "th": "รองเท้าเพื่อสุขภาพ", "zh": "健康舒适鞋", "ar": "صنادل مريحة"},
      desc: {"en": "Footwear designed for comfort, shaped to support the sole of the foot, in a modern design. You choose the colour of the sole and of the straps to match as you like. Many styles and sizes. For everyday wear and for travelling.", "th": "รองเท้าที่ออกแบบโดยเน้นความสบายในการสวมใส่ มีรูปทรงรองรับฝ่าเท้าและดีไซน์ทันสมัย โดดเด่นด้วยการเลือกจับคู่สีพื้นรองเท้าและสายรองเท้าได้ตามความชอบ มีหลากหลายรูปแบบและขนาด เหมาะสำหรับสวมใส่ในชีวิตประจำวันและการเดินทางท่องเที่ยว", "zh": "以穿着舒适为主的鞋款，鞋型贴合并承托脚底，设计时尚。鞋底和鞋带的颜色可按喜好自由搭配，款式和尺码多样，适合日常穿着和旅行。", "ar": "أحذية مصمَّمة للراحة، بشكل يدعم باطن القدم وتصميم عصري. تختار لون النعل ولون الأشرطة وتنسّقهما كما تحب. بأشكال ومقاسات كثيرة. للارتداء اليومي وللسفر."} },
    { id: "herbalsoap", price: null, photo: "images/shop/18-herbal-soap.jpg", inStock: true, real: true,
      name: {"en": "Phutawan herbal soap", "th": "สบู่สมุนไพรภูตะวัน", "zh": "Phutawan 草本手工皂", "ar": "صابون الأعشاب «فو تاوان»"},
      desc: {"en": "Handmade soap produced in Thailand with natural oils as its base. Many recipes and scents, such as coconut with rose, lavender, honey and ocean, each with its own colours and patterns. For daily washing and as a gift for travellers.", "th": "สบู่แฮนด์เมดที่ผลิตในประเทศไทย โดยใช้น้ำมันธรรมชาติเป็นพื้นฐานในการผลิต มีหลากหลายสูตรและกลิ่นหอม อาทิ มะพร้าวผสมกุหลาบ ลาเวนเดอร์ น้ำผึ้ง และโอเชียน โดดเด่นด้วยสีสันและลวดลายของเนื้อสบู่ เหมาะสำหรับทำความสะอาดผิวกายในชีวิตประจำวันและเป็นของฝากสำหรับนักท่องเที่ยว", "zh": "泰国生产的手工皂，以天然油脂为基底，有多种配方和香味，如椰子玫瑰、薰衣草、蜂蜜和海洋，皂体的颜色与花纹各有特色。适合日常清洁肌肤，也可作游客的伴手礼。", "ar": "صابون مصنوع يدوياً في تايلاند أساسه زيوت طبيعية. بتركيبات وروائح كثيرة، مثل جوز الهند مع الورد واللافندر والعسل ورائحة المحيط، ولكل قطعة ألوانها ونقوشها. للاستحمام اليومي وكهدية للمسافرين."} },
    { id: "beadbracelet", price: null, photo: "images/shop/19-bead-bracelet.jpg", inStock: true, real: true,
      name: {"en": "Beaded braided bracelets", "th": "กำไลข้อมือเชือกถักลูกปัด", "zh": "串珠编绳手链", "ar": "أساور حبال مجدولة بالخرز"},
      desc: {"en": "Handmade jewellery that joins colourful beads with braided cord, making patterns and forms of their own. To wear as a fashion piece, to give, and to take home as a souvenir.", "th": "เครื่องประดับแฮนด์เมดที่นำลูกปัดหลากสีสันมาผสมผสานกับเทคนิคการถักเชือก เกิดเป็นลวดลายและรูปแบบที่มีเอกลักษณ์เฉพาะตัว เหมาะสำหรับสวมใส่เป็นเครื่องประดับแฟชั่น ของขวัญ และของที่ระลึกสำหรับนักท่องเที่ยว", "zh": "手工饰品，把彩色珠子与编绳工艺结合起来，形成别具一格的图案和款式。可作时尚配饰、礼物，也是游客的纪念品。", "ar": "حُليّ مصنوعة يدوياً تجمع الخرز الملوّن مع الحبال المجدولة في نقوش وأشكال لها طابعها الخاص. للزينة وكهدية وكتذكار للمسافرين."} },
    { id: "duriancandy", price: null, photo: "images/shop/20-durian-candy.jpg", inStock: true, real: true,
      name: {"en": "Durian candy", "th": "ลูกอมทุเรียน", "zh": "榴莲糖", "ar": "حلوى الدوريان"},
      desc: {"en": "Sweets with the scent and taste of durian, the king of Thai fruit. Bite-sized and easy to eat. A snack, and a gift for Thai and foreign visitors alike.", "th": "ผลิตภัณฑ์ขนมหวานรสทุเรียนที่ถ่ายทอดกลิ่นหอมและรสชาติอันเป็นเอกลักษณ์ของทุเรียน ราชาแห่งผลไม้ไทย มีขนาดพอดีคำ รับประทานง่าย เหมาะสำหรับเป็นขนมรับประทานเล่นและของฝากสำหรับนักท่องเที่ยวทั้งชาวไทยและชาวต่างชาติ", "zh": "带有榴莲独特香气和味道的糖果——榴莲是泰国的水果之王。一口大小，方便食用，可作零食，也是泰国和外国游客都喜欢的伴手礼。", "ar": "حلوى برائحة وطعم الدوريان، ملك الفواكه التايلاندية. بحجم اللقمة وسهلة الأكل. للتسلية وكهدية للزوار التايلانديين والأجانب."} },
    { id: "driedseafood", price: null, photo: "", inStock: true, real: true,
      name: {"en": "Dried and seasoned seafood", "th": "อาหารทะเลแปรรูป", "zh": "海产干货", "ar": "مأكولات بحرية مجففة ومتبّلة"},
      desc: {"en": "Seafood that has been preserved and seasoned to add flavour and keep longer. Many kinds, such as dried fish, dried squid and seasoned seafood. It reflects the food know-how of communities by the sea. A snack, and a gift from Pattaya.", "th": "ผลิตภัณฑ์จากวัตถุดิบอาหารทะเลที่นำมาผ่านกระบวนการถนอมอาหารและปรุงรส เพื่อเพิ่มรสชาติและยืดอายุการเก็บรักษา มีหลากหลายประเภท อาทิ ปลาแห้ง ปลาหมึกแห้ง และอาหารทะเลปรุงรส สะท้อนภูมิปัญญาการแปรรูปอาหารของชุมชนชายทะเล เหมาะสำหรับรับประทานเล่นและเป็นของฝากจากพัทยา", "zh": "海产原料经过保存加工和调味，更有风味，也更耐存放。种类多样，如鱼干、鱿鱼干和调味海鲜，体现海边社区的食品加工智慧。可作零食，也是来自芭提雅的伴手礼。", "ar": "مأكولات بحرية محفوظة ومتبّلة لتزيد نكهتها وتطول مدة حفظها. بأنواع كثيرة، مثل السمك المجفف والحبّار المجفف والمأكولات البحرية المتبّلة. تعكس خبرة أهل الساحل في حفظ الطعام. للتسلية وكهدية من باتايا."} },
    { id: "cottonclothing", price: null, photo: "images/shop/22-cotton-clothing.jpg", inStock: true, real: true,
      name: {"en": "Thai cotton clothing", "th": "เสื้อผ้าฝ้ายพื้นเมือง", "zh": "泰式棉质服装", "ar": "ملابس قطنية تايلاندية"},
      desc: {"en": "Clothing made from 100% Thai cotton, with elephant and Thai patterns joined to contemporary fashion. The fabric is light, comfortable and airy. Shirts, trousers, skirts and dresses for men and women. For everyday wear and for travelling.", "th": "เครื่องแต่งกายที่ผลิตจากผ้าฝ้ายไทย 100% โดดเด่นด้วยลวดลายช้างและลวดลายไทยที่ผสมผสานกับแฟชั่นร่วมสมัย เนื้อผ้าเบาสบาย ระบายอากาศได้ดี มีทั้งเสื้อ กางเกง กระโปรง และชุดเดรสสำหรับชายและหญิง เหมาะสำหรับสวมใส่ในชีวิตประจำวันและการเดินทางท่องเที่ยว", "zh": "以 100% 泰国棉制成的服装，把大象和泰式图案融入当代时尚，面料轻薄舒适、透气性好。有男女款上衣、裤子、裙子和连衣裙，适合日常穿着和旅行。", "ar": "ملابس من القطن التايلاندي 100%، بنقوش الفيلة والنقوش التايلاندية مع لمسة من الأزياء المعاصرة. القماش خفيف ومريح ويسمح بمرور الهواء. قمصان وسراويل وتنانير وفساتين للرجال والنساء. للارتداء اليومي وللسفر."} },
    { id: "kidscotton", price: null, photo: "images/shop/23-kids-cotton-clothing.jpg", inStock: true, real: true,
      name: {"en": "Children's cotton clothing", "th": "เสื้อผ้าฝ้ายเด็ก", "zh": "儿童棉质服装", "ar": "ملابس قطنية للأطفال"},
      desc: {"en": "Clothing for children made of cotton: soft, light and airy, with elephant patterns, Thai patterns and cute colours. Shirt-and-trouser sets, dresses and Thai-style outfits for boys and girls. For everyday wear and as a gift.", "th": "เครื่องแต่งกายสำหรับเด็กที่ผลิตจากผ้าฝ้าย เนื้อผ้านุ่ม เบาสบาย และระบายอากาศได้ดี โดดเด่นด้วยลวดลายช้าง ลวดลายไทย และสีสันน่ารัก มีทั้งชุดเสื้อและกางเกง ชุดเดรส และชุดไทยประยุกต์สำหรับเด็กชายและเด็กหญิง เหมาะสำหรับสวมใส่ในชีวิตประจำวันและเป็นของฝาก", "zh": "棉质童装，面料柔软、轻便、透气，有大象图案、泰式图案和可爱的颜色。有男童女童的上衣裤子套装、连衣裙和改良泰式服装，适合日常穿着，也可作礼物。", "ar": "ملابس للأطفال من القطن: ناعمة وخفيفة وتسمح بمرور الهواء، بنقوش الفيلة والنقوش التايلاندية وألوان لطيفة. أطقم قميص وسروال وفساتين وأزياء بالطابع التايلاندي للأولاد والبنات. للارتداء اليومي وكهدية."} },
    { id: "elephantclothing", price: null, photo: "images/shop/24-elephant-clothing.jpg", inStock: true, real: true,
      name: {"en": "Elephant shirts and trousers", "th": "เสื้อช้าง กางเกงช้าง", "zh": "大象衫与大象裤", "ar": "قمصان وسراويل بنقشة الفيل"},
      desc: {"en": "Fashion clothing known for its elephant print, the symbol of Thailand, mixed with Thai patterns in many colours. Light, comfortable fabric for men and women. For travelling, for everyday wear, and as a gift from Thailand.", "th": "เครื่องแต่งกายแฟชั่นที่โดดเด่นด้วยลวดลายช้าง สัญลักษณ์อันเป็นเอกลักษณ์ของประเทศไทย ผสมผสานลวดลายไทยเข้ากับสีสันหลากหลาย เนื้อผ้าเบาสบาย สวมใส่ได้ทั้งชายและหญิง เหมาะสำหรับการเดินทางท่องเที่ยว การแต่งกายในชีวิตประจำวัน และเป็นของฝากจากประเทศไทย", "zh": "以大象印花为特色的时尚服装——大象是泰国的象征，并融入泰式图案，颜色丰富。面料轻薄舒适，男女皆宜，适合旅行和日常穿着，也是来自泰国的伴手礼。", "ar": "ملابس عصرية تشتهر بنقشة الفيل، رمز تايلاند، مع النقوش التايلاندية وبألوان كثيرة. قماش خفيف ومريح للرجال والنساء. للسفر وللارتداء اليومي وكهدية من تايلاند."} },
    { id: "tiedye", price: null, photo: "images/shop/25-tie-dye.jpg", pos: "40% 50%", inStock: true, real: true,
      name: {"en": "Women's tie-dye clothing", "th": "เสื้อผ้ามัดย้อมผู้หญิง", "zh": "女士扎染服装", "ar": "ملابس نسائية مصبوغة بالربط"},
      desc: {"en": "Women's clothing with patterns made by tie-dyeing, each with its own shading of colour. Handicraft joined with contemporary fashion: tops and dresses in many styles, comfortable to wear. For holidays and for everyday wear.", "th": "เครื่องแต่งกายสตรีที่สร้างสรรค์ลวดลายด้วยเทคนิคการมัดย้อม โดดเด่นด้วยการไล่เฉดสีและลวดลายที่มีเอกลักษณ์เฉพาะตัว ผสมผสานงานหัตถกรรมเข้ากับแฟชั่นร่วมสมัย มีทั้งเสื้อและชุดเดรสหลากหลายรูปแบบ สวมใส่สบาย เหมาะสำหรับการท่องเที่ยวพักผ่อนและการแต่งกายในชีวิตประจำวัน", "zh": "以扎染工艺制作图案的女装，色彩渐变，每件花纹都不相同。手工艺与当代时尚结合，有多种款式的上衣和连衣裙，穿着舒适，适合度假和日常穿着。", "ar": "ملابس نسائية تُصنع نقوشها بتقنية الصباغة بالربط، ولكل قطعة تدرّج ألوانها الخاص. حرفة يدوية مع أزياء معاصرة: بلوزات وفساتين بأشكال كثيرة ومريحة في اللبس. للعطلات وللارتداء اليومي."} },
    { id: "wovenhat", price: null, photo: "images/shop/26-woven-hat.jpg", inStock: true, real: true,
      name: {"en": "Woven hats", "th": "หมวกสาน", "zh": "编织帽", "ar": "قبعات منسوجة"},
      desc: {"en": "Woven hats in many shapes and colours, from wide-brimmed hats to fashion styles, trimmed with ribbon, lace and flowers. For shade from the sun, for travelling, and as a gift for travellers.", "th": "เครื่องประดับแฟชั่นที่ผลิตด้วยเทคนิคการถักสาน มีหลากหลายรูปทรงและสีสัน ทั้งหมวกปีกกว้างและหมวกทรงแฟชั่น ตกแต่งด้วยริบบิ้น ลูกไม้ และดอกไม้ เพิ่มความสวยงามและเอกลักษณ์ เหมาะสำหรับสวมใส่บังแดด การเดินทางท่องเที่ยว และเป็นของฝากสำหรับนักท่องเที่ยว", "zh": "编织工艺制作的帽子，造型和颜色多样，有宽檐帽，也有时尚款，并以丝带、蕾丝和花朵装饰。适合遮阳和旅行时佩戴，也可作游客的伴手礼。", "ar": "قبعات منسوجة بأشكال وألوان كثيرة، من القبعات العريضة الحافة إلى الموديلات العصرية، مزيّنة بالشرائط والدانتيل والزهور. للوقاية من الشمس وللسفر وكهدية للمسافرين."} },
    { id: "elephantkeyring", price: null, photo: "images/shop/27-elephant-keyring.jpg", inStock: true, real: true,
      name: {"en": "Embroidered elephant keyrings", "th": "พวงกุญแจช้างปัก", "zh": "刺绣大象钥匙扣", "ar": "ميداليات فيل مطرّزة"},
      desc: {"en": "Fabric handicraft sewn into the shape of an elephant and decorated with embroidery, beads, silk tassels and pom-poms in many colours. Cute, and Thai in character. Use one as a keyring or a bag charm, or take it home as a souvenir.", "th": "งานหัตถกรรมผ้าที่เย็บขึ้นรูปเป็นช้าง ตกแต่งด้วยลวดลายปัก ลูกปัด พู่ไหม และปอมปอมหลากสีสัน ผสมผสานความน่ารักเข้ากับเอกลักษณ์ความเป็นไทย เหมาะสำหรับใช้เป็นพวงกุญแจ เครื่องประดับกระเป๋า และของที่ระลึกสำหรับนักท่องเที่ยว", "zh": "布艺手工品，缝制成大象造型，并以刺绣、珠子、丝穗和彩色绒球装饰，可爱又富有泰国特色。可作钥匙扣、包挂，也是游客的纪念品。", "ar": "حرفة قماشية تُخاط على شكل فيل وتُزيَّن بالتطريز والخرز وشرّابات الحرير وكرات الصوف الملوّنة. لطيفة وبطابع تايلاندي. تصلح ميدالية مفاتيح أو حِلية للحقيبة أو تذكاراً للمسافرين."} },
    { id: "wovensandals", price: null, photo: "images/shop/28-woven-sandals.jpg", inStock: true, real: true,
      name: {"en": "Woven sandals", "th": "รองเท้าสาน", "zh": "编织底凉鞋", "ar": "صنادل بنعل منسوج"},
      desc: {"en": "Fashion footwear with a woven-pattern sole, trimmed with braided cord, patterned fabric, lace and flowers. Simple, with a contemporary design, in many styles. For everyday wear and for holidays.", "th": "รองเท้าแฟชั่นที่โดดเด่นด้วยพื้นรองเท้าลายถักสาน ตกแต่งด้วยเชือกถัก ผ้าลวดลายต่าง ๆ ลูกไม้ และดอกไม้ ผสมผสานความเรียบง่ายเข้ากับดีไซน์ร่วมสมัย มีหลากหลายรูปแบบให้เลือก เหมาะสำหรับสวมใส่ในชีวิตประจำวันและการเดินทางท่องเที่ยวพักผ่อน", "zh": "时尚鞋款，鞋底为编织纹样，并以编绳、花布、蕾丝和花朵装饰，简约中带有当代设计感，款式多样，适合日常穿着和度假旅行。", "ar": "أحذية عصرية بنعل ذي نقش منسوج، مزيّنة بالحبال المجدولة والأقمشة المنقوشة والدانتيل والزهور. بسيطة وبتصميم معاصر وبأشكال كثيرة. للارتداء اليومي وللعطلات."} }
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
    /* Shop list written before the market's own catalogue (2027-01-02): the database row then holds only the yellow oil and
       the old sample items. Keep the file's catalogue, take the database's version of any item both have (its photo, price),
       and keep items the staff added themselves. Once the row holds catalogue items (after a save in the dashboard), it rules alone. */
    var dbp = o && Array.isArray(o.products) ? o.products : null;
    if (dbp) {
      var OLD = ["keyring", "keyring2", "bracelet", "bangle", "tassel", "earrings", "skirt", "pants"];
      var fid = DEF.products.map(function (x) { return x.id; }), did = dbp.map(function (x) { return x.id; });
      var hasNew = fid.some(function (id) { return id !== "yellowoil" && did.indexOf(id) >= 0; });
      if (!hasNew) P.products = JSON.parse(JSON.stringify(DEF.products)).map(function (f) {
        var d = dbp[did.indexOf(f.id)]; return d ? Object.assign(f, d, { name: f.name, desc: f.desc }) : f;   // the brand is spelled Dulala on the packaging
      }).concat(dbp.filter(function (x) { return fid.indexOf(x.id) < 0 && OLD.indexOf(x.id) < 0; }));
    }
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
