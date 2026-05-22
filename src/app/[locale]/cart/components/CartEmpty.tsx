// src/app/[locale]/cart/components/CartEmpty.tsx
import Link from "next/link";

interface CartEmptyProps {
  title: string;
  description: string;
  buttonLabel: string;
}

const CartEmpty = ({ title, description, buttonLabel }: CartEmptyProps) => {
  return (
    <div className="rounded-xl bg-white p-4 xl:px-6 xl:py-16 text-center md:shadow-xl ring-1 ring-black/7">
      <h2 className="text-xl xl:text-3xl font-bold text-gray-900">{title}</h2>
      <p className="mx-auto mt-2 md:mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
        {description}
      </p>

      <Link
        href="/menu"
        className="mt-3 md:mt-6 inline-flex rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
      >
        {buttonLabel}
      </Link>
    </div>
  );
};

export default CartEmpty;
