import Hero from "@/src/components/home/hero/Hero";
import NewFoods from "@/src/components/home/NewFoods";
import Newdrinks from "@/src/components/home/NewDrinks";
import CategorySection from "@/src/components/home/categories/CategorySection";
import WhyChooseUs from "@/src/components/home/why-choose-us/WhyChooseUs";

export default function Home() {
  return (
    <main>
      <Hero/>
      <section className="w-[80%] mx-auto py-10 space-y-10">
        <CategorySection />
        <NewFoods />
        <Newdrinks />
        <WhyChooseUs/>
      </section>
    </main>
  );
}