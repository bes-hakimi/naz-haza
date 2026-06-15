import { Product } from "@/src/types/product";

export const products: Product[] = [
  {
    id: "1",
    slug: "hazara-silk-dress",
    name: {
      en: "Hazara Silk Dress",
      fa: "لباس ابریشمی هزارگی",
    },
    description: {
      en: "Luxury handmade Hazara dress.",
      fa: "لباس دست‌دوز لوکس هزارگی.",
    },
    category: "Women's Clothing",
    tags: ["dress", "hazara", "wedding"],
    basePrice: 3500,
    thumbnail: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",

    colors: [
      {
        id: "red",
        name: { en: "Red", fa: "سرخ" },
        code: "#DC2626",
        image:
          "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "blue",
        name: { en: "Blue", fa: "آبی" },
        code: "#2563EB",
        image:
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
      },
    ],

    sizes: [
      { id: "s", name: "S" },
      { id: "m", name: "M" },
      { id: "l", name: "L" },
      { id: "xl", name: "XL" },
    ],

    variants: [
      {
        id: "v1",
        colorId: "red",
        sizeId: "s",
        sku: "HD-R-S",
        price: 3500,
        stock: 8,
      },
      {
        id: "v2",
        colorId: "red",
        sizeId: "m",
        sku: "HD-R-M",
        price: 3700,
        stock: 5,
      },
      {
        id: "v3",
        colorId: "blue",
        sizeId: "m",
        sku: "HD-B-M",
        price: 3900,
        stock: 7,
      },
    ],

    isNew: true,
    isPopular: true,
    createdAt: "2026-01-01",
  },

  {
    id: "2",
    slug: "afghan-green-dress",
    name: {
      en: "Afghan Green Dress",
      fa: "لباس سبز افغانی",
    },
    description: {
      en: "Traditional Afghan embroidered dress.",
      fa: "لباس سنتی افغانی با گلدوزی.",
    },
    category: "Women's Clothing",
    basePrice: 2800,
    thumbnail:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",

    colors: [
      {
        id: "green",
        name: { en: "Green", fa: "سبز" },
        code: "#16A34A",
        image:
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      },
    ],

    sizes: [
      { id: "s", name: "S" },
      { id: "m", name: "M" },
      { id: "l", name: "L" },
    ],

    variants: [
      {
        id: "v1",
        colorId: "green",
        sizeId: "s",
        sku: "AGD-S",
        price: 2800,
        stock: 4,
      },
      {
        id: "v2",
        colorId: "green",
        sizeId: "m",
        sku: "AGD-M",
        price: 3000,
        stock: 7,
      },
    ],

    createdAt: "2026-01-02",
  },

  {
    id: "3",
    slug: "mens-hazara-suit",
    name: {
      en: "Hazara Men's Suit",
      fa: "لباس مردانه هزارگی",
    },
    description: {
      en: "Traditional Hazara men's clothing.",
      fa: "لباس سنتی مردانه هزارگی.",
    },
    category: "Men's Clothing",
    basePrice: 2500,
    thumbnail:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80",

    colors: [
      {
        id: "black",
        name: { en: "Black", fa: "مشکی" },
        code: "#111827",
        image:
          "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "gray",
        name: { en: "Gray", fa: "خاکستری" },
        code: "#6B7280",
        image:
          "https://images.unsplash.com/photo-1593032465171-8bd63c6fdba4?auto=format&fit=crop&w=1200&q=80",
      },
    ],

    sizes: [
      { id: "m", name: "M" },
      { id: "l", name: "L" },
      { id: "xl", name: "XL" },
    ],

    variants: [
      {
        id: "v1",
        colorId: "black",
        sizeId: "m",
        sku: "MS-B-M",
        price: 2500,
        stock: 12,
      },
      {
        id: "v2",
        colorId: "gray",
        sizeId: "xl",
        sku: "MS-G-XL",
        price: 2900,
        stock: 6,
      },
    ],

    createdAt: "2026-01-03",
  },

  {
    id: "4",
    slug: "silver-necklace",
    name: {
      en: "Silver Necklace",
      fa: "گردنبند نقره",
    },
    description: {
      en: "925 sterling silver necklace.",
      fa: "گردنبند نقره ۹۲۵.",
    },
    category: "Silver Jewelry",
    material: "Sterling Silver",
    basePrice: 1800,
    thumbnail:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",

    weights: [
      {
        id: "10g",
        label: "10 Gram",
        value: 10,
        unit: "g",
      },
      {
        id: "20g",
        label: "20 Gram",
        value: 20,
        unit: "g",
      },
      {
        id: "30g",
        label: "30 Gram",
        value: 30,
        unit: "g",
      },
    ],

    variants: [
      {
        id: "v1",
        weightId: "10g",
        sku: "SN-10",
        price: 1800,
        stock: 8,
      },
      {
        id: "v2",
        weightId: "20g",
        sku: "SN-20",
        price: 3200,
        stock: 5,
      },
      {
        id: "v3",
        weightId: "30g",
        sku: "SN-30",
        price: 4500,
        stock: 2,
      },
    ],

    createdAt: "2026-01-04",
  },

  {
    id: "5",
    slug: "silver-bracelet",
    name: {
      en: "Silver Bracelet",
      fa: "دستبند نقره",
    },
    description: {
      en: "Handmade silver bracelet.",
      fa: "دستبند دست‌ساز نقره.",
    },
    category: "Silver Jewelry",
    material: "Sterling Silver",
    basePrice: 950,
    thumbnail:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80",

    weights: [
      { id: "8g", label: "8 Gram", value: 8, unit: "g" },
      { id: "12g", label: "12 Gram", value: 12, unit: "g" },
    ],

    variants: [
      {
        id: "v1",
        weightId: "8g",
        sku: "SB-8",
        price: 950,
        stock: 10,
      },
      {
        id: "v2",
        weightId: "12g",
        sku: "SB-12",
        price: 1450,
        stock: 6,
      },
    ],

    createdAt: "2026-01-05",
  },

  {
    id: "6",
    slug: "lapis-necklace",
    name: {
      en: "Lapis Lazuli Necklace",
      fa: "گردنبند لاجورد",
    },
    description: {
      en: "Natural Badakhshan Lapis Lazuli.",
      fa: "لاجورد طبیعی بدخشان.",
    },
    category: "Gemstones",
    stoneType: "Lapis Lazuli",
    basePrice: 2200,
    thumbnail:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",

    variants: [
      {
        id: "v1",
        sku: "LP-1",
        price: 2200,
        stock: 7,
      },
    ],

    createdAt: "2026-01-06",
  },

  {
    id: "7",
    slug: "embroidered-scarf",
    name: {
      en: "Embroidered Scarf",
      fa: "شال گلدوزی شده",
    },
    description: {
      en: "Traditional Hazara scarf.",
      fa: "شال سنتی هزارگی.",
    },
    category: "Accessories",
    basePrice: 650,
    thumbnail:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",

    colors: [
      {
        id: "cream",
        name: { en: "Cream", fa: "کرم" },
        code: "#F3E8D0",
        image:
          "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "brown",
        name: { en: "Brown", fa: "نسواری" },
        code: "#78350F",
        image:
          "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      },
    ],

    variants: [
      {
        id: "v1",
        colorId: "cream",
        sku: "SC-C",
        price: 650,
        stock: 15,
      },
      {
        id: "v2",
        colorId: "brown",
        sku: "SC-B",
        price: 700,
        stock: 11,
      },
    ],

    createdAt: "2026-01-07",
  },

  {
    id: "8",
    slug: "hazara-carpet",
    name: {
      en: "Handmade Hazara Carpet",
      fa: "قالین دست‌بافت هزارگی",
    },
    description: {
      en: "Premium handmade carpet.",
      fa: "قالین دست‌بافت درجه یک.",
    },
    category: "Carpets",
    basePrice: 12000,
    thumbnail:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",

    sizes: [
      { id: "2x3", name: "2 × 3 m" },
      { id: "3x4", name: "3 × 4 m" },
      { id: "4x5", name: "4 × 5 m" },
    ],

    variants: [
      {
        id: "v1",
        sizeId: "2x3",
        sku: "CP-23",
        price: 12000,
        stock: 3,
      },
      {
        id: "v2",
        sizeId: "3x4",
        sku: "CP-34",
        price: 18000,
        stock: 2,
      },
      {
        id: "v3",
        sizeId: "4x5",
        sku: "CP-45",
        price: 25000,
        stock: 1,
      },
    ],

    isPopular: true,
    createdAt: "2026-01-08",
  },
];