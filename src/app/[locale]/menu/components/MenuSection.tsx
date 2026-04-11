// src/components/menu/MenuSection.tsx
import ProductCard from "@/src/components/ui/ProductCard";
import { Items } from "@/src/types/item";

interface Props {
  title: string;
  description?: string;
  items: Items[];
}

const MenuSection = ({ title, description, items }: Props) => {
  if (!items.length) return null;

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2 border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
