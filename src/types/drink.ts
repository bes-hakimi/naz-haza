export interface Drink {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  category: string;
  isNew?: boolean;
}