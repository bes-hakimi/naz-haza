export type Locale = "en" | "fa";

export interface Category {
  id: string;
  title: {
    en: string;
    fa: string;
  };
  image: string;
  icon?: string;
}