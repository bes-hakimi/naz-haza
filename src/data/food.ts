import { Items } from "@/src/types/item";

export const foods: Items[] = [
  {
    id: "1",
    name: {
      en: "Kabul Kabab",
      fa: "کباب کابل",
    },
    description: {
      en: "A signature Afghan dish made with finely minced beef or lamb, mixed with traditional spices and herbs, then grilled over open flame to achieve a smoky, juicy, and tender flavor. Served with naan and fresh salad.",
      fa: "یکی از غذاهای معروف افغانستان که از گوشت گاو یا بره چرخ‌شده همراه با ادویه‌ها و سبزیجات سنتی تهیه شده و روی آتش کباب می‌شود تا طعم دودی، آبدار و بسیار خوشمزه‌ای پیدا کند. معمولاً با نان تازه و سالاد سرو می‌شود.",
    },
    image: "/images/foods/food-1.jpeg",
    price: 250,
    category: "Main",
    isNew: true,
  },
  {
    id: "2",
    name: {
      en: "Mantu",
      fa: "منتو",
    },
    description: {
      en: "Traditional steamed dumplings filled with seasoned minced meat and onions, topped with yogurt sauce and a rich tomato-based meat sauce. A beloved Afghan comfort food known for its soft texture and rich flavor.",
      fa: "دامپلینگ بخارپز سنتی که داخل آن با گوشت چرخ‌کرده و پیاز پر شده و روی آن با ماست و سس گوشتی و گوجه تزئین می‌شود. یکی از غذاهای محبوب و سنتی افغانستان با طعمی نرم و بسیار لذیذ.",
    },
    image: "/images/foods/food-2.jpg",
    price: 180,
    category: "Traditional",
    isNew: true,
  },
  {
    id: "3",
    name: {
      en: "Qabuli Palaw",
      fa: "قابلی پلو",
    },
    description: {
      en: "Afghanistan's national dish made with fragrant basmati rice, tender lamb meat, caramelized carrots, and sweet raisins. Slow-cooked to perfection for a rich balance of sweet and savory flavors.",
      fa: "غذای ملی افغانستان که از برنج باسماتی خوش‌عطر، گوشت نرم بره، هویج کاراملی و کشمش شیرین تهیه می‌شود. این غذا به‌صورت آهسته پخته شده و ترکیبی از طعم شیرین و شور را ارائه می‌دهد.",
    },
    image: "/images/foods/food-3.webp",
    price: 300,
    category: "Main",
  },
  {
    id: "4",
    name: {
      en: "Aushak",
      fa: "آشک",
    },
    description: {
      en: "Delicate dumplings filled with leeks and herbs, served with garlic yogurt sauce and minced meat topping. A flavorful and aromatic Afghan dish often enjoyed on special occasions.",
      fa: "دامپلینگ‌های لطیف پر شده با تره و سبزیجات که با سس ماست سیر و گوشت چرخ‌کرده سرو می‌شود. غذایی خوش‌عطر و محبوب در مناسبت‌های خاص افغانستان.",
    },
    image: "/images/foods/food-4.jpg",
    price: 200,
    category: "Traditional",
    isNew: true,
  },
  {
    id: "5",
    name: {
      en: "Bolani",
      fa: "بولانی",
    },
    description: {
      en: "A crispy stuffed flatbread filled with potatoes, green onions, and herbs. Pan-fried until golden brown and served with yogurt or chutney as a popular Afghan street food.",
      fa: "نان پر شده و سرخ‌شده با سیب‌زمینی، پیازچه و سبزیجات که تا طلایی شدن سرخ می‌شود و معمولاً با ماست یا چتنی سرو می‌گردد. یکی از غذاهای خیابانی محبوب افغانستان.",
    },
    image: "/images/foods/bolani.jpg",
    price: 120,
    category: "Snack",
  },
  {
    id: "6",
    name: {
      en: "Shorwa",
      fa: "شوروا",
    },
    description: {
      en: "A traditional Afghan soup made with slow-cooked meat, potatoes, carrots, and aromatic spices. Known for its warming, hearty, and nourishing qualities, especially in cold weather.",
      fa: "سوپ سنتی افغانی که از گوشت پخته‌شده، سیب‌زمینی، هویج و ادویه‌های معطر تهیه می‌شود. غذایی گرم، مقوی و بسیار مناسب برای روزهای سرد سال.",
    },
    image: "/images/foods/food-6.jpg",
    price: 160,
    category: "Soup",
  },
  {
    id: "7",
    name: {
      en: "Chapli Kabab",
      fa: "چپلی کباب",
    },
    description: {
      en: "A spicy minced meat patty mixed with tomatoes, herbs, and traditional spices, pan-fried until crispy on the outside and juicy inside. Popular in eastern Afghanistan.",
      fa: "کتلت گوشت چرخ‌کرده تند که با گوجه، سبزیجات و ادویه‌های خاص مخلوط شده و به صورت سرخ‌شده تهیه می‌شود. بیرون آن ترد و داخل آن آبدار است.",
    },
    image: "/images/foods/food-7.jpg",
    price: 220,
    category: "Main",
    isNew: true,
  },
  {
    id: "8",
    name: {
      en: "Ashak Sabzi",
      fa: "آشک سبزی",
    },
    description: {
      en: "Vegetable-filled dumplings served with creamy yogurt and garlic sauce, topped with spiced lentils or meat sauce. A rich vegetarian-friendly Afghan dish.",
      fa: "دامپلینگ پر شده با سبزیجات که با ماست خامه‌ای و سس سیر همراه با عدس یا گوشت سرو می‌شود. یک غذای گیاهی و مقوی افغانی.",
    },
    image: "/images/foods/food-8.jpg",
    price: 190,
    category: "Vegetarian",
  },
  {
    id: "9",
    name: {
      en: "Borani Banjan",
      fa: "بورانی بادمجان",
    },
    description: {
      en: "Fried eggplant slices layered with yogurt, garlic, and tomato sauce, creating a creamy and tangy Afghan vegetarian dish often served as a side or main meal.",
      fa: "بادمجان سرخ‌شده که با ماست، سیر و سس گوجه لایه‌لایه شده و یک غذای گیاهی خوش‌طعم و خامه‌ای را تشکیل می‌دهد.",
    },
    image: "/images/foods/food-9.webp",
    price: 170,
    category: "Vegetarian",
  },
  {
    id: "10",
    name: {
      en: "Firnee",
      fa: "فرنی",
    },
    description: {
      en: "A traditional Afghan dessert made with milk, rice flour, sugar, and cardamom. Smooth, creamy, and often garnished with pistachios for a festive touch.",
      fa: "دسر سنتی افغانی تهیه شده از شیر، آرد برنج، شکر و هل. بافتی نرم و خامه‌ای دارد و معمولاً با پسته تزئین می‌شود.",
    },
    image: "/images/foods/food-10.jpg",
    price: 100,
    category: "Dessert",
    isNew: true,
  },
];