import { Items } from "@/src/types/product";

export const products: Items[] = [
  // ========== لباس‌های زنانه هزارگی ==========
  {
    id: "1",
    name: {
      en: "Hazara Silk Dress (Naz Haza Signature)",
      fa: "لباس ابریشمی هزارگی (ناز هازا)",
    },
    description: {
      en: "Elegant hand-embroidered Hazara dress with silk fabric, traditional mirror work, and colorful floral patterns. Perfect for weddings and celebrations.",
      fa: "لباس هزارگی ابریشمی با گلدوزی دستی، آینه‌دوزی سنتی و نقش‌های گلدار رنگارنگ. مناسب برای عروسی و جشن‌ها.",
    },
    image: "/images/clothes/hazara-dress-1.jpg",
    price: 3500,
    category: "Women's Clothing",
    isNew: true,
    isPopular: true,
    tags: ["silk", "handmade", "wedding"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "2",
    name: {
      en: "Afghan Traditional Green Dress",
      fa: "لباس سبز سنتی افغانی",
    },
    description: {
      en: "Beautiful Afghan dress with intricate gold embroidery, made from high-quality cotton blend. Includes matching headscarf.",
      fa: "لباس افغانی زیبا با گلدوزی طلایی ظریف، از پارچه کتان با کیفیت بالا. شامل روسری همرنگ.",
    },
    image: "/images/clothes/afghan-green-dress.jpg",
    price: 2800,
    category: "Women's Clothing",
    isNew: false,
    isPopular: true,
    tags: ["embroidery", "cotton", "traditional"],
    sizes: ["S", "M", "L"],
  },
  {
    id: "3",
    name: {
      en: "Hazara Boy's Traditional Suit",
      fa: "لباس پسرانه هزارگی",
    },
    description: {
      en: "Handwoven cotton suit for boys, featuring traditional Hazara patterns and comfortable fit. Ideal for Nowruz and family gatherings.",
      fa: "کتان دست‌بافت پسرانه با نقش‌های سنتی هزارگی و راحتی بالا. مناسب برای نوروز و دورهمی‌های خانوادگی.",
    },
    image: "/images/clothes/boy-hazara-suit.jpg",
    price: 1200,
    category: "Children's Clothing",
    isNew: true,
    isPopular: false,
    tags: ["handwoven", "cotton", "kids"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
  },

  {
    id: "4",
    name: {
      en: "Silver Khetai (Traditional Necklace)",
      fa: "ختایی نقره (گردنبند سنتی)",
    },
    description: {
      en: "Authentic Hazara silver necklace with delicate handcrafted detailing and semi-precious stones. 925 sterling silver.",
      fa: "گردنبند نقره اصیل هزارگی با جزئیات دست‌ساخت ظریف و سنگ‌های نیمه قیمتی. نقره ۹۲۵.",
    },
    image: "/images/jewelry/silver-khetai.jpg",
    price: 1800,
    category: "Silver Jewelry",
    isNew: true,
    isPopular: true,
    tags: ["silver", "925", "handmade"],
    weight: 25,
    material: "Sterling Silver",
  },
  {
    id: "5",
    name: {
      en: "Hazara Silver Bracelet with Turquoise",
      fa: "دستبند نقره هزارگی با فیروزه",
    },
    description: {
      en: "Beautiful silver bracelet featuring natural turquoise stones, inspired by traditional Hazara designs.",
      fa: "دستبند نقره زیبا با سنگ‌های فیروزه طبیعی، الهام گرفته از طرح‌های سنتی هزارگی.",
    },
    image: "/images/jewelry/silver-bracelet-turquoise.jpg",
    price: 950,
    category: "Silver Jewelry",
    isNew: false,
    isPopular: true,
    tags: ["silver", "turquoise", "bracelet"],
    weight: 12,
    material: "Sterling Silver",
  },

  // ========== غجیری (سنگ‌های تزئینی) ==========
  {
    id: "6",
    name: {
      en: "Khojeri Stone Necklace (Lapis Lazuli)",
      fa: "گردنبند غجیری",
    },
    description: {
      en: "Natural lapis lazuli beads from Badakhshan, hand-strung with silver accents. Each piece is unique.",
      fa: "مهره‌های لاپیس لازولی طبیعی از بدخشان، با نگین‌های نقره دست‌بافت. هر قطعه منحصربه‌فرد است.",
    },
    image: "/images/jewelry/khojeri-lapis.jpg",
    price: 2200,
    category: "Khojeri (Gemstones)",
    isNew: true,
    isPopular: true,
    tags: ["lapis", "gemstone", "natural"],
    weight: 40,
    stoneType: "Lapis Lazuli",
  },
  {
    id: "7",
    name: {
      en: "Turquoise & Silver Earrings",
      fa: "گوشواره فیروزه و نقره",
    },
    description: {
      en: "Handcrafted earrings with natural turquoise stones set in 925 silver. Lightweight and elegant for daily wear.",
      fa: "گوشواره دست‌ساخت با سنگ فیروزه طبیعی در قاب نقره ۹۲۵. سبک و شیک برای استفاده روزانه.",
    },
    image: "/images/jewelry/turquoise-earrings.jpg",
    price: 750,
    category: "Silver Jewelry",
    isNew: true,
    isPopular: false,
    tags: ["earrings", "turquoise", "silver"],
    weight: 6,
    material: "Sterling Silver",
  },

  // ========== اکسسوری ==========
  {
    id: "8",
    name: {
      en: "Embroidered Hazara Scarf",
      fa: "شال گردن گلدوزی شده هزارگی",
    },
    description: {
      en: "Soft wool-blend scarf with traditional Hazara embroidery along the edges. Keeps you warm and stylish.",
      fa: "شال گردن نرم از ترکیب پشم با گلدوزی سنتی هزارگی در لبه‌ها. گرم و شیک.",
    },
    image: "/images/accessories/hazara-scarf.jpg",
    price: 650,
    category: "Accessories",
    isNew: false,
    isPopular: true,
    tags: ["scarf", "wool", "embroidery"],
    sizes: ["One Size"],
  },
];