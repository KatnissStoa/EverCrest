'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import { servicePillars } from "@/data/home";
import { SectionTitle } from "@/components/section-title";
import { AsyncLink } from "@/components/ui/async-link";
import { AsyncButton } from "@/components/ui/async-button";
import { Reveal } from "@/components/animations/reveal";

export const ServicePillars = () => {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="page-container flex flex-col items-center gap-16">
        <SectionTitle
          title="Our Pillars of Service"
          subtitle="We partner with families, community architects, and innovators to deliver clarity, connection, and commercial momentum."
        />

        <div className="flex w-full max-w-5xl flex-col gap-12">
          {servicePillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="group overflow-hidden rounded-[32px] bg-mist shadow-[0_20px_48px_rgba(10,26,46,0.12)] transition-all duration-500 hover:bg-white hover:shadow-[0_24px_56px_rgba(10,26,46,0.16)]"
              >
                <div className="grid gap-6 p-6 md:grid-cols-[0.9fr_1fr] md:gap-10 md:p-10">
                  <div className="relative overflow-hidden rounded-[28px] bg-midnight/5">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px]">
                      <Image
                        src={pillar.image}
                        alt={pillar.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gilded text-[1rem] font-semibold text-midnight shadow-[0_12px_26px_rgba(201,169,110,0.32)]">
                        {pillar.number}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 text-left">
                    <h3 className="font-display text-[1.65rem] leading-tight text-midnight">
                      {pillar.title}
                    </h3>
                    <p className="text-[1rem] font-medium text-charcoal/70">
                      {pillar.subtitle}
                    </p>
                    <p className="text-[0.95rem] leading-[1.7] text-charcoal/80">
                      {pillar.description}
                    </p>
                    <div className="mt-4 flex justify-end">
                      <AsyncLink label="Learn More >" href={pillar.detailsLink} />
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <AsyncButton href="/services/education-and-career" variant="navy">
          View All Services
        </AsyncButton>
      </div>
    </section>
  );
};
