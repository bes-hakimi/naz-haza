"use client";

import { Heart, ShoppingCart } from "lucide-react";
import Button from "@/src/components/ui/Button";
import { Product, ProductVariant } from "@/src/types/product";
import { useCart } from "@/src/context/CartContext";
import { useWishlist } from "@/src/context/WishlistContext";

interface ProductDetailsActionsProps {
  product: Product;
  selectedVariant?: ProductVariant;

  addToCartLabel: string;
  wishlistLabel: string;
  buyNowLabel: string;
}

const ProductDetailsActions = ({
  product,
  selectedVariant,
  addToCartLabel,
  wishlistLabel,
  buyNowLabel,
}: ProductDetailsActionsProps) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const liked = isInWishlist(product.id);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button
        onClick={() =>
          addToCart({
            product,
            variant: selectedVariant,
          })
        }
        leftIcon={<ShoppingCart size={18} />}
        className="rounded-full"
        disabled={!selectedVariant}
      >
        {addToCartLabel}
      </Button>

      <Button
        variant="outline"
        onClick={() =>
          toggleWishlist({
            product,
            variant: selectedVariant,
          })
        }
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