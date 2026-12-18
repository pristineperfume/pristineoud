// ===== PRISTINE OUD (pristineoud.com) — FIREBASE SPARK CONFIG =====
// Paste your Firebase Web App config below from Firebase Console -> Project Settings -> Your Apps.
// Until real keys are pasted, Storefront & Admin Panel run automatically in Local Demo Mode (localStorage).

window.PRISTINE_FIREBASE_CONFIG = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT.firebaseapp.com",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_PROJECT.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

window.PRISTINE_ADMIN_EMAIL = "sales@pristineoud.com";

window.PRISTINE_DEFAULT_SETTINGS = {
  movUsd: 1200,
  whatsappNumber: "917985494998",
  contactEmail: "sales@pristineoud.com",
  swiftInfo: "SWIFT / International Wire — Proforma Invoice & Bank Coordinates issued upon order confirmation.",
  usdtInfo: "USDT (TRC20) — Verified institutional wallet address shared on Proforma Invoice.",
  wuInfo: "Western Union / MoneyGram — Available for sample & initial B2B export orders."
};

window.PRISTINE_DEFAULT_PRODUCTS = [
  {
    id: "oud-al-hind-pure",
    code: "01",
    category: "natural",
    eyebrowEn: "PURE ASSAM OUD",
    eyebrowAr: "عود هندي صافي",
    nameEn: "Pure Oud Al Hind",
    nameAr: "دهن العود الهندي الصافي",
    origin: "Assam & Kannauj · Hydro-Distilled",
    notesEn: "Smoky Agarwood · Dark Leather · Aged Resin",
    notesAr: "خشب العود المدخن · جلد داكن · راتينج معتق",
    descEn: "100% pure wild-harvested Assam agarwood oil hydro-distilled in traditional copper degs in Kannauj. Deep, resonant, and aged to smooth its initial animalic warmth into enduring resinous wood. Supplied in sealed aluminum export flasks with COA & MSDS.",
    descAr: "دهن عود آسام هندي صافي ١٠٠٪ مقطر بالطريقة التقليدية في قدور النحاس في قنوج. رائحة خشبية عميقة ومعتقة، يُشحن في عبوات ألمنيوم محكمة مع شهادة التحليل.",
    image: "./assets/oud-pure.webp",
    hasVariants: true,
    basePriceUsd: 480,
    variants: [
      { label: "100g", priceUsd: 480 },
      { label: "250g", priceUsd: 1120 },
      { label: "500g", priceUsd: 2150 },
      { label: "1kg", priceUsd: 4100 }
    ],
    active: true
  },
  {
    id: "royal-shamama-kannauj",
    code: "02",
    category: "natural",
    eyebrowEn: "SIGNATURE HERITAGE",
    eyebrowAr: "شمامة قنوج الملكية",
    nameEn: "Royal Shamama Kannauj",
    nameAr: "شمامة قنوج الفاخرة",
    origin: "Kannauj · 40-Herb Copper Deg",
    notesEn: "Kashmiri Saffron · Spiced Herbs · Aged Sandalwood",
    notesAr: "زعفران كشميري · أعشاب شرقية · صندل معتق",
    descEn: "Our flagship winter composition co-distilled over 40 days using Kashmiri saffron, wild Himalayan roots, cardamom, clove, and botanical resins into pure sandalwood oil. Prized across Dubai, Riyadh, and Kuwait for royal majlis perfumery.",
    descAr: "خلطة قنوج الشتوية الشهيرة المقطرة على مدى ٤٠ يوماً من الزعفران الكشميري والأعشاب والراتنجات الطبيعية على قاعدة خشب الصندل الصافي.",
    image: "./assets/shamama.webp",
    hasVariants: true,
    basePriceUsd: 340,
    variants: [
      { label: "100g", priceUsd: 340 },
      { label: "250g", priceUsd: 810 },
      { label: "500g", priceUsd: 1550 },
      { label: "1kg", priceUsd: 2950 }
    ],
    active: true
  },
  {
    id: "pure-mysore-sandalwood",
    code: "03",
    category: "natural",
    eyebrowEn: "BOTANICAL ESSENTIAL",
    eyebrowAr: "دهن الصندل الصافي",
    nameEn: "Pure Sandalwood Oil",
    nameAr: "دهن خشب الصندل الميسوري",
    origin: "Santalum Album · Steam Distilled",
    notesEn: "Creamy Heartwood · Warm Milk · Velvety Balsam",
    notesAr: "خشب الصندل الكريمي · دفء ناعم · بلسم طبيعي",
    descEn: "High-santalol natural sandalwood oil distilled from mature heartwood. Serves both as a standalone meditative oil and the classic base fixative for luxury Gulf mukhallats and traditional Kannauj attars.",
    descAr: "زيت خشب الصندل الطبيعي عالي التركيز، يتميز بنفحات كريمية دافئة ويُعد القاعدة المثالية للمخلطات الخليجية الفاخرة والدهن الطبيعي.",
    image: "./assets/sandalwood.webp",
    hasVariants: true,
    basePriceUsd: 390,
    variants: [
      { label: "100g", priceUsd: 390 },
      { label: "250g", priceUsd: 920 },
      { label: "500g", priceUsd: 1780 },
      { label: "1kg", priceUsd: 3400 }
    ],
    active: true
  },
  {
    id: "pure-ruh-gulab",
    code: "04",
    category: "natural",
    eyebrowEn: "FLORAL DISTILLATE",
    eyebrowAr: "روح الورد الطبيعي",
    nameEn: "Rose Attar (Ruh Gulab)",
    nameAr: "دهن الورد القنوجي الصافي",
    origin: "Rosa Damascena · Early Morning Harvest",
    notesEn: "Dewy Damask Petals · Honeyed Tea · Soft Wood",
    notesAr: "بتلات الورد الدمشقي · لمسة عسلية · خشب ناعم",
    descEn: "Hand-picked Rosa Damascena petals hydro-distilled before sunrise in wood-fired copper degs. Rich, honeyed, and naturally radiant without synthetic rose oxide — ideal for Taif-style blends and pure rose attar lines.",
    descAr: "مقطر من بتلات الورد الدمشقي المقطوفة عند الفجر في قدور النحاس التقليدية. عبير غني ومشرق مثالي للخلطات الفاخرة.",
    image: "./assets/rose-attar.webp",
    hasVariants: true,
    basePriceUsd: 260,
    variants: [
      { label: "100g", priceUsd: 260 },
      { label: "250g", priceUsd: 620 },
      { label: "500g", priceUsd: 1190 },
      { label: "1kg", priceUsd: 2280 }
    ],
    active: true
  },
  {
    id: "kannauj-mitti-attar",
    code: "05",
    category: "natural",
    eyebrowEn: "PETRICHOR ARCHIVE",
    eyebrowAr: "عطر التراب والمطر",
    nameEn: "Kannauj Mitti Attar",
    nameAr: "عطر الميتي (رائحة المطر)",
    origin: "Sun-Baked Ganges Clay · Deg-Bhapka",
    notesEn: "First Monsoon Rain · Warm Terracotta · Vetiver",
    notesAr: "المطر الأول · طين دافئ · جذور الفيتيفر",
    descEn: "The world-famous petrichor distillation unique to Kannauj: sun-baked earthen clay discs hydro-distilled directly into pure sandalwood oil, capturing the unmistakable serenity of first monsoon rain on warm soil.",
    descAr: "تقطير قنوج الفريد لرائحة المطر الأول على التراب الدافئ، مقطر من أقراص الطين المحمص طبيعياً في دهن الصندل الصافي.",
    image: "./assets/mitti-attar.webp",
    hasVariants: true,
    basePriceUsd: 185,
    variants: [
      { label: "100g", priceUsd: 185 },
      { label: "250g", priceUsd: 440 },
      { label: "500g", priceUsd: 840 },
      { label: "1kg", priceUsd: 1620 }
    ],
    active: true
  },
  {
    id: "silsilatul-ahmar-spiritual",
    code: "06",
    category: "spiritual",
    eyebrowEn: "SPIRITUAL COLLECTION",
    eyebrowAr: "الزيوت الروحانية",
    nameEn: "Silsilatul Ahmar (Spiritual Oil)",
    nameAr: "سلسلة الأحمر الروحاني",
    origin: "Traditional Roohani Formulation · Zero Alcohol",
    notesEn: "Red Saffron · Sacred Amber · Deep Musk",
    notesAr: "زعفران أحمر · عنبر روحاني · مسك عميق",
    descEn: "Crafted according to classical spiritual perfumery traditions using natural resins, red saffron infusions, and deep botanical musks. Available in export bulk oil or ready-to-retail ornate crystal decanters (12pc & 24pc boxes).",
    descAr: "زيت عطري روحاني محضّر وفق التقاليد الأصيلة بالزعفران الأحمر والعنبر والمسك. متوفر بالجملة أو في عبوات كريستال فاخرة.",
    image: "./assets/spiritual-crystal.webp",
    hasVariants: true,
    basePriceUsd: 290,
    variants: [
      { label: "Box of 12 (12ml Crystal)", priceUsd: 290 },
      { label: "Box of 24 (12ml Crystal)", priceUsd: 540 },
      { label: "500g Bulk Oil", priceUsd: 680 },
      { label: "1kg Bulk Oil", priceUsd: 1290 }
    ],
    active: true
  },
  {
    id: "misk-aswad-roohani",
    code: "07",
    category: "spiritual",
    eyebrowEn: "SPIRITUAL COLLECTION",
    eyebrowAr: "مسك روحاني فاخر",
    nameEn: "Misk-e-Aswad & Roohani Amber",
    nameAr: "مسك أسود وعنبر روحاني",
    origin: "Botanical Musk & Amber Resin · Zero Alcohol",
    notesEn: "Black Botanical Musk · Labdanum · Warm Myrrh",
    notesAr: "مسك أسود نباتي · لابدانوم · مرّ دافئ",
    descEn: "Velvety, meditative black musk blended with aged golden amber resin and frankincense. Widely ordered by GCC spiritual boutiques and private-label houses in gold-etched crystal bottles or bulk aluminum canisters.",
    descAr: "مسك أسود مخملي ممزوج براتينج العنبر المعتق واللبان، مثالي لمتاجر العطور الروحانية والخلطات الخاصة.",
    image: "./assets/crystal-collection.webp",
    hasVariants: true,
    basePriceUsd: 260,
    variants: [
      { label: "Box of 12 (12ml Crystal)", priceUsd: 260 },
      { label: "Box of 24 (12ml Crystal)", priceUsd: 490 },
      { label: "500g Bulk Oil", priceUsd: 610 },
      { label: "1kg Bulk Oil", priceUsd: 1160 }
    ],
    active: true
  },
  {
    id: "wild-assam-agarwood-chips",
    code: "08",
    category: "oudwood",
    eyebrowEn: "RAW AGARWOOD",
    eyebrowAr: "رقائق عود آسام",
    nameEn: "Wild Assam Agarwood Chips",
    nameAr: "رقائق خشب العود الآسامي",
    origin: "Upper Assam · Hand-Cleaned Super Grade",
    notesEn: "Resinous Sweet Smoke · Spiced Cedar · Honey",
    notesAr: "دخان راتينجي حلو · أرز متبل · عسل دافئ",
    descEn: "Hand-cleaned, resin-rich natural agarwood chips harvested from Assam. Releases a slow, lingering sweet-woody smoke ideal for majlis censers, luxury gifting, and Gulf bakhoor ateliers.",
    descAr: "رقائق عود آسام طبيعي منظفة يدوياً وغنية بالدهن، تفوح بعبق خشبي حلو ومستمر للمجالس الفاخرة.",
    image: "./assets/assam-oud-chips.webp",
    hasVariants: true,
    basePriceUsd: 420,
    variants: [
      { label: "250g Pack", priceUsd: 420 },
      { label: "500g Pack", priceUsd: 790 },
      { label: "1kg Export Box", priceUsd: 1490 }
    ],
    active: true
  },
  {
    id: "royal-oudh-bakhoor",
    code: "09",
    category: "oudwood",
    eyebrowEn: "MAJLIS INCENSE",
    eyebrowAr: "بخور عود ملكي",
    nameEn: "Royal Oudh Bakhoor",
    nameAr: "بخور العود الملكي المعتق",
    origin: "Agarwood Chips Infused with Kannauj Attars",
    notesEn: "Dark Resin · Rose & Saffron · Warm Amber",
    notesAr: "راتينج داكن · ورد وزعفران · عنبر دافئ",
    descEn: "Dark agarwood heartwood chips slowly steeped in our own Kannauj rose, saffron, amber, and sandalwood attars. Zero charcoal dust — pure resinous fragrance for hospitality and luxury retail.",
    descAr: "رقائق عود داكنة مشبعة بدهن الورد القنوجي والزعفران والعنبر والصندل الطبيعي، مثالية للضيافة الفاخرة.",
    image: "./assets/royal-bakhoor.webp",
    hasVariants: true,
    basePriceUsd: 165,
    variants: [
      { label: "500g Jar", priceUsd: 165 },
      { label: "1kg Export Pack", priceUsd: 310 },
      { label: "5kg Bulk Carton", priceUsd: 1390 }
    ],
    active: true
  }
];
