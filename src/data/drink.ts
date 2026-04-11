import { Items } from "@/src/types/item";

export const drinks: Items[] = [
  {
    id: "1",
    name: {
      en: "Fresh Lemonade",
      fa: "لیموناد تازه",
    },
    description: {
      en: "A refreshing cold beverage made from freshly squeezed lemons, lightly sweetened and mixed with fresh mint leaves. Perfect for hot days, offering a balance of sour and sweet flavors that energize and cool the body naturally.",
      fa: "نوشیدنی خنک و تازه تهیه شده از آب لیموی تازه، همراه با مقدار کمی شکر و برگ‌های تازه نعنا. این نوشیدنی برای روزهای گرم بسیار مناسب بوده و ترکیبی از طعم ترش و شیرین را ارائه می‌دهد که بدن را خنک و باطراوت می‌کند.",
    },
    image: "/images/drinks/drink-1.jpg",
    price: 60,
    category: "Cold Drinks",
    isNew: true,
  },
  {
    id: "2",
    name: {
      en: "Strawberry Milkshake",
      fa: "میلک‌شیک توت‌فرنگی",
    },
    description: {
      en: "A creamy and rich milkshake blended with fresh strawberries and chilled milk, topped with a smooth texture and sweet aroma. A favorite choice for dessert lovers who enjoy fruity and creamy drinks.",
      fa: "میلک‌شیک خامه‌ای و خوش‌طعم که با توت‌فرنگی تازه و شیر سرد ترکیب شده است. این نوشیدنی با بافت نرم و طعم شیرین خود یکی از محبوب‌ترین انتخاب‌ها برای علاقه‌مندان به دسرهای میوه‌ای است.",
    },
    image: "/images/drinks/drink-2.jpg",
    price: 120,
    category: "Shakes",
    isNew: true,
  },
  {
    id: "3",
    name: {
      en: "Chocolate Milkshake",
      fa: "میلک‌شیک شکلاتی",
    },
    description: {
      en: "A rich and indulgent chocolate milkshake made with premium cocoa, blended with cold milk to create a thick, creamy, and satisfying drink. Ideal for chocolate lovers seeking a sweet treat.",
      fa: "میلک‌شیک شکلاتی غلیظ و خوشمزه که با پودر کاکائو باکیفیت و شیر سرد تهیه شده و یک نوشیدنی خامه‌ای و لذیذ را به وجود می‌آورد. انتخابی عالی برای دوستداران شکلات.",
    },
    image: "/images/drinks/drink-3.jpg",
    price: 130,
    category: "Shakes",
  },
  {
    id: "4",
    name: {
      en: "Iced Coffee",
      fa: "قهوه سرد",
    },
    description: {
      en: "A smooth chilled coffee beverage served with ice and milk, delivering a bold coffee flavor with a refreshing cold twist. Perfect for coffee lovers who want energy and freshness at the same time.",
      fa: "قهوه سرد و خنک که همراه با یخ و شیر سرو می‌شود و طعمی قوی و در عین حال تازه‌کننده دارد. گزینه‌ای عالی برای کسانی که هم انرژی و هم طراوت می‌خواهند.",
    },
    image: "/images/drinks/drink-4.webp",
    price: 90,
    category: "Coffee",
    isNew: true,
  },
  {
    id: "5",
    name: {
      en: "Hot Tea",
      fa: "چای داغ",
    },
    description: {
      en: "A traditional hot black tea brewed with care, offering a strong aroma and deep flavor. A daily essential drink enjoyed in Afghan culture, perfect for relaxation and social gatherings.",
      fa: "چای سیاه داغ و سنتی که با دقت دم شده و دارای عطر قوی و طعم عمیق است. این نوشیدنی بخش مهمی از فرهنگ افغانی بوده و برای آرامش و دورهمی‌ها بسیار مناسب است.",
    },
    image: "/images/drinks/drink-5.webp",
    price: 30,
    category: "Hot Drinks",
  },
  {
    id: "6",
    name: {
      en: "Green Tea",
      fa: "چای سبز",
    },
    description: {
      en: "A light and healthy herbal tea known for its antioxidants and soothing effect. Green tea is perfect for relaxation, digestion, and maintaining a healthy lifestyle.",
      fa: "چای سبز گیاهی و سالم که به خاطر خواص آنتی‌اکسیدانی و اثر آرام‌بخش آن شناخته می‌شود. این نوشیدنی برای آرامش، هضم غذا و سبک زندگی سالم بسیار مناسب است.",
    },
    image: "/images/drinks/drink-6.webp",
    price: 40,
    category: "Hot Drinks",
    isNew: true,
  },
  {
    id: "7",
    name: {
      en: "Orange Juice",
      fa: "آب پرتقال",
    },
    description: {
      en: "Freshly squeezed orange juice packed with natural vitamins and a sweet citrus flavor. A healthy and energizing drink perfect for breakfast or any time of the day.",
      fa: "آب پرتقال تازه گرفته شده که سرشار از ویتامین‌های طبیعی و طعم شیرین مرکبات است. نوشیدنی سالم و انرژی‌بخش برای صبحانه یا هر زمان از روز.",
    },
    image: "/images/drinks/orange-juice.webp",
    price: 70,
    category: "Juices",
  },
  {
    id: "8",
    name: {
      en: "Apple Juice",
      fa: "آب سیب",
    },
    description: {
      en: "A naturally sweet and refreshing apple juice made from fresh apples. Light, healthy, and perfect for both kids and adults as a daily refreshing drink.",
      fa: "آب سیب طبیعی و شیرین که از سیب‌های تازه تهیه شده است. نوشیدنی سبک و سالم که برای کودکان و بزرگسالان بسیار مناسب است.",
    },
    image: "/images/drinks/apple-juice.webp",
    price: 65,
    category: "Juices",
  },
  {
    id: "9",
    name: {
      en: "Energy Drink",
      fa: "نوشیدنی انرژی‌زا",
    },
    description: {
      en: "A cold energizing beverage designed to boost focus, stamina, and alertness. Ideal for busy days when you need an extra energy boost.",
      fa: "نوشیدنی سرد و انرژی‌زا که برای افزایش تمرکز، توان و هوشیاری طراحی شده است. مناسب برای روزهای شلوغ و زمانی که به انرژی بیشتری نیاز دارید.",
    },
    image: "/images/drinks/drink-9.jpg",
    price: 100,
    category: "Cold Drinks",
  },
  {
    id: "10",
    name: {
      en: "Mineral Water",
      fa: "آب معدنی",
    },
    description: {
      en: "Pure bottled mineral water sourced from natural springs, ensuring freshness, purity, and essential minerals for hydration and health.",
      fa: "آب معدنی خالص بطری شده که از چشمه‌های طبیعی تهیه شده و دارای تازگی، خلوص و مواد معدنی ضروری برای بدن است.",
    },
    image: "/images/drinks/mineral-water.jpg",
    price: 20,
    category: "Water",
  },
];