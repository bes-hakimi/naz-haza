import { Food } from "@/src/types/food";

export const foods: Food[] = [
  {
    id: "1",
    name: "Kabul Kabab",
    description: "Traditional Afghan grilled kabab with spices",
    image: "/images/foods/food-1.jpeg",
    price: 250,
    category: "Main",
    isNew: true,
  },
  {
    id: "2",
    name: "Mantu",
    description: "Steamed dumplings filled with meat and onions",
    image: "/images/foods/food-2.jpg",
    price: 180,
    category: "Traditional",
    isNew: true,
  },
  {
    id: "3",
    name: "Qabuli Palaw",
    description: "Afghan rice with lamb, carrots and raisins",
    image: "/images/foods/food-3.webp",
    price: 300,
    category: "Main",
  },
  {
    id: "4",
    name: "Aloo Gobi",
    description: "Spicy potato and cauliflower curry",
    image: "/images/foods/food-4.jpg",
    price: 150,
    category: "Vegetarian",
    isNew: true,
  },
];