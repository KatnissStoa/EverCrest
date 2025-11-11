'use client';

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ServiceCarouselProps = {
  images: string[];
  title: string;
};

export const ServiceCarousel = ({ images, title }: ServiceCarouselProps) => {
  const [index, setIndex] = useState(0);

  const goTo = (nextIndex: number) => {
    const wrapped = (nextIndex + images.length) % images.length;
    setIndex(wrapped);
  };

  return (
    <div className="relative overflow-hidden rounded-[32px] bg-midnight/8 shadow-[0_24px_60px_rgba(10,26,46,0.16)]">
      <div className="relative aspect-[5/3] w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={images[index]}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={images[index]}
              alt={`${title} visual ${index + 1}`}
              fill
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 bg-gradient-to-t from-midnight/65 via-midnight/20 to-transparent p-6 text-white">
        <div className="flex items-center gap-3">
          {images.map((_, dotIndex) => {
            const isActive = dotIndex === index;
            return (
              <button
                key={`${title}-${dotIndex}`}
                className={`h-2 w-8 rounded-full transition-all ${isActive ? "bg-gilded" : "bg-white/40"}`}
                onClick={() => goTo(dotIndex)}
                aria-label={`View slide ${dotIndex + 1}`}
              />
            );
          })}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-4">
        <motion.button
          type="button"
          onClick={() => goTo(index - 1)}
          whileHover={{ scale: 1.05, y: -4 }}
          className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-midnight shadow-[0_20px_40px_rgba(10,26,46,0.18)] transition-all hover:-translate-y-1"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </motion.button>
        <motion.button
          type="button"
          onClick={() => goTo(index + 1)}
          whileHover={{ scale: 1.05, y: -4 }}
          className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-midnight shadow-[0_20px_40px_rgba(10,26,46,0.18)] transition-all hover:-translate-y-1"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </motion.button>
      </div>
    </div>
  );
};
