// ...existing code...
import Image from "next/image";
import { HeroProps } from "@/src/types/Hero.types";
import HeroContent from "./HeroContent";

const Hero = ({ title, subtitle, backgroundImage, ctaText }: HeroProps) => {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center">
      {/* Background image using Next/Image */}
      <div className="absolute inset-0 -z-10 h-full">
        <Image
          src={backgroundImage}
          alt={title ?? "Hero background"}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <HeroContent title={title} subtitle={subtitle} ctaText={ctaText} />
    </section>
  );
};

export default Hero;
// ...existing code...