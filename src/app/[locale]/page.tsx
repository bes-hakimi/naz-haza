import Hero from "@/src/components/home/hero/Hero";
import NewFoods from "@/src/components/home/NewFoods";
import Newdrinks from "@/src/components/home/NewDrinks";

export default function Home() {
  return (
    <main>
      <Hero
        title="Welcome to Gull Yakh"
        subtitle="Taste the best traditional Afghan food in Kabul"
        backgroundImage="/images/hero/hero.jpg"
        ctaText="View Menu"
      />
      <section className="w-[80%] mx-auto py-10 space-y-10">
        <NewFoods />
        <Newdrinks />
      </section>
    </main>
  );
}