'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Linkedin, Mail, Menu, X } from "lucide-react";
import { AsyncButton } from "@/components/ui/async-button";
import clsx from "clsx";

const NAV_LINKS = [
  { label: "Services", href: "/#services", target: "services" },
  { label: "Cases", href: "/#cases", target: "cases" },
  { label: "About", href: "/#about", target: "about" },
  { label: "Contact", href: "/#contact", target: "contact" },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    icon: <Linkedin className="h-4 w-4" />,
    href: "https://www.linkedin.com",
  },
  {
    label: "Email",
    icon: <Mail className="h-4 w-4" />,
    href: "mailto:hello@evercrestglobal.com",
  },
];

export const Header = () => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["hero", "services", "cases", "about", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.4 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [pathname]);

  const computedActive = useMemo(() => {
    if (pathname !== "/") return "";
    return activeSection;
  }, [activeSection, pathname]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "backdrop-blur bg-cream/92 shadow-[0_12px_40px_rgba(10,26,46,0.14)]" : "bg-gradient-to-b from-cream via-cream/80 to-transparent"
      )}
    >
      <div className="page-container flex items-center justify-between gap-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-[28px] bg-mist/70 px-4 py-2 shadow-[0_8px_24px_rgba(10,26,46,0.08)] transition-transform hover:-translate-y-1"
        >
          <div className="relative h-10 w-20">
            <Image
              src="/evercrest-logo.svg"
              alt="Evercrest Global logo"
              fill
              className="object-contain logo-blend"
              priority
            />
          </div>
        </Link>

        <nav className="hidden items-center gap-10 text-[0.9rem] font-medium text-charcoal/80 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === "/" && computedActive === link.target;
            return (
              <Link
                key={link.label}
                href={link.href}
                className="relative py-1 transition-colors duration-500 hover:text-midnight"
              >
                {link.label}
                <AnimatePresence>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-2 mx-auto h-[2px] w-8 rounded-full bg-gilded"
                    />
                  ) : (
                    <motion.span
                      className="absolute inset-x-0 -bottom-2 mx-auto h-[2px] w-0 rounded-full bg-gilded"
                      whileHover={{ width: 32 }}
                    />
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white/80 text-charcoal transition-all duration-500 hover:-translate-y-1 hover:border-midnight/30 hover:text-midnight"
              >
                {item.icon}
              </a>
            ))}
          </div>
          <AsyncButton href="/consultation" variant="gold">
            Start Your Journey
          </AsyncButton>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/10 bg-white/80 lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="border-t border-white/20 bg-cream/95 shadow-2xl lg:hidden"
          >
            <div className="page-container flex flex-col gap-6 py-6">
              <div className="flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[1rem] font-medium text-charcoal/80 hover:text-midnight"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white/80 text-charcoal transition-all duration-500 hover:-translate-y-1 hover:border-midnight/30 hover:text-midnight"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
              <AsyncButton
                href="/consultation"
                variant="gold"
                className="w-full justify-center"
                onAction={() => setMenuOpen(false)}
              >
                Start Your Journey
              </AsyncButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};
