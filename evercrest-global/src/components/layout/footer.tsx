'use client';

import Image from "next/image";
import { useState } from "react";
import { Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

const quickLinks = [
  { label: "Services", href: "/#services" },
  { label: "Cases", href: "/#cases" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || loading) return;

    setLoading(true);
    setSuccess(false);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLoading(false);
    setSuccess(true);
    setEmail("");
  };

  return (
    <footer id="contact" className="py-16">
      <div className="page-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="rounded-[32px] bg-mist px-6 py-10 shadow-[0_24px_60px_rgba(10,26,46,0.12)] md:px-10"
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
            <div className="flex flex-col gap-6 lg:max-w-xs">
              <div className="relative h-16 w-28">
                <Image
                  src="/evercrest-logo.svg"
                  alt="Evercrest Global logo"
                  fill
                  className="object-contain logo-blend"
                />
              </div>
              <p className="text-[0.95rem] text-charcoal/70">
                Evercrest Global architects transformative journeys for
                families, communities, and innovators with a horizon-wide view.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-charcoal shadow-[0_10px_24px_rgba(10,26,46,0.12)] transition-all duration-500 hover:-translate-y-1 hover:bg-midnight hover:text-cream"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="mailto:hello@evercrestglobal.com"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-charcoal shadow-[0_10px_24px_rgba(10,26,46,0.12)] transition-all duration-500 hover:-translate-y-1 hover:bg-midnight hover:text-cream"
                  aria-label="Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid flex-1 gap-8 md:grid-cols-2">
              <div className="flex flex-col gap-4">
                <h3 className="text-[0.85rem] font-semibold uppercase tracking-[0.3em] text-charcoal/60">
                  Global Headquarters
                </h3>
                <p className="font-display text-[1.05rem] text-midnight">
                  Marina Bay Financial Centre, Singapore
                </p>

                <h3 className="mt-6 text-[0.85rem] font-semibold uppercase tracking-[0.3em] text-charcoal/60">
                  Contact
                </h3>
                <p className="font-display text-[1.05rem] text-midnight">
                  +65 6789 0123
                </p>

                <h3 className="mt-6 text-[0.85rem] font-semibold uppercase tracking-[0.3em] text-charcoal/60">
                  Email
                </h3>
                <p className="font-display text-[1.05rem] text-midnight">
                  hello@evercrestglobal.com
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-[0.85rem] font-semibold uppercase tracking-[0.3em] text-charcoal/60">
                    Quick Navigation
                  </h3>
                  <ul className="mt-4 space-y-3 text-[0.95rem] text-charcoal/75">
                    {quickLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="transition-colors duration-500 hover:text-midnight"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl bg-white/90 p-5 shadow-[0_18px_40px_rgba(10,26,46,0.12)]"
                >
                  <div className="flex flex-col gap-3">
                    <div>
                      <label
                        htmlFor="newsletter"
                        className="text-[0.8rem] font-medium uppercase tracking-[0.2em] text-charcoal/60"
                      >
                        Stay Informed
                      </label>
                      <p className="mt-1 text-[0.85rem] text-charcoal/70">
                        Insights, playbooks, and event invitations—delivered
                        monthly.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        id="newsletter"
                        type="email"
                        required
                        placeholder="Email address"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="w-full rounded-full border border-charcoal/15 bg-white px-4 py-3 text-[0.9rem] text-charcoal outline-none transition-shadow focus:border-midnight/40 focus:shadow-[0_12px_24px_rgba(10,26,46,0.16)]"
                      />
                      <motion.button
                        type="submit"
                        whileHover={{ y: -4, rotateX: 5 }}
                        whileTap={{ y: -1 }}
                        disabled={loading}
                        className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-gilded px-5 py-3 text-[0.85rem] font-medium tracking-wide text-midnight shadow-[0_16px_32px_rgba(201,169,110,0.32)] transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gilded disabled:cursor-not-allowed disabled:opacity-80"
                      >
                        {loading ? "Processing…" : "Subscribe"}
                      </motion.button>
                    </div>
                    <p className="text-[0.75rem] text-charcoal/60">
                      We respect your privacy. Unsubscribe anytime.
                    </p>
                    {success ? (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[0.8rem] font-medium text-midnight"
                      >
                        Thank you—you&apos;re on the list!
                      </motion.p>
                    ) : null}
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/40 pt-6 text-[0.8rem] text-charcoal/65">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p>© {new Date().getFullYear()} Evercrest Global Consultancy. All rights reserved.</p>
              <div className="flex gap-4">
                <a
                  href="/privacy"
                  className="transition-colors duration-500 hover:text-midnight"
                >
                  Privacy
                </a>
                <a
                  href="/terms"
                  className="transition-colors duration-500 hover:text-midnight"
                >
                  Terms
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
