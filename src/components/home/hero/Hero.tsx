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
          src="/images/hero/hero.jpg"
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />
      </motion.div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

      {/* Floating lights */}
      <motion.div
        className="absolute w-96 h-96 bg-orange-500/20 blur-3xl rounded-full -top-25 -left-25"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.div
        className="absolute w-120 h-125 bg-yellow-400/10 blur-3xl rounded-full -bottom-37 -right-37"
        animate={{ y: [0, -50, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Content */}
      <HeroContent />
    </section>
  );
};

export default Hero;