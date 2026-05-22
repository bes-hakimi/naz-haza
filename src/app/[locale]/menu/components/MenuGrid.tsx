// src/components/menu/MenuGrid.tsx
import ProductCard from "@/src/components/ui/ProductCard";
import { Items } from "@/src/types/item";

type MenuItem = Items & {
  menuType: "foods" | "drinks";
};

interface MenuGridProps {
  items: MenuItem[];
}

const MenuGrid = ({ items }: MenuGridProps) => {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <ProductCard key={`${item.menuType}-${item.id}`} item={item} />
      ))}
    </div>
  );
};

export default MenuGrid;
