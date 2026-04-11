// ...existing code...
import Image from "next/image";
import HeroContent from "./HeroContent";

const Hero = () => {
  return (
    <section className="relative w-full h-125 md:h-150 flex items-center justify-center">
      {/* Background image using Next/Image */}
      <div className="absolute inset-0 -z-10 h-full">
        <Image
          src='/images/hero/hero.jpg'
          alt="Hero background"
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <HeroContent />
    </section>
  );
};

export default Hero;
// ...existing code...