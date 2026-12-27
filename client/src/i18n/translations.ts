export type Lang = "en" | "ar";

export const HERO_IMG =
  "/manus-storage/public/async-images/AQIXGVRwtTKRkUXREb9bPZ/image-1.webp";
// Previous hero artwork kept for the About section founder card
export const ABOUT_IMG =
  "/manus-storage/public/async-images/lJtY0AVx3rUmwPKeXMaxi0/image-1.webp";
export const GAME_IMGS = [
  "/manus-storage/public/async-images/lJtY0AVx3rUmwPKeXMaxi0/image-2.webp",
  "/manus-storage/public/async-images/lJtY0AVx3rUmwPKeXMaxi0/image-3.webp",
  "/manus-storage/public/async-images/lJtY0AVx3rUmwPKeXMaxi0/image-4.webp",
];

const en = {
  dir: "ltr",
  langName: "English",
  switchLabel: "العربية",
  brand: "VOL",
  brandAccent: "NIX",
  nav: {
    games: "Games",
    about: "About",
    services: "Services",
    contact: "Contact",
  },
  hero: {
    badge: "Independent Gaming Studio",
    titleTop: "We Craft",
    titleAccent: "Worlds",
    titleBottom: "You'll Love to Play",
    subtitle:
      "VOLNIX is a creative gaming studio building unforgettable adventures — from neon racers to epic desert quests and deep-space battles.",
    ctaGames: "Explore Our Games",
    ctaContact: "Get in Touch",
    statPlayers: "Happy Players",
    statGames: "Games & Worlds",
    statPassion: "Passion for Play",
  },
  games: {
    eyebrow: "Our Games",
    title: "Featured Titles",
    subtitle:
      "Every VOLNIX title is hand-crafted with bold art, thrilling gameplay and stories players remember.",
    playNow: "No Updates",
    statusNote: "No updates at the moment — we don't have games in progress right now. New projects will be announced here soon. Stay tuned!",
    items: [
      {
        title: "Neon Drift Legends",
        genre: "Arcade Racing",
        desc: "Burn rubber through rain-soaked neon streets. Master drift physics, upgrade your ride and own the night in the fastest street racing scene ever built.",
        tags: ["Racing", "Multiplayer", "Night City"],
      },
      {
        title: "Desert Quest: Golden Sands",
        genre: "Action Adventure",
        desc: "Journey across golden dunes and ancient temples with a legendary glowing sword. Uncover lost treasures and face the guardians of the desert.",
        tags: ["Adventure", "Story", "Exploration"],
      },
      {
        title: "Galaxy Defense Force",
        genre: "Space Shooter",
        desc: "Pilot the last starfighter defending Earth from a meteor storm. Blast waves of enemies across stunning nebulae in pure arcade action.",
        tags: ["Shooter", "Sci-Fi", "Arcade"],
      },
    ],
  },
  about: {
    eyebrow: "About the Studio",
    title: "Born from a Love of Games",
    paragraphs: [
      "VOLNIX was founded and is managed by Yaseen Ebrahim Elshafey — a creator who believes games are the most powerful form of interactive storytelling. What started as a single passion project has grown into a studio dedicated to crafting worlds players truly love.",
      "We combine bold visual art, tight gameplay and heartfelt stories. Every level we design, every character we draw and every line of code we write is driven by one goal: making players smile, compete and come back for more.",
    ],
    founderName: "Yaseen Ebrahim Elshafey",
    founderRole: "Founder & Studio Manager",
    founderQuote: "Games are not just code — they are adventures waiting to be lived.",
    values: [
      { title: "Player First", desc: "Every decision starts with the player experience." },
      { title: "Bold Creativity", desc: "We dare to try new art, mechanics and worlds." },
      { title: "Craft & Quality", desc: "Polished gameplay in every single release." },
    ],
  },
  services: {
    eyebrow: "What We Do",
    title: "Studio Services",
    subtitle: "From the first sketch to the final launch — VOLNIX builds complete gaming experiences.",
    items: [
      {
        title: "Game Development",
        desc: "Full-cycle development of mobile, PC and web games — design, programming, art and testing under one roof.",
      },
      {
        title: "Game Art & Design",
        desc: "Characters, worlds, UI and key art with a signature bold style that makes every title instantly recognizable.",
      },
      {
        title: "Interactive Experiences",
        desc: "Playable web experiences, prototypes and interactive demos that bring ideas to life fast.",
      },
      {
        title: "Studio Consulting",
        desc: "Guidance on game ideas, gameplay balancing and production pipelines for creators and teams.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact Us",
    title: "Let's Build Something Playable",
    subtitle:
      "Have a game idea, a partnership question, or just want to say hi? Reach out — we'd love to hear from you.",
    name: "Your name",
    email: "Email address",
    message: "Tell us about your idea…",
    send: "Send Message",
    sent: "Thank you! Your message app is opening…",
    emailLabel: "Email us at",
    studioLabel: "The Studio",
    studioValue: "VOLNIX Studio",
  },
  footer: {
    credit: "Founded and managed by",
    founder: "Yaseen Ebrahim Elshafey",
    rights: "All rights reserved.",
    madeWith: "Crafted with passion for players everywhere.",
  },
};

const ar = {
  dir: "rtl",
  langName: "العربية",
  switchLabel: "English",
  brand: "VOL",
  brandAccent: "NIX",
  nav: {
    games: "الألعاب",
    about: "من نحن",
    services: "خدماتنا",
    contact: "تواصل معنا",
  },
  hero: {
    badge: "استوديو ألعاب مستقل",
    titleTop: "نصنع",
    titleAccent: "عوالم",
    titleBottom: "ستعشق اللعب فيها",
    subtitle:
      "استوديو VOLNIX هو استوديو إبداعي يبني مغامرات لا تُنسى — من سباقات النيون إلى رحلات الصحراء الملحمية ومعارك الفضاء العميق.",
    ctaGames: "اكتشف ألعابنا",
    ctaContact: "تواصل معنا",
    statPlayers: "لاعب سعيد",
    statGames: "لعبة وعالم",
    statPassion: "شغف باللعب",
  },
  games: {
    eyebrow: "ألعابنا",
    title: "ألعاب مميزة",
    subtitle:
      "كل لعبة من ألعاب VOLNIX مصممة بعناية بفن جريء ولعب مشوق وقصص لا ينساها اللاعبون.",
    playNow: "لا تحديثات",
    statusNote: "لا توجد تحديثات حاليًا — لا توجد ألعاب قيد التطوير الآن. سيتم الإعلان عن مشاريع جديدة هنا قريبًا. ترقّبونا!",
    items: [
      {
        title: "أساطير دريفت النيون",
        genre: "سباقات أركيد",
        desc: "انطلق بسرعة فائقة في شوارع النيون الممطرة. أتقن فيزياء الانجراف، طوّر سيارتك وسيطر على الليل في أسرع مشهد سباقات شوارع على الإطلاق.",
        tags: ["سباقات", "لعب جماعي", "مدينة ليلية"],
      },
      {
        title: "مهمة الصحراء: الرمال الذهبية",
        genre: "مغامرات أكشن",
        desc: "اعبر الكثبان الذهبية والمعابد القديمة بسيف أسطوري متوهج. اكتشف الكنوز المفقودة وواجه حراس الصحراء.",
        tags: ["مغامرات", "قصة", "استكشاف"],
      },
      {
        title: "قوة دفاع المجرة",
        genre: "إطلاق نار فضائي",
        desc: "قُد آخر مقاتلة فضائية للدفاع عن الأرض ضد عاصفة النيازك. دمّر موجات الأعداء عبر سُدم مذهلة في أكشن أركيد خالص.",
        tags: ["إطلاق نار", "خيال علمي", "أركيد"],
      },
    ],
  },
  about: {
    eyebrow: "عن الاستوديو",
    title: "وُلد من حب الألعاب",
    paragraphs: [
      "تأسس استوديو VOLNIX ويديره ياسين إبراهيم الشافعي — صانع يؤمن بأن الألعاب هي أقوى أشكال السرد التفاعلي. ما بدأ كمشروع شغف فردي نما ليصبح استوديو مكرّسًا لصناعة عوالم يحبها اللاعبون حقًا.",
      "نجمع بين الفن البصري الجريء واللعب المتقن والقصص الصادقة. كل مستوى نصممه وكل شخصية نرسمها وكل سطر برمجي نكتبه يقوده هدف واحد: إسعاد اللاعبين وجعلهم يعودون دائمًا للمزيد.",
    ],
    founderName: "ياسين إبراهيم الشافعي",
    founderRole: "المؤسس ومدير الاستوديو",
    founderQuote: "الألعاب ليست مجرد كود — إنها مغامرات بانتظار أن تُعاش.",
    values: [
      { title: "اللاعب أولًا", desc: "كل قرار يبدأ من تجربة اللاعب." },
      { title: "إبداع جريء", desc: "نجرؤ على تجربة فن وآليات وعوالم جديدة." },
      { title: "حرفية وجودة", desc: "لعب مصقول في كل إصدار." },
    ],
  },
  services: {
    eyebrow: "ماذا نقدم",
    title: "خدمات الاستوديو",
    subtitle: "من أول رسمة حتى الإطلاق النهائي — يبني VOLNIX تجارب ألعاب متكاملة.",
    items: [
      {
        title: "تطوير الألعاب",
        desc: "تطوير متكامل لألعاب الجوال والكمبيوتر والويب — التصميم والبرمجة والفن والاختبار تحت سقف واحد.",
      },
      {
        title: "فن وتصميم الألعاب",
        desc: "شخصيات وعوالم وواجهات وفن رئيسي بأسلوب جريء يميز كل لعبة فورًا.",
      },
      {
        title: "تجارب تفاعلية",
        desc: "تجارب ويب قابلة للعب ونماذج أولية وعروض تفاعلية تجسّد الأفكار بسرعة.",
      },
      {
        title: "استشارات الاستوديو",
        desc: "إرشادات حول أفكار الألعاب وتوازن اللعب وخطوط الإنتاج للمبدعين والفرق.",
      },
    ],
  },
  contact: {
    eyebrow: "تواصل معنا",
    title: "لنبنِ شيئًا قابلًا للعب",
    subtitle: "لديك فكرة لعبة أو سؤال شراكة أو تريد فقط أن تقول مرحبًا؟ تواصل معنا — يسعدنا سماعك.",
    name: "اسمك",
    email: "البريد الإلكتروني",
    message: "أخبرنا عن فكرتك…",
    send: "إرسال الرسالة",
    sent: "شكرًا لك! سيُفتح تطبيق البريد…",
    emailLabel: "راسلنا على",
    studioLabel: "الاستوديو",
    studioValue: "استوديو VOLNIX",
  },
  footer: {
    credit: "أسّسه ويديره",
    founder: "Yaseen Ebrahim Elshafey",
    rights: "جميع الحقوق محفوظة.",
    madeWith: "صُنع بشغف للاعبين في كل مكان.",
  },
};

export type Translation = typeof en;
export const translations: Record<Lang, Translation> = { en, ar };
