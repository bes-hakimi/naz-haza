import { drinks } from "@/src/data/drink";
import ProductCard from "@/src/components/ProductCard";

export default function Newdrinks() {
    return (
        <section className="py-10 px-6">
            <h2 className="text-2xl font-bold mb-6">
                New drinks
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {drinks.slice(0, 4).map((drink) => (
                    <ProductCard key={drink.id} food={drink} />
                ))}
            </div>
        </section>
    );
}