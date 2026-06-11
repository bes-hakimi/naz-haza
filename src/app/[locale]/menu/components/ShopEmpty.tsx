// src/components/shop/ShopEmpty.tsx

interface ShopEmptyProps {
  title: string;
  description: string;
}

const ShopEmpty = ({ title, description }: ShopEmptyProps) => {
  return (
    <div className="rounded-xl border border-dashed border-gray-300 bg-white/80 px-6 py-14 text-center shadow-sm">
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
};

export default ShopEmpty;