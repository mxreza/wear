import type { RailGarment } from "@/components/ui/product-rail-gallery";

// ─────────────────────────────────────────────────────────────────────────────
// ALL page copy lives here. Components only render what this file provides.
// Images: put files in /public/images and set `image: "/images/<name>.jpg"`.
// When `image` is empty, a tinted placeholder with `imageLabel` is shown instead.
// Text in [brackets] is a placeholder for a fact we don't have yet — replace it.
// Current photos are temporary Pexels stock photos (see public/images/CREDITS.md).
// ─────────────────────────────────────────────────────────────────────────────

/** Brand name (provisional). Change it here and it changes everywhere. */
export const BRAND_NAME = "مهرپوش";

/** Canonical site URL for SEO, Open Graph, sitemap and robots.txt. Update when a custom domain is connected. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.mehrpoush.ir";

export const brand = {
  name: BRAND_NAME,
  englishName: "Mehrpoosh",
  fullName: `کارگاه پوشاک پزشکی ${BRAND_NAME}`,
  tagline: "البسه بیمارستانی و پزشکی",
  englishTagline: "Medical Apparel & Textiles",
  monogram: "م",
  logo: "/images/logo-mark.png",
  description: "پوشاک بیمار، لباس جراحی و پک بیمار؛ دوخته‌شده در کارگاهی در همدان.",
  madeIn: "تولید در همدان",
  ogImage: "/images/og-card.jpg",
};

export const contact = {
  person: "خانم پریسا طاهری",
  role: "مدیر کارگاه",
  phoneDisplay: "۰۹۳۰ ۱۷۷ ۵۱۳۳",
  phoneTel: "09301775133",
  whatsapp: "", // e.g. "https://wa.me/989301775133" — button appears when set
  eitaa: "", // e.g. "https://eitaa.com/<id>" — button appears when set
};

export const nav = [
  { href: "#collections", label: "مجموعه‌ها" },
  { href: "#pack", label: "پک بیمار" },
  { href: "#craft", label: "کارگاه" },
  { href: "#lookbook", label: "نمونه‌کارها" },
  { href: "#contact", label: "تماس" },
];

export const cta = {
  primary: "تماس برای سفارش",
  lookbook: "دیدن نمونه‌کارها",
};

export const hero = {
  eyebrow: "Atelier",
  title: "دوختی در شأن بیمار و درمانگر",
  text: "پوشاک بیمار، لباس جراحی و پک بیمار؛ دوخته‌شده در کارگاه ما برای بیمارستان‌ها و مراکز درمانی.",
  image: "/images/hero-team.webp",
  imageLabel: "پنج نفر از کادر درمان با لباس فرم و کلاه، در رنگ‌های طوسی، آبی، سبز زیتونی و کرم",
};

export const statement = {
  text: "هر لباسی که از کارگاه ما بیرون می‌رود، پیش از آن‌که به بیمار یا پزشک برسد، از دست یک خیاط گذشته است. برش دقیق، دوخت تمیز، و سفارشی که در تعداد بالا هم یکدست می‌ماند.",
};

/** Section headers: Latin italic number + Persian label. */
export const sections = {
  collections: { no: "No. 01", en: "Collection", label: "مجموعه‌ها", title: "چهار مجموعه، یک دست دوزنده" },
  lookbook: { no: "No. 02", en: "Lookbook", label: "نمونه‌کارها", title: "از میز برش تا بخش درمان" },
  pack: { no: "No. 03", en: "New", label: "پک بیمار" },
  craft: { no: "No. 04", en: "Atelier", label: "کارگاه", title: "هر قطعه، پنج مرحله زیر دست خیاط" },
  atelier: { no: "No. 05", en: "About", label: "درباره‌ی کارگاه" },
  clients: { no: "No. 06", en: "Clients", label: "مشتریان" },
  contact: { no: "No. 07", en: "Contact", label: "تماس" },
};

export type CollectionId = "staff" | "patient" | "disposable" | "baby" | "pack";

export type Collection = {
  id: CollectionId;
  name: string;
  text: string;
  materials: string[];
  /** Label shown beside the `materials` line (defaults to «دسته‌ها»). */
  materialsLabel?: string;
  image: string;
  imageLabel: string;
  /** White-background product shot: show it whole instead of cropping. */
  imageContain?: boolean;
  isNew?: boolean;
};

export const collections: Collection[] = [
  {
    id: "staff",
    name: "البسه کادر درمان (پزشکی و پرستاری)",
    text: "شامل: روپوش پزشکی و آزمایشگاهی، اسکراب پزشکی و جراحی (بلوز و شلوار)، کلاه‌های جراحی و کادر درمان.",
    materials: ["روپوش پزشکی", "اسکراب", "کلاه جراحی"],
    materialsLabel: "زیرمجموعه",
    image: "/images/collection-staff-new.webp",
    imageContain: true,
    imageLabel: "روپوش سفید پزشکی، ست اسکراب سرمه‌ای و کلاه‌های جراحی",
  },
  {
    id: "patient",
    name: "لباس بیمار بستری (پارچه‌ای / تترون)",
    text: "شامل: ست‌های بلوز و شلوار بیمارستانی چندبارمصرف و تترون (ست مردانه، ست زنانه و زایشگاهی، ست اطفال/کودک).",
    materials: ["ست مردانه", "ست زنانه و زایشگاهی", "ست اطفال و کودک"],
    materialsLabel: "زیرمجموعه",
    image: "/images/collection-patient.webp",
    imageContain: true,
    imageLabel: "ست‌های بلوز و شلوار بیمارستانی تترون مردانه، زنانه و کودک",
  },
  {
    id: "disposable",
    name: "البسه یکبارمصرف بیمارستانی و کلینیکی",
    text: "شامل: گان تک بیمار (پشت‌باز)، ست کامل بیمار (گان، کلاه و شلوار)، ست کامل MRI (بلوز یقه‌هفت بدون فلز، شلوار و کلاه) و گان جراحی اتاق عمل (آستین‌بلند مچ کشبافت).",
    materials: ["گان تک بیمار", "ست کامل بیمار", "ست MRI", "گان جراحی"],
    materialsLabel: "زیرمجموعه",
    image: "/images/collection-disposable.webp",
    imageContain: true,
    imageLabel: "گان تک بیمار، ست کامل بیمار، ست MRI و گان جراحی یکبارمصرف",
  },
  {
    id: "baby",
    name: "منسوجات و کالای نوزاد (زایشگاهی و خانگی)",
    text: "شامل: کهنه و پوشک پارچه‌ای و نخی تترا نوزاد (به‌صورت بسته‌ای و بازشده)، کلاه و پارچه‌های نخی دورپیچ نوزادی.",
    materials: ["کهنه و پوشک تترا", "کلاه نوزادی", "دورپیچ نخی"],
    materialsLabel: "زیرمجموعه",
    image: "/images/collection-baby.webp",
    imageContain: true,
    imageLabel: "کهنه و پوشک پارچه‌ای تترا نوزاد، کلاه و پارچه‌های نخی دورپیچ",
    isNew: true,
  },
];

