import { Hero } from "@/components/sections/hero";
import { ServicePillars } from "@/components/sections/service-pillars";
import { CaseHighlights } from "@/components/sections/case-highlights";
import { FAQ } from "@/components/sections/faq";
import { About } from "@/components/sections/about";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicePillars />
      <CaseHighlights />
      <FAQ />
      <About />
    </>
  );
}
