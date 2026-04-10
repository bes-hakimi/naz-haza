"use client";

import { Food } from "@/src/types/food";
import { ShoppingCart, Heart } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  food: Food;
}

const ProductCard = ({ food }: Props) => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/foods/${food.id}`)}
      className="cursor-pointer bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition relative"
    >
      {/* Image */}
      <div className="relative">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-48 object-cover"
        />

        {food.isNew && (
          <span className="absolute top-2 left-2 bg-primary-600 text-white text-xs px-2 py-1 rounded">
            New
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {food.name}
        </h3>

        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
          {food.description}
        </p>

        {/* Bottom */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-primary-600 font-bold">
            ${food.price}
          </span>

          <div className="flex gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                console.log("Add to cart");
              }}
              className="text-gray-600 hover:text-primary-600"
            >
              <ShoppingCart size={18} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                console.log("Favorite");
              }}
              className="text-gray-600 hover:text-red-500"
            >
              <Heart size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;