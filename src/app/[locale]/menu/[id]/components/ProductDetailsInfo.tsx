
import { formatPrice } from "@/src/utils/formatPrice";
import type { Locale } from "@/src/types/locale";
import { Items } from "@/src/types/product";
import ProductDetailsActions from "./ProductDetailsActions";

interface ProductDetailsInfoProps {
  item: Items;
  locale: Locale;
  labels: {
    category: string;
    price: string;
    addToCart: string;
    wishlist: string;
    buyNow: string;
  };
}

const ProductDetailsInfo = ({
  item,
  locale,
  labels,
}: ProductDetailsInfoProps) => {
  return (
    <div className="rounded-lg bg-white dark:bg-gray-800 p-3 md:p-6 shadow-xl ring-1 ring-black/5 sm:p-8">
      <div className="space-y-2 md:space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-600">
            {labels.category}
          </p>
          <h1 className="mt-1 md:mt-3 text-xl md:text-3xl font-black tracking-tight text-gray-900 dark:text-gray-300 sm:text-4xl">
            {item.name[locale]}
          </h1>
        </div>

        <p className="text-sm leading-8 text-gray-600 dark:text-gray-400 sm:text-base">
          {item.description[locale]}
        </p>

        <div className="rounded-lg bg-gray-100 dark:bg-gray-700 p-3 md:p-5 ring-1 ring-gray-200 dark:ring-gray-600">
          <p className="text-sm text-gray-500 dark:text-gray-300">{labels.price}</p>
          <p className="mt-2 text-lg md:text-2xl font-black text-primary-600">
            {formatPrice(item.price, locale)}
          </p>
        </div>

        <ProductDetailsActions
          item={item}
          addToCartLabel={labels.addToCart}
          wishlistLabel={labels.wishlist}
          buyNowLabel={labels.buyNow}
        />
      </div>
    </div>
  );
};

export default ProductDetailsInfo;
