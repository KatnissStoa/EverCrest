'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import clsx from "clsx";

type Variant = "gold" | "navy" | "ghost";

type AsyncButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  onAction?: () => Promise<void> | void;
  icon?: React.ReactNode;
};

export const AsyncButton = ({
  children,
  href,
  variant = "gold",
  className,
  onAction,
  icon,
}: AsyncButtonProps) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleNavigation = async () => {
    if (!href) return;

    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
      return;
    }

    if (href.startsWith("http") || href.startsWith("mailto:")) {
      window.location.href = href;
      return;
    }

    if (href.startsWith("tel:")) {
      window.location.href = href;
      return;
    }

    if (href) {
      router.push(href);
    }
  };

  const handleClick = async () => {
    if (loading) return;
    setLoading(true);
    const latency = new Promise((resolve) => setTimeout(resolve, 700));
    if (onAction) {
      await Promise.allSettled([latency, Promise.resolve(onAction())]);
    } else {
      await latency;
    }
    if (href || onAction) {
      await handleNavigation();
    }
    setLoading(false);
  };

  const baseStyles =
    "group relative inline-flex items-center justify-center rounded-full px-6 py-3 text-[0.875rem] font-medium tracking-wide transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  const variants: Record<Variant, string> = {
    gold: "bg-gilded text-midnight shadow-[0_16px_32px_rgba(201,169,110,0.32)] hover:shadow-[0_18px_38px_rgba(10,26,46,0.22)] focus-visible:outline-gilded",
    navy: "bg-midnight text-cream shadow-[0_16px_32px_rgba(10,26,46,0.32)] hover:shadow-[0_18px_38px_rgba(10,26,46,0.4)] focus-visible:outline-midnight",
    ghost:
      "bg-transparent text-midnight ring-1 ring-inset ring-midnight/20 hover:ring-midnight/40 focus-visible:outline-midnight",
  };

  return (
    <motion.button
      type="button"
      whileHover={{ y: -4, rotateX: 5 }}
      whileTap={{ y: -1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={clsx(baseStyles, variants[variant], className)}
      onClick={handleClick}
      disabled={loading}
    >
      <span className="flex items-center gap-2">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading</span>
          </>
        ) : (
          <>
            {children}
            {icon ? (
              <span className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                {icon}
              </span>
            ) : null}
          </>
        )}
      </span>
    </motion.button>
  );
};
