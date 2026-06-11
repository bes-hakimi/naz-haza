"use client";

import Image from "next/image";
import HeroContent from "./HeroContent";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative w-full h-40 md:h-[70vh] overflow-hidden rounded-lg md:rounded-2xl">

      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero/hero-1.png"
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />
      </motion.div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-black/10" />
      <div className="absolute inset-0 bg-linear-to-t from-primary-500/60 to-transparent" />
      {/* Content */}
      <HeroContent />
    </section>
  );
};

export default Hero;