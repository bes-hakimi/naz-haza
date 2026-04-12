// src/types/about.ts
export interface LocalizedText {
  en: string;
  fa: string;
}

export interface AboutStat {
  id: string;
  value: string;
  label: LocalizedText;
}

export interface AboutValue {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface AboutGalleryItem {
  id: string;
  image: string;
  title: LocalizedText;
}
