import Hero from "@/src/components/home/hero/Hero";
import NewFoods from "@/src/components/home/NewFoods";
import Newdrinks from "@/src/components/home/NewDrinks";
import CategorySection from "@/src/components/home/categories/CategorySection";
import WhyChooseUs from "@/src/components/home/why-choose-us/WhyChooseUs";
import Gallery from "@/src/components/home/gallery/Gallery";
import Testimonials from "@/src/components/home/testimonials/Testimonials";
import Contact from "@/src/components/home/contact/Contact";
import Footer from "@/src/components/footer/Footer";

export default function Home() {
  return (
    <main>
      <div className="mt-20">
        <Hero />
      </div>
      <section className="w-[80%] mx-auto py-10 space-y-10">
        <CategorySection />
        <NewFoods />
        <Newdrinks />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </section>
      <Footer />
    </main>
  );
}