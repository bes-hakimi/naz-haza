export interface Testimonial {
  id: string;
  name: string;
  role?: {
    en: string;
    fa: string;
  };
  message: {
    en: string;
    fa: string;
  };
  rating: number;
  image?: string;
}