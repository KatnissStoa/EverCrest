'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, Loader2 } from "lucide-react";
import clsx from "clsx";

type AsyncLinkProps = {
  label: string;
  href: string;
  className?: string;
};

export const AsyncLink = ({ label, href, className }: AsyncLinkProps) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClick = async () => {
    if (loading) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", href);
      }
    } else {
      router.push(href);
    }
    setLoading(false);
  };

  return (
    <motion.button
      type="button"
      role="link"
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        "group inline-flex items-center gap-2 text-[0.95rem] font-medium text-gilded transition-colors duration-500 hover:text-midnight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gilded",
        className
      )}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Processing</span>
        </>
      ) : (
        <>
          <span>{label}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
        </>
      )}
    </motion.button>
  );
};