/** `contain`: white-background product shot — shown whole instead of cropped. */
export type ProductImage = { src: string; label: string; contain?: boolean };

export type Product = {
  slug: string; // URL: /products/<slug>/
  title: string;
  collection: CollectionId;
  fabric: string;
  use: string;
  type: string;
  summary: string;
  description: string[];
  details: string[];
  /** First image is the cover (lookbook + top of the product page). */
  images: ProductImage[];
};

const ORDER_NOTE = "مدل، رنگ و سایز را پیش از دوخت با شما نهایی می‌کنیم تا سفارش در تعداد بالا هم یکدست بماند. فقط سفارش عمده می‌پذیریم.";

/** Every product gets its own page and a place in the lookbook. */
export const products: Product[] = [
  {
    slug: "disposable-patient-gown",
    title: "گان تک بیمار یکبارمصرف",
    collection: "disposable",
    fabric: "اسپان‌باند ۳۵ تا ۴۰ گرم",
    use: "کلینیک‌ها، سونوگرافی و معاینات سرپایی",
    type: "یکبارمصرف",
    summary: "پیراهن بلند و سبک یکبارمصرف بدون شلوار و کلاه؛ مدل پشت‌باز یا کیمونو بنددار.",
    description: [
      "قد تا حدود زانو، آستین کوتاه یا سه‌ربع، به‌صورت پشت‌باز یا مدل کیمونو (بنددار در کمر و گردن) بدون دکمه و زیپ.",
      "از پارچه‌ی بی‌بافت اسپان‌باند (معمولاً گرماژ ۳۵ تا ۴۰ گرم، در رنگ‌های آبی روشن، سرمه‌ای یا صورتی) و با دوخت سردوز یا التراسونیک تولید می‌شود.",
      "کاربرد: کلینیک‌های لیزر و زیبایی، سونوگرافی، معاینات سرپایی، ماموگرافی، تزریقات و آماده‌سازی سریع بیمار.",
      ORDER_NOTE,
    ],
    details: ["اسپان‌باند ۳۵ تا ۴۰ گرم", "پشت‌باز یا کیمونو بنددار", "بدون دکمه و زیپ", "آستین کوتاه یا سه‌ربع", "دوخت سردوز یا التراسونیک", "سفارش عمده"],
    images: [
      { src: "/images/products/disposable-patient-gown-model.webp", label: "تن‌خور گان تک بیمار یکبارمصرف آبی روشن روی مدل", contain: true },
      { src: "/images/products/disposable-patient-gown.webp", label: "نمای تخت گان تک بیمار یکبارمصرف آبی روشن مدل کیمونو بنددار", contain: true },
      { src: "/images/products/disposable-patient-gown-angle.webp", label: "نمای زاویه‌دار ۴۵ درجه‌ی گان تک بیمار یکبارمصرف", contain: true },
      { src: "/images/products/disposable-patient-gown-back.webp", label: "نمای پشت گان تک بیمار پشت‌باز با بندهای پشت گردن و کمر", contain: true },
    ],
  },
  {
    slug: "disposable-surgeon-gown",
    title: "گان جراحی یکبارمصرف (آستین‌بلند مچ کشبافت)",
    collection: "disposable",
    fabric: "اسپان‌باند / SMS",
    use: "اتاق عمل و جراحی‌های سرپایی",
    type: "یکبارمصرف",
    summary: "گان جراحی یکبارمصرف آستین‌بلند به رنگ آبی فیروزه‌ای با مچ کشبافت سفید و بند پشت گردن و کمر.",
    description: [
      "گان جراحی یکبارمصرف اتاق عمل به رنگ آبی فیروزه‌ای با آستین بلند، مچ کشبافت پنبه‌ای سفید برای فیکس‌شدن زیر دستکش جراحی، و بندهای پشت گردن و کمر برای بستن سریع و مطمئن.",
      "سبک، تنفس‌پذیر و مقاوم در برابر پاشش؛ مناسب استفاده در اتاق عمل، کلینیک‌های جراحی سرپایی و مراکز درمانی بدون نیاز به شست‌وشو.",
      ORDER_NOTE,
    ],
    details: ["یکبارمصرف", "آستین‌بلند با مچ کشبافت سفید", "بند پشت گردن و کمر", "رنگ آبی فیروزه‌ای", "مناسب اتاق عمل و جراحی سرپایی", "سفارش عمده"],
    images: [
      { src: "/images/products/disposable-surgeon-gown.webp", label: "گان جراحی یکبارمصرف آبی فیروزه‌ای آستین‌بلند با مچ کشبافت سفید", contain: true },
    ],
  },
  {
    slug: "patient-set",
    title: "ست کامل بیمار یکبارمصرف (گان، شلوار و کلاه)",
    collection: "disposable",
    fabric: "اسپان‌باند ۳۸ یا ۴۰ گرم",
    use: "اتاق عمل، جراحی‌های سرپایی و بستری کوتاه‌مدت",
    type: "یکبارمصرف",
    summary: "پک بهداشتی سه‌تکه شامل گان بیمار، شلوار هم‌جنس و کلاه یکبارمصرف در بسته‌بندی سلفونی بهداشتی.",
    description: [
      "شامل گان آستین‌کوتاه (پشت‌باز یا کیمونو بنددار)، شلوار راسته کمرکش یکبارمصرف و کلاه کشی آکاردئونی (یا کلاه معمولی).",
      "تماماً از اسپان‌باند تنفس‌پذیر و غیرشفاف (گرماژ ۳۸ یا ۴۰ گرم) دوخته شده و در بسته‌بندی سلفونی بهداشتی عرضه می‌شود.",
      "کاربرد: ورود بیمار به اتاق عمل، جراحی‌های سرپایی و زیبایی، آندوسکوپی و بستری‌های کوتاه‌مدت که نیاز به پوشش کامل بدن و موهاست.",
      ORDER_NOTE,
    ],
    details: ["سه‌تکه: گان، شلوار و کلاه", "اسپان‌باند ۳۸ یا ۴۰ گرم غیرشفاف", "کلاه کشی آکاردئونی یا معمولی", "بسته‌بندی سلفونی بهداشتی", "سفارش عمده"],
    images: [
      { src: "/images/products/disposable-patient-set-model.webp", label: "تن‌خور ست کامل بیمار یکبارمصرف آبی روشن شامل گان، شلوار و کلاه", contain: true },
      { src: "/images/products/disposable-patient-set-blue.webp", label: "نمای تخت ست کامل بیمار یکبارمصرف آبی روشن: گان بنددار، شلوار و کلاه آکاردئونی", contain: true },
      { src: "/images/products/disposable-patient-set-angle.webp", label: "نمای زاویه‌دار ۴۵ درجه‌ی ست کامل بیمار یکبارمصرف آبی روشن", contain: true },
      { src: "/images/products/disposable-patient-set-round-cap.webp", label: "مدل ست کامل بیمار یکبارمصرف با کلاه ساده هم‌رنگ", contain: true },
      { src: "/images/products/patient-set-1.webp", label: "ست گان، کلاه و شلوار بیمار یکبارمصرف به رنگ سرمه‌ای", contain: true },
    ],
  },
  {
    slug: "mri-set",
    title: "ست کامل MRI و تصویربرداری",
    collection: "disposable",
    fabric: "اسپان‌باند بدون فلز",
    use: "مراکز تصویربرداری، MRI، سی‌تی‌اسکن و رادیولوژی",
    type: "یکبارمصرف",
    summary: "ست سه‌تکه‌ی یکبارمصرف (بلوز، شلوار و کلاه) اختصاصاً طراحی‌شده برای اتاق‌های تصویربرداری، بدون هرگونه قطعه فلزی.",
    description: [
      "به‌جای گان بلند، یک بلوز جلوبسته با یقه‌هفت (با قد استاندارد حدود ۸۰ سانتی‌متر)، شلوار کمرکش و کلاه دارد.",
      "مهم‌ترین اصل دوخت آن نبودِ مطلق هرگونه قطعه فلزی (دکمه فلزی، زیپ، قزن یا سگک) است. از اسپان‌باند با گرماژ مناسب (معمولاً رنگ سرمه‌ای یا آبی تیره برای دید نداشتن) دوخته می‌شود.",
      "کاربرد: مراکز تصویربرداری پزشکی برای انجام MRI، سی‌تی‌اسکن و رادیولوژی (جلوگیری از تداخل با میدان مغناطیسی دستگاه و حفظ راحتی بیمار روی تخت).",
      ORDER_NOTE,
    ],
    details: ["سه‌تکه: بلوز یقه‌هفت، شلوار و کلاه", "کاملاً بدون قطعه فلزی", "اسپان‌باند غیرشفاف رنگ تیره", "مناسب MRI، سی‌تی‌اسکن و رادیولوژی", "سفارش عمده"],
    images: [
      { src: "/images/products/mri-set-model.webp", label: "تن‌خور ست کامل MRI یکبارمصرف سرمه‌ای روی مدل", contain: true },
      { src: "/images/products/mri-set-navy.webp", label: "نمای تخت ست کامل MRI یکبارمصرف سرمه‌ای: بلوز یقه‌هفت بدون فلز، شلوار و کلاه", contain: true },
      { src: "/images/products/mri-set-angle.webp", label: "نمای زاویه‌دار ۴۵ درجه‌ی ست کامل MRI یکبارمصرف سرمه‌ای", contain: true },
      { src: "/images/products/mri-set-alt.webp", label: "چیدمان کامل ست MRI سرمه‌ای شامل بلوز یقه‌هفت، شلوار و کلاه", contain: true },
    ],
  },
  {
    slug: "patient-blue-clover",
    title: "ست بیمار بستری مردانه (طرح چهارپر آبی)",
    collection: "patient",
    fabric: "تترون / فلامنت بیمارستانی",
    use: "بخش بستری مردان، داخلی، قلب، ارتوپدی و ICU/CCU",
    type: "چندبارمصرف",
    summary: "ست بلوز و شلوار پارچه‌ای چندبارمصرف مخصوص آقایان بستری در بیمارستان؛ طرح چهارپر آبی.",
    description: [
      "پیراهن آستین‌کوتاه (یا بلند در مدل زمستانی) با یقه‌ی انگلیسی، جلو دکمه‌دار و یک جیب روی سینه، همراه با شلوار کمرکش راحت و آزاد.",
      "دوخته‌شده از پارچه‌ی تترون یا فلامنت بیمارستانی؛ سبک، خنک، طرح‌دار در رنگ‌های آبی یا طوسی و مقاوم در برابر شست‌وشو با وایتکس و اتوکلاو.",
      "کاربرد: بخش‌های بستری عمومی مردان، داخلی، قلب، ارتوپدی و مراقبت‌های ویژه (ICU/CCU).",
      ORDER_NOTE,
    ],
    details: ["یقه‌ی انگلیسی جلو دکمه‌دار", "جیب روی سینه", "شلوار کمرکش راحت و آزاد", "تترون یا فلامنت بیمارستانی", "مقاوم در برابر شست‌وشو و اتوکلاو", "سفارش عمده"],
    images: [
      { src: "/images/products/patient-blue-clover-1.webp", label: "نمای کامل ست بیمار مردانه طرح چهارپر آبی روی مدل", contain: true },
      { src: "/images/products/patient-blue-clover-2.webp", label: "نمای تخت پیراهن و شلوار طرح چهارپر آبی", contain: true },
      { src: "/images/products/patient-blue-clover-3.webp", label: "نمای زاویه‌دار و تاشده‌ی ست طرح چهارپر آبی", contain: true },
      { src: "/images/products/patient-blue-clover-4.webp", label: "نمای نزدیک یقه، دکمه‌ها، جیب و بافت طرح چهارپر آبی", contain: true },
    ],
  },
  {
    slug: "patient-blue-micro",
    title: "ست بیمار بستری مردانه (طرح ریزنقش آبی)",
    collection: "patient",
    fabric: "تترون / فلامنت بیمارستانی",
    use: "بخش بستری مردان، داخلی، قلب، ارتوپدی و ICU/CCU",
    type: "چندبارمصرف",
    summary: "ست بلوز و شلوار پارچه‌ای چندبارمصرف مخصوص آقایان بستری در بیمارستان؛ طرح ریزنقش آبی.",
    description: [
      "پیراهن آستین‌کوتاه (یا بلند در مدل زمستانی) با یقه‌ی انگلیسی، جلو دکمه‌دار و یک جیب روی سینه، همراه با شلوار کمرکش راحت و آزاد.",
      "دوخته‌شده از پارچه‌ی تترون یا فلامنت بیمارستانی؛ سبک، خنک، طرح‌دار در رنگ‌های آبی یا طوسی و مقاوم در برابر شست‌وشو با وایتکس و اتوکلاو.",
      "کاربرد: بخش‌های بستری عمومی مردان، داخلی، قلب، ارتوپدی و مراقبت‌های ویژه (ICU/CCU).",
      ORDER_NOTE,
    ],
    details: ["یقه‌ی انگلیسی جلو دکمه‌دار", "جیب روی سینه", "شلوار کمرکش راحت و آزاد", "تترون یا فلامنت بیمارستانی", "مقاوم در برابر شست‌وشو و اتوکلاو", "سفارش عمده"],
    images: [
      { src: "/images/products/patient-blue-micro-1.webp", label: "نمای کامل ست بیمار مردانه طرح ریزنقش آبی روی مدل", contain: true },
      { src: "/images/products/patient-blue-micro-2.webp", label: "نمای تخت پیراهن و شلوار طرح ریزنقش آبی", contain: true },
      { src: "/images/products/patient-blue-micro-3.webp", label: "نمای زاویه‌دار ست طرح ریزنقش آبی", contain: true },
      { src: "/images/products/patient-blue-micro-4.webp", label: "نمای نزدیک یقه، نوار دوزی، دکمه‌ها و جیب طرح ریزنقش آبی", contain: true },
    ],
  },
  {
    slug: "patient-pink-trim",
    title: "ست بیمار بستری زنانه و زایشگاهی (بارداری)",
    collection: "patient",
    fabric: "تترون / پوپلین لطیف",
    use: "بخش بستری زنان و زایشگاه",
    type: "چندبارمصرف",
    summary: "ست بلوز (یا تونیک) و شلوار پارچه‌ای چندبارمصرف برای بانوان و مادران باردار با نوار دوزی صورتی و کلاه هم‌طرح.",
    description: [
      "بلوز نسبت به مدل مردانه بلندتر، آستین بلند یا سه‌ربع، جلو تمام‌دکمه (در مدل‌های زایشگاهی کاربردی برای شیردهی و معاینه) و با برش آزاد و گشاد در قسمت شکم دوخته می‌شود؛ شلوار نیز کمرکش پهن و نرم دارد تا به شکم فشار نیاورد.",
      "دوخته‌شده از پارچه‌ی تترون یا پوپلین لطیف (معمولاً به رنگ صورتی، یاسی یا گل‌بهی).",
      "کاربرد: بخش بستری زنان، بخش زایشگاه، مراقبت‌های قبل و بعد از زایمان و جراحی‌های زنان.",
      ORDER_NOTE,
    ],
    details: ["بلوز بلند جلو تمام‌دکمه", "آستین بلند یا سه‌ربع", "شلوار کمرکش پهن و نرم", "کلاه هم‌طرح با نوار دوزی صورتی", "تترون یا پوپلین لطیف", "سفارش عمده"],
    images: [
      { src: "/images/products/patient-pink-trim-1.webp", label: "نمای کامل ست بیمار زنانه نوار دوزی صورتی با کلاه روی مدل", contain: true },
      { src: "/images/products/patient-pink-trim-2.webp", label: "نمای تخت ست سه‌تکه‌ی بیمار زنانه نوار دوزی صورتی با یقه‌ی برگردان", contain: true },
      { src: "/images/products/patient-pink-trim-3.webp", label: "نمای زاویه‌دار ست سه‌تکه‌ی بیمار زنانه نوار دوزی صورتی با یقه‌ی گرد", contain: true },
    ],
  },
  {
    slug: "patient-women-pink",
    title: "ست بیمار بستری زنانه و زایشگاهی (صورتی کلاسیک)",
    collection: "patient",
    fabric: "تترون / پوپلین لطیف",
    use: "بخش بستری زنان و زایشگاه",
    type: "چندبارمصرف",
    summary: "ست دو‌تکه‌ی صورتی طرح‌دار شامل بلوز آستین‌بلند یقه‌انگلیسی جلو تمام‌دکمه و شلوار کمرکش پهن و راحت.",
    description: [
      "ست دو‌تکه‌ی بیمار زنانه و زایشگاهی با بلوز آستین‌بلند یقه‌انگلیسی، جلو تمام‌دکمه (کاربردی برای شیردهی و معاینه) و برش آزاد و راحت، همراه با شلوار کمرکش پهن و نرم.",
      "دوخته‌شده از پارچه‌ی تترون یا پوپلین لطیف به رنگ صورتی ملایم با طرح ریزنقش؛ سبک، تنفس‌پذیر و مقاوم در برابر شست‌وشوی مکرر.",
      "کاربرد: بخش بستری زنان، بخش زایشگاه، مراقبت‌های قبل و بعد از زایمان و جراحی‌های زنان.",
      ORDER_NOTE,
    ],
    details: ["دو‌تکه: بلوز و شلوار", "رنگ صورتی ملایم طرح ریزنقش", "یقه‌انگلیسی جلو تمام‌دکمه", "شلوار کمرکش پهن و راحت", "تترون یا پوپلین لطیف", "سفارش عمده"],
    images: [
      { src: "/images/products/patient-women-pink.webp", label: "نمای تخت ست بیمار بستری زنانه و زایشگاهی صورتی طرح‌دار", contain: true },
    ],
  },
  {
    slug: "patient-kids",
    title: "ست بیمار بستری کودک (اطفال)",
    collection: "patient",
    fabric: "تترون نخی لطیف",
    use: "بخش بستری اطفال و کودکان",
    type: "چندبارمصرف",
    summary: "ست بلوز و شلوار پارچه‌ای در سایزبندی خردسال و کودک با رنگ ملایم و ضدحساسیت.",
    description: [
      "مشابه الگوی راحت بستری: بلوز جلو دکمه‌دار با یقه‌ی نرم و شلوار کمرکش بدون فشار در سایزبندی خردسال و کودک.",
      "دوخته‌شده از پارچه‌های تترون نخی لطیف‌تر و ضدحساسیت در رنگ‌های آرامش‌بخش (سبز ملایم، زرد، آبی روشن یا طرح‌های کودکانه).",
      "کاربرد: بخش بستری اطفال و کودکان در بیمارستان‌ها و مراکز درمانی.",
      ORDER_NOTE,
    ],
    details: ["سایزبندی خردسال و کودک", "بلوز جلو دکمه‌دار با یقه‌ی نرم", "شلوار کمرکش بدون فشار", "تترون نخی لطیف و ضدحساسیت", "سفارش عمده"],
    images: [
      { src: "/images/products/patient-kids-model.webp", label: "تن‌خور ست بلوز و شلوار بیمار بستری کودک به رنگ سبز ملایم", contain: true },
      { src: "/images/products/patient-kids.webp", label: "نمای تخت ست بلوز و شلوار بیمار بستری کودک به رنگ سبز ملایم طرح‌دار", contain: true },
      { src: "/images/products/patient-kids-angle.webp", label: "نمای زاویه‌دار ست بلوز و شلوار بیمار بستری کودک", contain: true },
    ],
  },
  {
    slug: "staff-scrubs-navy",
    title: "اسکراب پزشکی و اتاق عمل (با کلاه ست)",
    collection: "staff",
    fabric: "ترگال / کجراه / تترون پنبه",
    use: "پزشکان، پرستاران و اتاق عمل",
    type: "چندبارمصرف",
    summary: "لباس فرم دو‌تکه‌ی بلوز و شلوار مخصوص کادر درمان همراه با کلاه پزشکی هم‌رنگ.",
    description: [
      "بلوز آستین‌کوتاه یقه‌هفت (یا یقه گرد/دیپلمات) دارای دو جیب بزرگ پایین و یک جیب روی سینه برای خودکار و ابزار؛ شلوار کمرکش (یا کش و بند) و راسته؛ کلاه در دو مدل پشت‌بنددار یا کشی.",
      "قابل دوخت با پارچه‌های ترگال، کجراه یا پارچه‌های کشی (مثل تترون پنبه یا الیاف یوفلکس) با تنفس بالا و مقاومت در برابر شست‌وشوی مداوم.",
      "مناسب لباس کار روزمره‌ی پزشکان، پرستاران، تکنسین‌های اتاق عمل، دندانپزشکان، ماماها و کادر کلینیک‌های زیبایی و دامپزشکی.",
      ORDER_NOTE,
    ],
    details: ["بلوز آستین‌کوتاه یقه‌هفت", "دو جیب پایین و یک جیب سینه", "شلوار کمرکش و بنددار راسته", "کلاه پشت‌بنددار یا کشی", "ترگال، کجراه، تترون پنبه یا یوفلکس", "سفارش عمده"],
    images: [
      { src: "/images/products/staff-scrubs-navy.webp", label: "ست اسکراب پزشکی و اتاق عمل سرمه‌ای با کلاه پشت‌بنددار", contain: true },
    ],
  },
  {
    slug: "doctor-lab-coat",
    title: "روپوش پزشکی و آزمایشگاهی",
    collection: "staff",
    fabric: "ترگال / کجراه / تترون",
    use: "پزشکان، آزمایشگاه، داروخانه و درمانگاه",
    type: "چندبارمصرف",
    summary: "روپوش سفید آستین‌بلند یقه‌برگردان با برش آزاد، سه جیب کاربردی و مقاوم در برابر شست‌وشوی مکرر.",
    description: [
      "روپوش سفید پزشکی و آزمایشگاهی با یقه‌برگردان، دکمه‌های مقاوم در برابر حرارت اتو و شوینده‌ها، جادکمه‌ی فشرده و سه جیب کاربردی (یک جیب سینه برای خودکار و دو جیب بزرگ پایین). درزهای سرشانه، حلقه آستین و پهلو با دوخت محکم اجرا می‌شوند.",
      "قابل دوخت در سه پارچه‌ی پرمصرف: تترون سبک و خنک (حدود ۱۵۰ تا ۱۸۵ گرم)، ترگال ساده با پوشش کامل و چروک‌پذیری کم (حدود ۲۴۰ گرم) و کجراه سنگین و خوش‌ایست (حدود ۲۸۰ تا ۲۹۰ گرم) با ثبات رنگ بالا در برابر سفیدکننده.",
      "برش آزاد (Comfort Fit) برای آزادی حرکت در شیفت‌های طولانی پزشکان، داروسازان، دانشجویان و پرسنل آزمایشگاه.",
      ORDER_NOTE,
    ],
    details: ["یقه‌برگردان دکمه‌دار", "آستین‌بلند با برش آزاد", "یک جیب سینه و دو جیب بزرگ پایین", "دوخت مقاوم روی درزها و جادکمه", "تترون، ترگال (۲۴۰ گرم) یا کجراه (۲۹۰ گرم)", "مقاوم در برابر شست‌وشوی مکرر", "سفارش عمده"],
    images: [
      { src: "/images/products/doctor-lab-coat.webp", label: "روپوش سفید پزشکی و آزمایشگاهی آستین‌بلند", contain: true },
    ],
  },
  {
    slug: "surgeon-gown-green",
    title: "گان جراح (اتاق عمل)",
    collection: "staff",
    fabric: "ترگال / کجراه / پنبه-پلی‌استر",
    use: "اتاق عمل و تیم جراحی",
    type: "چندبارمصرف",
    summary: "گان جراح آستین‌بلند با پنل تقویتی دو‌لایه‌ی جلو، مچ کشبافت نرم و بند پشت گردن و کمر.",
    description: [
      "گان جراح اتاق عمل به رنگ سبز جراحی (برای کاهش خستگی چشم زیر نور اتاق عمل)، با آستین بلند، مچ کشبافت پنبه‌ای نرم برای فیکس‌شدن مناسب زیر دستکش جراحی، و بندهای محکم پشت گردن و کمر برای تنظیم راحت روی لباس زیرین.",
      "قسمت جلو و سینه‌ی گان دارای پنل دو‌لایه‌ی تقویتی است تا حفاظت بیشتری در برابر تماس با مایعات و ترشحات حین عمل فراهم کند. معمولاً در قد بلند و برش آزاد (فری‌سایز یا سایز بزرگ) دوخته می‌شود.",
      "دوخته‌شده از پارچه‌های متراکم و تنفس‌پذیر مانند ترگال، کجراه یا پنبه-پلی‌استر، مقاوم در برابر شست‌وشوی مداوم با دمای بالا، سفیدکننده و استریل با دستگاه اتوکلاو.",
      ORDER_NOTE,
    ],
    details: ["پنل دو‌لایه‌ی تقویتی جلو", "مچ کشبافت نرم برای فیکس‌شدن زیر دستکش", "بند پشت گردن و کمر", "مقاوم در برابر شست‌وشوی داغ و اتوکلاو", "ترگال، کجراه یا پنبه-پلی‌استر", "رنگ سبز یا آبی جراحی", "سفارش عمده"],
    images: [
      { src: "/images/products/surgeon-gown-green.webp", label: "گان جراح اتاق عمل سبز با مچ کشبافت سفید", contain: true },
      { src: "/images/products/surgeon-gown-green-set.webp", label: "گان جراح اتاق عمل سبز همراه با کلاه و ماسک هم‌رنگ", contain: true },
    ],
  },
  {
    slug: "staff-scrubs-black",
    title: "ست اسکراب پرسنل (مشکی با دوخت زرد)",
    collection: "staff",
    fabric: "ترگال / کجراه / تترون پنبه",
    use: "کادر درمان، کلینیک و دندانپزشکی",
    type: "چندبارمصرف",
    summary: "ست سه‌تکه‌ی مشکی شامل بلوز یقه‌هفت، شلوار کمرکش راسته و کلاه هم‌رنگ با دوخت تقویتی الیک زرد.",
    description: [
      "ست سه‌تکه‌ی پرسنل شامل بلوز آستین‌کوتاه یقه‌هفت با یک جیب سینه و دو جیب بزرگ پایین، شلوار راسته‌ی کمرکش و کلاه پشت‌بنددار هم‌رنگ. در نقاط تحت فشار مانند لبه‌ی جیب‌ها و چاک پهلو از دوخت تقویتی الیک (Bartack) با نخ زرد استفاده شده تا مقاومت در برابر کشش و پارگی در شیفت‌های طولانی بالاتر برود.",
      "قابل دوخت با پارچه‌ی ترگال ساده (حدود ۲۴۰ گرم)، کجراه (حدود ۲۸۰ گرم) یا تترون پنبه؛ غیرشفاف، کم‌چروک و با ایستایی مرتب در شست‌وشوهای مکرر.",
      "مناسب کادر پرستاری، کلینیک‌های زیبایی و دندانپزشکی، داروخانه‌ها و پذیرش مراکز درمانی.",
      ORDER_NOTE,
    ],
    details: ["سه‌تکه: بلوز، شلوار و کلاه", "دوخت تقویتی الیک زرد روی جیب و چاک پهلو", "یقه‌هفت آستین‌کوتاه با سه جیب", "شلوار راسته‌ی کمرکش", "ترگال، کجراه یا تترون پنبه", "کم‌چروک و مقاوم در شست‌وشوی مکرر", "سفارش عمده"],
    images: [
      { src: "/images/products/staff-scrubs-black-1.webp", label: "نمای کامل ست اسکراب پرسنل مشکی با کلاه روی مدل", contain: true },
      { src: "/images/products/staff-scrubs-black-2.webp", label: "نمای تخت ست سه‌تکه‌ی مشکی با جزئیات دوخت زرد روی جیب‌ها", contain: true },
      { src: "/images/products/staff-scrubs-black-3.webp", label: "نمای زاویه‌دار ست مشکی با نوار زرد روی چاک پهلو و جیب", contain: true },
    ],
  },
  {
    slug: "staff-scrubs-white-wrap",
    title: "ست اسکراب پرسنل (سفید چپ‌وراست)",
    collection: "staff",
    fabric: "ترگال / کجراه",
    use: "کادر درمان، پرستاری و کلینیک‌ها",
    type: "چندبارمصرف",
    summary: "ست سه‌تکه‌ی سفید با بلوز چپ‌وراست (Wrap) بنددار، شلوار کمرکش راسته و کلاه هم‌رنگ.",
    description: [
      "ست سه‌تکه‌ی سفید پرسنل شامل بلوز آستین‌کوتاه یقه‌هفت مدل چپ‌وراست (اورلپ) با بند پهلویی، جیب‌های بزرگ پایین، شلوار راسته‌ی کمرکش و کلاه هم‌رنگ. لبه‌های ضربدری جلو با بند کمر در پهلو فیکس می‌شوند تا لباس متناسب با فرم بدن تنظیم شود و در طول شیفت ایستایی مرتبی داشته باشد.",
      "دوخته‌شده از پارچه‌ی ترگال ساده یا کجراه غیرشفاف؛ سبک‌تر در گرماژ ترگال و بادوام‌تر در کجراه، با مقاومت خوب در برابر شست‌وشوی مداوم و اتوکشی.",
      "مناسب پرستاران، ماماها، کادر کلینیک‌های زیبایی، درمانگاه‌ها و بخش‌های بیمارستانی.",
      ORDER_NOTE,
    ],
    details: ["سه‌تکه: بلوز، شلوار و کلاه", "مدل چپ‌وراست با بند پهلویی قابل تنظیم", "جیب‌های کاربردی پایین", "شلوار راسته‌ی کمرکش", "ترگال یا کجراه غیرشفاف", "مقاوم در برابر شست‌وشوی مکرر", "سفارش عمده"],
    images: [
      { src: "/images/products/staff-scrubs-white-wrap-1.webp", label: "نمای کامل ست اسکراب پرسنل سفید چپ‌وراست با کلاه روی مدل", contain: true },
      { src: "/images/products/staff-scrubs-white-wrap-2.webp", label: "نمای تخت ست سه‌تکه‌ی سفید چپ‌وراست با بند پهلو", contain: true },
      { src: "/images/products/staff-scrubs-white-wrap-3.webp", label: "نمای زاویه‌دار ست سفید چپ‌وراست با شلوار و کلاه", contain: true },
    ],
  },
  {
    slug: "baby-tetra",
    title: "کهنه و پوشک پارچه‌ای (تترا) نوزاد",
    collection: "baby",
    fabric: "۱۰۰٪ پنبه تترا",
    use: "بخش نوزادان، زایشگاه و خانگی",
    type: "چندبارمصرف",
    summary: "پارچه و پوشک نخی قابل شست‌وشو و تنفس‌پذیر مخصوص نوزادان از پارچه‌ی ۱۰۰٪ پنبه تترا.",
    description: [
      "تولیدشده از پارچه‌ی ۱۰۰٪ پنبه با بافت مشبک و نرم تترا (با جذب رطوبت بسیار بالا و خشک شدن سریع).",
      "در دو شکل کهنه‌ی مربعی/مستطیلی دورزیگزاگ‌شده (معمولاً در بسته‌های چندعددی) و پوشک پارچه‌ای دوخته‌شده (چندلایه و آناتومیک، گاهی با چسب نرم یا دکمه) عرضه می‌شود.",
      "کاربرد: استفاده در بخش نوزادان و زایشگاه بیمارستان‌ها، پیشگیری از سوختگی و حساسیت پای نوزاد در منزل، و همچنین به‌عنوان خشک‌کن یا پارچه‌ی آروغ‌گیر نوزاد.",
      ORDER_NOTE,
    ],
    details: ["۱۰۰٪ پنبه با بافت تترا", "جذب رطوبت بالا و خشک شدن سریع", "کهنه بسته‌ای یا پوشک آناتومیک", "قابل شست‌وشو و چندبارمصرف", "بخش نوزادان، زایشگاه و منزل", "سفارش عمده"],
    images: [
      { src: "/images/products/baby-tetra-model.webp", label: "پوشک پارچه‌ای تترا نوزاد روی نوزاد", contain: true },
      { src: "/images/products/baby-tetra-angle.webp", label: "نمای زاویه‌دار بسته‌ی کهنه، پارچه تاشده و پوشک آناتومیک تترا نوزاد", contain: true },
      { src: "/images/products/baby-tetra-rolls.webp", label: "نمای تخت بسته‌ی کهنه و پوشک آناتومیک همراه دو رول پارچه تترا", contain: true },
      { src: "/images/products/baby-tetra-velcro.webp", label: "بسته‌ی کهنه، پارچه تاشده و پوشک پارچه‌ای چسبی تترا نوزاد", contain: true },
      { src: "/images/products/baby-tetra.webp", label: "کهنه‌ی بسته‌بندی‌شده و پوشک پارچه‌ای آناتومیک تترا نوزاد", contain: true },
      { src: "/images/collection-baby.webp", label: "مجموعه کهنه و پوشک پارچه‌ای تترا نوزاد، کلاه و پارچه‌های نخی دورپیچ", contain: true },
    ],
  },
  {
    slug: "patient-pack",
    title: "پک بیمار",
    collection: "pack",
    fabric: "کیف اسپان‌باند و طلق PVC",
    use: "پذیرش و بستری بیمار",
    type: "یکبارمصرف / ترکیبی",
    summary: "پک بهداشتی و بستری بیمار در کیف دستی زیپ‌دار اسپان‌باند با پنجره‌ی شفاف PVC؛ با ترکیب قابل تنظیم برای هر بخش.",
    description: [
      "کیف دستی زیپ‌دار از جنس اسپان‌باند مقاوم با دسته و بخش شفاف (طلق PVC) که اجازه می‌دهد اقلام داخل پک بدون باز کردن زیپ دیده شوند و از گم‌شدن لوازم شخصی بیمار در بخش جلوگیری می‌کند.",
      "به‌جای سفارش جداگانه‌ی هر قلم، یک پک بهداشتی آماده تحویل بگیرید: لباس بیمار، دمپایی، حوله، لیوان، مسواک و خمیردندان، شانه، شامپو، تیغ اصلاح و دستمال کاغذی.",
      "ترکیب پک برای بخش‌های مختلف (بستری عمومی، جراحی، زایشگاه و...) به‌صورت جداگانه بسته می‌شود. فقط سفارش عمده می‌پذیریم.",
    ],
    details: ["کیف زیپ‌دار اسپان‌باند با پنجره‌ی شفاف PVC", "لباس بیمار", "دمپایی", "حوله", "لیوان", "مسواک و خمیردندان", "شانه", "شامپو و اقلام بهداشتی", "دستمال کاغذی", "ترکیب قابل تنظیم برای هر بخش"],
    images: [
      { src: "/images/products/patient-pack-bag.webp", label: "پک بسته‌بندی‌شده و آماده‌ی تحویل در کیف دستی زیپ‌دار اسپان‌باند با پنجره‌ی شفاف", contain: true },
      { src: "/images/products/patient-pack-open.webp", label: "پک بازشده و چیدمان تفکیک‌شده‌ی اقلام داخلی شامل کیف، لباس، دمپایی و اقلام بهداشتی", contain: true },
    ],
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (collection: Product["collection"]) => products.filter((p) => p.collection === collection);
export const productHref = (slug: string) => `/products/${slug}/`;
export const collectionById = (id: string) => collections.find((c) => c.id === id);
export const collectionHref = (id: CollectionId) => `/collections/${id}/`;

export const collectionPage = {
  breadcrumbHome: "خانه",
  breadcrumbRoot: "دسته‌بندی‌ها",
  viewAll: "دیدن همه‌ی محصولات این دسته",
  otherCollections: "دیگر دسته‌بندی‌ها",
  back: "بازگشت به دسته‌بندی‌ها",
  countSuffix: "محصول",
};

export const productPage = {
  breadcrumbHome: "خانه",
  galleryLabel: "عکس‌های محصول",
  detailsTitle: "ویژگی‌ها",
  related: "دیگر محصولات این مجموعه",
  back: "بازگشت به نمونه‌کارها",
  call: "تماس برای سفارش این محصول",
  view: "دیدن محصول",
};

export const lookbookLabels = { fabric: "پارچه", use: "کاربرد", type: "نوع" };

export const pack = {
  badge: "مجموعه‌ی جدید",
  title: "هر آنچه بیمار در روز پذیرش نیاز دارد، در یک کیف.",
  text: "به‌جای سفارش جداگانه‌ی هر قلم، یک پک آماده تحویل بگیرید. ترکیب پک را برای هر بخش جداگانه می‌بندیم.",
  items: ["کیف بیمار", "لباس بیمار", "دمپایی", "لیوان", "مسواک و خمیردندان", "شامپو", "تیغ اصلاح", "دستمال کاغذی"],
  cta: "طراحی پک برای بخش شما",
  image: "/images/products/patient-pack-bag.webp",
  imageLabel: "پک بسته‌بندی‌شده و آماده‌ی تحویل در کیف دستی زیپ‌دار اسپان‌باند با پنجره‌ی شفاف",
  secondaryImage: "/images/products/patient-pack-open.webp",
  secondaryImageLabel: "پک بازشده و چیدمان تفکیک‌شده‌ی اقلام داخلی شامل کیف، لباس، دمپایی و اقلام بهداشتی",
};

export const craftSteps = [
  { en: "Pattern", title: "الگو", text: "الگوی هر سایز پیش از برش آماده و بازبینی می‌شود." },
  { en: "Cut", title: "برش", text: "پارچه با الگوی ثابت برش می‌خورد تا همه‌ی قطعه‌ها یک‌اندازه باشند." },
  { en: "Sew", title: "دوخت", text: "درزها تمیز و محکم دوخته می‌شوند؛ برای شست‌وشو و استفاده‌ی هرروزه." },
  { en: "Check", title: "کنترل", text: "هر قطعه پیش از بسته‌بندی، از نظر دوخت و اندازه دیده می‌شود." },
  { en: "Pack", title: "بسته‌بندی", text: "سفارش تمیز و شمارش‌شده بسته‌بندی و تحویل مرکز شما می‌شود." },
];

export const numbers = [
  { value: 2000, display: "۲,۰۰۰", unit: "قطعه در ماه", label: "ظرفیت تولید" },
  { value: null, display: "مستقیم", unit: "", label: "تولید در کارگاه خودمان، بدون واسطه" },
  { value: null, display: "ثابت", unit: "", label: "مشتریان ثابت در همدان، با سفارش‌های ادامه‌دار" },
];

export const atelier = {
  title: "کارگاهی بزرگ، با دقت یک خیاط در هر قطعه",
  text: `لباس‌های ${BRAND_NAME} در کارگاه خودمان در همدان دوخته می‌شوند و بی‌واسطه به بیمارستان‌ها و داروخانه‌ها می‌رسند. بیشتر مشتری‌های ما بارها سفارش داده‌اند و سفارش‌ها ادامه دارد.`,
  /** Optional extra paragraph about the workshop; left empty = not shown. */
  story: "",
  signature: "پریسا طاهری",
  /** Photo supplied by the owner. */
  image: "/images/atelier-workshop-own.webp",
  imageLabel: "سالن تولید با خیاط‌ها پشت چرخ‌های صنعتی و لباس‌های آبی بیمارستانی روی میزها",
};

export const clients = {
  title: "مورد اعتماد بیمارستان‌ها و داروخانه‌های همدان",
  /**
   * Centres Mehrpoosh has worked with (confirmed by the owner, with permission to show their logos).
   * `logo`: put the file in /public/images/clients/ and set e.g. "/images/clients/besat.png".
   * Without a logo, the first letter of the name is shown in a stitched circle.
   */
  items: [
    { name: "بیمارستان بعثت", logo: "/images/clients/besat.webp" },
    { name: "بیمارستان شهید بهشتی", logo: "/images/clients/beheshti.webp" },
    { name: "بیمارستان فرشچیان (سینا)", logo: "/images/clients/farshchian-sina.webp" },
    { name: "بیمارستان قلب فرشچیان", logo: "/images/clients/farshchian-heart.webp" },
    { name: "بیمارستان فاطمیه", logo: "/images/clients/fatemieh.webp" },
    { name: "بیمارستان اکباتان", logo: "/images/clients/ekbatan.webp" },
    { name: "بیمارستان بوعلی", logo: "/images/clients/buali.webp" },
  ],
};

export const contactSection = {
  title: "برای سفارش عمده، با کارگاه صحبت کنید.",
  text: "نوع لباس و تعداد تقریبی را بگویید. فقط سفارش عمده می‌پذیریم.",
  call: "تماس تلفنی",
  whatsapp: "واتساپ",
  eitaa: "ایتا",
};

// ─── Interactive clothing rail (components/ui/product-rail-gallery.tsx) ───
// Not rendered on the page at the moment; kept so it can be added back.
export const rail = {
  eyebrow: `رگال محصولات ${BRAND_NAME}`,
  heading: "لباس‌ها را از روی رگال ببینید",
  caption: "روی لباس‌ها بروید یا بکشید؛ روی هر کدام بزنید تا بزرگ‌تر ببینید.",
  cta: "استعلام قیمت سفارش عمده",
  labels: { front: "جلو", back: "پشت", close: "بستن", show: "نمایش" },
  /**
   * ONLY real garments (owner's product photos, background removed, on a 400×620 transparent canvas —
   * the top of the garment right under the drawn hanger). Add more as photos arrive:
   * `image` = front, optional `backImage` (then a front/back toggle appears in the detail view).
   */
  items: [
    { id: "doctor-coat", name: "روپوش پزشکی و آزمایشگاهی", image: "/images/rail/doctor-coat.webp", description: "روپوش سفید آستین‌بلند یقه‌برگردان با برش آزاد، سه جیب کاربردی و مقاوم در برابر شست‌وشوی مکرر.", details: ["ترگال / کجراه / تترون", "سه جیب کاربردی", "سفارش عمده"] },
    { id: "scrubs-white-wrap", name: "اسکراب پرسنل سفید چپ‌وراست", image: "/images/rail/scrubs-white-wrap.webp", description: "ست سه‌تکه‌ی سفید با بلوز چپ‌وراست بنددار، شلوار کمرکش راسته و کلاه هم‌رنگ.", details: ["مدل چپ‌وراست بنددار", "ترگال یا کجراه", "سفارش عمده"] },
    { id: "scrubs-navy", name: "اسکراب پزشکی و اتاق عمل", image: "/images/rail/scrubs-navy.webp", description: "بلوز یقه‌هفت آستین‌کوتاه سه‌جیب همراه شلوار کمرکش راسته و کلاه هم‌رنگ.", details: ["ترگال / کجراه / تترون پنبه", "شامل کلاه ست", "سفارش عمده"] },
    { id: "scrubs-black", name: "اسکراب پرسنل مشکی", image: "/images/rail/scrubs-black.webp", description: "ست سه‌تکه‌ی مشکی با دوخت تقویتی الیک زرد روی جیب‌ها و چاک پهلو.", details: ["دوخت تقویتی الیک زرد", "سه‌تکه با کلاه", "سفارش عمده"] },
    { id: "surgeon-green", name: "گان جراح اتاق عمل", image: "/images/rail/surgeon-green.webp", description: "گان جراح آستین‌بلند سبز با پنل تقویتی دو‌لایه‌ی جلو، مچ کشبافت و بند یقه و کمر.", details: ["پنل دو‌لایه‌ی جلو", "مچ کشبافت نرم", "مقاوم در اتوکلاو"] },
    { id: "patient-pink", name: "ست بیمار زنانه و زایشگاهی", image: "/images/rail/patient-pink.webp", description: "بلوز بلند جلو تمام‌دکمه با نوار دوزی صورتی، شلوار کمرکش پهن و کلاه هم‌طرح.", details: ["تترون / پوپلین لطیف", "مناسب زایشگاه و بستری", "سفارش عمده"] },
    { id: "patient-clover", name: "ست بیمار مردانه (طرح چهارپر)", image: "/images/rail/patient-clover.webp", description: "پیراهن آستین‌کوتاه یقه‌انگلیسی دکمه‌دار و شلوار کمرکش راحت با طرح چهارپر آبی.", details: ["تترون / فلامنت بیمارستانی", "مقاوم در شست‌وشو", "سفارش عمده"] },
    { id: "patient-micro", name: "ست بیمار مردانه (طرح ریزنقش)", image: "/images/rail/patient-micro.webp", description: "پیراهن آستین‌کوتاه یقه‌انگلیسی دکمه‌دار و شلوار کمرکش راحت با طرح ریزنقش آبی.", details: ["تترون / فلامنت بیمارستانی", "مقاوم در شست‌وشو", "سفارش عمده"] },
    { id: "patient-kids", name: "ست بیمار کودک (اطفال)", image: "/images/rail/patient-kids.webp", description: "بلوز و شلوار پارچه‌ای در سایزبندی کودک با رنگ ملایم و تترون نخی لطیف.", details: ["تترون نخی ضدحساسیت", "سایزبندی کودک", "سفارش عمده"] },
    { id: "disposable-gown", name: "گان تک بیمار یکبارمصرف", image: "/images/rail/disposable-gown.webp", description: "گان بلند و سبک اسپان‌باند، پشت‌باز یا کیمونو بنددار، بدون دکمه و زیپ.", details: ["اسپان‌باند ۳۵ تا ۴۰ گرم", "یکبارمصرف", "سفارش عمده"] },
    { id: "disposable-set", name: "ست کامل بیمار یکبارمصرف", image: "/images/rail/disposable-set.webp", description: "پک بهداشتی سه‌تکه شامل گان بنددار، شلوار راسته کمرکش و کلاه کشی.", details: ["اسپان‌باند ۳۸ یا ۴۰ گرم", "بسته‌بندی سلفونی", "سفارش عمده"] },
    { id: "mri-navy", name: "ست کامل MRI یکبارمصرف", image: "/images/rail/mri-navy.webp", description: "بلوز یقه‌هفت، شلوار کمرکش و کلاه بدون هرگونه قطعه فلزی برای اتاق‌های تصویربرداری.", details: ["کاملاً بدون فلز", "اسپان‌باند رنگ تیره", "سفارش عمده"] },
  ] satisfies RailGarment[],
};
