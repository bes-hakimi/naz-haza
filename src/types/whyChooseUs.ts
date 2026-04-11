export type Locale = "en" | "fa";

export interface WhyFeature {
  id: string;
  title: {
    en: string;
    fa: string;
  };
  description: {
    en: string;
    fa: string;
  };
  icon: string;
}