export interface Items {
  id: string;
  name: {
    en: string;
    fa: string;
  };
  description: {
    en: string;
    fa: string;
  };
  image: string;
  price: number;
  category: string;
  isNew?: boolean;
}