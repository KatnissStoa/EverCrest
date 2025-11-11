'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutContent } from "@/data/home";
import { Reveal } from "@/components/animations/reveal";

export const About = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="page-container flex flex-col gap-16">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center rounded-full bg-gilded/20 px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.4em] text-gilded">
              About Evercrest
            </span>
            <h2 className="text-display-l leading-tight text-midnight text-balance">
              {aboutContent.heading}
            </h2>
            <p className="text-[1rem] leading-[1.7] text-charcoal/80">
              {aboutContent.description}
            </p>
            <p className="text-[0.95rem] leading-[1.8] text-charcoal/70">
              {aboutContent.narrative}
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {aboutContent.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[24px] bg-white/80 p-6 text-center shadow-[0_14px_32px_rgba(10,26,46,0.12)] backdrop-blur"
                >
                  <p className="text-[2rem] font-semibold text-midnight">
                    {stat.value}
                  </p>
                  <p className="text-[0.8rem] uppercase tracking-[0.3em] text-charcoal/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="relative">
            <div className="relative overflow-hidden rounded-[36px] bg-midnight/10 shadow-[0_24px_60px_rgba(10,26,46,0.16)]">
              <Image
                src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1400&q=80"
                alt="Evercrest partners collaborating globally"
                width={800}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0.2 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-150px" }}
        transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
        className="mt-24"
      >
        <div className="relative h-[420px] w-full overflow-hidden">
          <Image
            src={aboutContent.background}
            alt="Global collaboration backdrop"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream/20 to-cream/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-cream/80 via-transparent to-cream/85" />
          <div className="relative flex h-full items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="rounded-full border border-white/50 bg-white/70 px-10 py-6 text-center text-midnight shadow-[0_20px_48px_rgba(10,26,46,0.18)] backdrop-blur"
            >
              <p className="text-display-l leading-tight">
                Building Bridges Across Continents
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
