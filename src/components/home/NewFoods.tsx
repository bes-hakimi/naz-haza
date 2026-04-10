import { foods } from "@/src/data/food";
import ProductCard from "@/src/components/ProductCard";

export default function NewFoods() {
    return (
        <section className="py-10 px-6">
            <h2 className="text-2xl font-bold mb-6">
                New Foods
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {foods.slice(0, 4).map((food) => (
                    <ProductCard key={food.id} food={food} />
                ))}
            </div>
        </section>
    );
}