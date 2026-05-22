
import { formatPrice } from "@/src/utils/formatPrice";
import type { Locale } from "@/src/types/locale";
import { Items } from "@/src/types/item";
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
    <div className="rounded-2rem bg-white p-6 shadow-xl ring-1 ring-black/5 sm:p-8">
      <div className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-600">
            {labels.category}
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
            {item.name[locale]}
          </h1>
        </div>

        <p className="text-sm leading-8 text-gray-600 sm:text-base">
          {item.description[locale]}
        </p>

        <div className="rounded-2xl bg-[linear-gradient(180deg,#fff8fb_0%,#fffdf7_100%)] p-5 ring-1 ring-primary-100">
          <p className="text-sm text-gray-500">{labels.price}</p>
          <p className="mt-2 text-3xl font-black text-primary-600">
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
