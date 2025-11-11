'use client';

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/data/home";
import { SectionTitle } from "@/components/section-title";

export const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-20 sm:py-28">
      <div className="page-container flex flex-col items-center gap-12">
        <SectionTitle
          title="Your Questions, Answered"
          subtitle="Transparent guidance so you remain confident at every decision point."
        />

        <div className="w-full max-w-3xl border-y border-charcoal/10">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={false}
                className="border-b border-charcoal/10 last:border-none"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-[1.1rem] font-medium text-midnight">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isActive ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-white text-midnight shadow-[0_12px_26px_rgba(10,26,46,0.12)]"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isActive ? (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <p className="pb-6 text-[0.95rem] leading-[1.7] text-charcoal/75">
                        {faq.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
