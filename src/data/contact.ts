// src/data/contact.ts
import { ContactInfoItem } from "@/src/types/contact";

export const contactInfo: ContactInfoItem[] = [
  {
    id: "address",
    title: {
      en: "Address",
      fa: "آدرس",
    },
    value: "Kabul, Afghanistan",
  },
  {
    id: "phone",
    title: {
      en: "Phone",
      fa: "تلفن",
    },
    value: "+93 700 000 000",
    href: "tel:+93700000000",
  },
  {
    id: "email",
    title: {
      en: "Email",
      fa: "ایمیل",
    },
    value: "hello@gullyakh.com",
    href: "mailto:hello@gullyakh.com",
  },
  {
    id: "hours",
    title: {
      en: "Opening Hours",
      fa: "ساعات کاری",
    },
    value: "10:00 AM - 11:00 PM",
  },
];
