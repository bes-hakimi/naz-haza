import ProductCard from "@/src/components/ui/ProductCard";
import { Product } from "@/src/types/product";

interface ShopGridProps {
  items: Product[];
}

const ShopGrid = ({ items }: ShopGridProps) => {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <ProductCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ShopGrid;