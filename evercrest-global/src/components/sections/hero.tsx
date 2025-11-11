'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import { heroContent } from "@/data/home";
import { AsyncButton } from "@/components/ui/async-button";

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-cream"
    >
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={heroContent.background}
          alt="Evercrest Global advisors collaborating"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/90 via-cream/75 to-midnight/45" />
      </motion.div>

      <div className="page-container relative z-10 flex flex-col items-center gap-6 text-center text-balance md:items-start md:text-left">
        <motion.span
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-[0.8rem] font-medium uppercase tracking-[0.4em] text-gilded shadow-[0_12px_30px_rgba(10,26,46,0.12)]"
        >
          {heroContent.tagline}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 38 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.95, ease: [0.23, 1, 0.32, 1] }}
          className="text-display-xl leading-[1.05] text-midnight"
        >
          {heroContent.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 38 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.95, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-2xl text-[1.05rem] text-charcoal/85"
        >
          {heroContent.description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 38 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.95, ease: [0.23, 1, 0.32, 1] }}
        >
          <AsyncButton href={heroContent.cta.href} icon={<span>&rsaquo;</span>}>
            {heroContent.cta.label}
          </AsyncButton>
        </motion.div>
      </div>
    </section>
  );
};
