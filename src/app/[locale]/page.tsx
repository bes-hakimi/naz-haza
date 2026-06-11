import Hero from "@/src/components/home/hero/Hero";
import NewProducts from "@/src/components/home/NewProducts";
import PopularProducts from "@/src/components/home/PopularProducts";
import CategorySection from "@/src/components/home/categories/CategorySection";
import WhyChooseUs from "@/src/components/home/why-choose-us/WhyChooseUs";
import Gallery from "@/src/components/home/gallery/Gallery";
import Testimonials from "@/src/components/home/testimonials/Testimonials";
import Contact from "@/src/components/home/contact/Contact";


export default function Home() {
  return (
    <main>
      <div className="mt-20">
        <Hero />
      </div>
      <section className="space-y-5 md:space-y-10">
        <CategorySection />
        <NewProducts />
        <PopularProducts />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </section>
    </main>
  );
}