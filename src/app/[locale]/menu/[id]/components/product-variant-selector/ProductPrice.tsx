import { formatPrice } from "@/src/utils/formatPrice";
import { Locale } from "@/src/types/locale";

interface ProductPriceProps {
  locale: Locale;

  price: number;

  regularPrice?: number;

  stock?: number;
}

const ProductPrice = ({
  locale,
  price,
  regularPrice,
  stock,
}: ProductPriceProps) => {
  const hasDiscount =
    regularPrice &&
    regularPrice > price;

  const discountPercentage = hasDiscount
    ? Math.round(
      ((regularPrice - price) / regularPrice) * 100
    )
    : 0;

  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-black text-primary-600">
          {formatPrice(price, locale)}
        </h2>

        {hasDiscount && (
          <>
            <span className="text-base text-gray-400 line-through">
              {formatPrice(regularPrice, locale)}
            </span>

            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600 dark:bg-red-950 dark:text-red-300">
              {discountPercentage}% {locale === "fa" ? "تخفیف" : "Discount"}
            </span>
          </>
        )}
      </div>

      <div className="mt-2 text-sm">
        {stock === undefined ? null : stock <= 0 ? (
          <span className="font-medium text-red-500">
            {locale === "fa" ? "نا موجود" : "Out of Stock"}
          </span>
        ) : stock <= 5 ? (
          <span className="font-medium text-amber-500">
            {locale === "fa"
              ? `تنها ${stock} عدد باقی مانده`
              : `Only ${stock} left in stock`}
          </span>
        ) : (
          <span className="font-medium text-green-600">
            {locale === "fa" ? "موجود" : "In Stock"}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProductPrice;