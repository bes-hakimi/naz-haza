// src/data/about.ts
import { AboutGalleryItem, AboutStat, AboutValue } from "@/src/types/about";

export const aboutStats: AboutStat[] = [
  {
    id: "1",
    value: "10+",
    label: {
      en: "Signature Dishes",
      fa: "غذاهای ویژه",
    },
  },
  {
    id: "2",
    value: "100%",
    label: {
      en: "Fresh Ingredients",
      fa: "مواد اولیه تازه",
    },
  },
  {
    id: "3",
    value: "5★",
    label: {
      en: "Warm Hospitality",
      fa: "مهمان‌نوازی گرم",
    },
  },
  {
    id: "4",
    value: "2",
    label: {
      en: "Languages Supported",
      fa: "زبان پشتیبانی‌شده",
    },
  },
];

export const aboutValues: AboutValue[] = [
  {
    id: "1",
    title: {
      en: "Authentic Taste",
      fa: "طعم اصیل",
    },
    description: {
      en: "We prepare every dish with authentic Afghan flavor and careful attention to tradition.",
      fa: "ما هر غذا را با طعم اصیل افغانی و با دقت به سنت و کیفیت آماده می‌کنیم.",
    },
  },
  {
    id: "2",
    title: {
      en: "Fresh Ingredients",
      fa: "مواد اولیه تازه",
    },
    description: {
      en: "Quality starts from the kitchen. We use fresh ingredients to keep every meal rich and memorable.",
      fa: "کیفیت از آشپزخانه آغاز می‌شود. ما از مواد اولیه تازه استفاده می‌کنیم تا هر وعده خوش‌طعم و به‌یادماندنی باشد.",
    },
  },
  {
    id: "3",
    title: {
      en: "Welcoming Atmosphere",
      fa: "فضای صمیمی",
    },
    description: {
      en: "Naz Haza is more than a restaurant. It is a warm place for family, friends, and meaningful moments.",
      fa: "ناز هازا فقط یک رستورانت نیست؛ فضایی گرم و صمیمی برای خانواده، دوستان و لحظه‌های شیرین است.",
    },
  },
];

export const aboutGallery: AboutGalleryItem[] = [
  {
    id: "1",
    image: "/images/about/about-1.jpg",
    title: {
      en: "Traditional Afghan Cuisine",
      fa: "غذاهای سنتی افغانی",
    },
  },
  {
    id: "2",
    image: "/images/about/about-2.jpg",
    title: {
      en: "Freshly Prepared Meals",
      fa: "غذاهای تازه و روز",
    },
  },
  {
    id: "3",
    image: "/images/about/about-3.jpg",
    title: {
      en: "Warm Dining Experience",
      fa: "تجربه‌ای گرم و دلنشین",
    },
  },
];
