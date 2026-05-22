// src/app/[locale]/wishlist/components/WishlistEmpty.tsx
import Link from "next/link";

interface WishlistEmptyProps {
  title: string;
  description: string;
  buttonLabel: string;
}

const WishlistEmpty = ({
  title,
  description,
  buttonLabel,
}: WishlistEmptyProps) => {
  return (
    <div className="rounded-xl bg-white p-4 xl:px-6 xl:py-16 text-center xl:shadow-xl ring-1 ring-black/8 ">
      <h2 className="text-lg xl:text-3xl font-bold text-gray-900 ">
        {title}
      </h2>

      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
        {description}
      </p>

      <Link
        href="/menu"
        className="mt-6 inline-flex rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
      >
        {buttonLabel}
      </Link>
    </div>
  );
};

export default WishlistEmpty;
