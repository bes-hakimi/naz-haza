import { Testimonial } from "@/src/types/testimonials";

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ahmad Khan",
    role: {
      en: "Regular Customer",
      fa: "مشتری ثابت",
    },
    message: {
      en: "The best Afghan food I have ever tasted. The kabab is perfectly grilled and the service is amazing. I always come back with my family.",
      fa: "بهترین غذای افغانی که تا حالا خورده‌ام. کباب‌ها عالی پخته شده‌اند و خدمات بسیار خوب است. همیشه با خانواده‌ام اینجا می‌آیم.",
    },
    rating: 5,
    image: "/images/users/user-1.jpg",
  },
  {
    id: "2",
    name: "Fatima Noor",
    role: {
      en: "Food Blogger",
      fa: "بلاگر غذا",
    },
    message: {
      en: "Beautiful atmosphere and delicious food. I especially love their mantu and fresh drinks. Highly recommended for everyone in Kabul.",
      fa: "فضای بسیار زیبا و غذای خوشمزه. مخصوصاً منتو و نوشیدنی‌های تازه‌شان را خیلی دوست دارم. به همه در کابل پیشنهاد می‌کنم.",
    },
    rating: 5,
    image: "/images/users/user-2.jpg",
  },
  {
    id: "3",
    name: "John Smith",
    role: {
      en: "Tourist",
      fa: "گردشگر",
    },
    message: {
      en: "As a visitor to Kabul, I was impressed by the authentic taste and hospitality. This restaurant is truly a hidden gem.",
      fa: "به عنوان یک گردشگر در کابل، از طعم اصیل و مهمان‌نوازی بسیار تحت تأثیر قرار گرفتم. این رستوران واقعاً یک جواهر پنهان است.",
    },
    rating: 5,
    image: "/images/users/user-3.jpg",
  },
];