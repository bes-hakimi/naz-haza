// src/types/contact.ts
export interface LocalizedText {
  en: string;
  fa: string;
}

export interface ContactInfoItem {
  id: string;
  title: LocalizedText;
  value: string;
  href?: string;
}
