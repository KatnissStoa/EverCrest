'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import { caseHighlights } from "@/data/home";
import { SectionTitle } from "@/components/section-title";
import { AsyncButton } from "@/components/ui/async-button";
import { Reveal } from "@/components/animations/reveal";

export const CaseHighlights = () => {
  return (
    <section id="cases" className="bg-cream py-20 sm:py-28">
      <div className="page-container flex flex-col gap-14">
        <SectionTitle
          title="Stories of Transformation"
          align="left"
          className="items-start text-left"
        />

        <div className="grid gap-10 md:grid-cols-2">
          {caseHighlights.map((item, index) => (
            <Reveal key={item.slug} delay={0.1 * index} className="h-full">
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_20px_48px_rgba(10,26,46,0.12)]"
              >
                <div className="relative">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-gilded px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.3em] text-midnight shadow-[0_12px_28px_rgba(201,169,110,0.32)]">
                    {item.label}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-6 p-8">
                  <h3 className="font-display text-[1.4rem] leading-tight text-midnight">
                    {item.title}
                  </h3>
                  <AsyncButton
                    href={`/cases/${item.slug}`}
                    variant="navy"
                    className="self-start"
                  >
                    {item.buttonLabel}
                  </AsyncButton>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
