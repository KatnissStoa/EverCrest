'use client';

import { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  threshold?: number;
  delay?: number;
  once?: boolean;
};

export const Reveal = ({
  children,
  threshold = 0.2,
  delay = 0,
  once = true,
  ...props
}: RevealProps) => {
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            controls.start("visible");
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            controls.start("hidden");
          }
        });
      },
      { threshold }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [controls, once, threshold]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 48 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            delay,
            ease: [0.23, 1, 0.32, 1],
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};
