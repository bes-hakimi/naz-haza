
"use client";

import { Heart, ShoppingCart } from "lucide-react";
import Button from "@/src/components/ui/Button";
import { Items } from "@/src/types/product";
import { useCart } from "@/src/context/CartContext";
import { useWishlist } from "@/src/context/WishlistContext";

interface ProductDetailsActionsProps {
  item: Items;
  addToCartLabel: string;
  wishlistLabel: string;
  buyNowLabel: string;
}

const ProductDetailsActions = ({
  item,
  addToCartLabel,
  wishlistLabel,
  buyNowLabel,
}: ProductDetailsActionsProps) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const liked = isInWishlist(item.id);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button
        onClick={() => addToCart(item)}
        leftIcon={<ShoppingCart size={18} />}
        className="rounded-full"
      >
        {addToCartLabel}
      </Button>

      <Button
        variant="outline"
        onClick={() => toggleWishlist(item)}
        leftIcon={<Heart size={18} fill={liked ? "currentColor" : "none"} />}
        className="rounded-full border-primary-200 text-primary-600 hover:bg-primary-50"
      >
        {wishlistLabel}
      </Button>

      <Button variant="secondary" className="rounded-full">
        {buyNowLabel}
      </Button>
    </div>
  );
};

export default ProductDetailsActions;
