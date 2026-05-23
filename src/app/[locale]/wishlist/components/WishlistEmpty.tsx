// src/app/[locale]/wishlist/components/WishlistEmpty.tsx

import Link from "next/link";
import Button from "@/src/components/ui/Button";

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
    <div className="rounded-xl bg-white dark:bg-gray-800 p-4 xl:px-6 xl:py-16 text-center xl:shadow-xl ring-1 ring-black/8">
      
      <h2 className="text-lg xl:text-3xl font-bold text-gray-900 dark:text-gray-300">
        {title}
      </h2>

      <p className="mx-auto mt-1 md:mt-3 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400 sm:text-base">
        {description}
      </p>

      <div className="mt-3 md:mt-6">
        <Link href="/menu">
          <Button size="md" variant="primary">
            {buttonLabel}
          </Button>
        </Link>
      </div>

    </div>
  );
};

export default WishlistEmpty;