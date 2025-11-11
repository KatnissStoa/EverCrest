import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceDetails } from "@/data/services";
import { ServiceCarousel } from "@/components/service/service-carousel";
import { AsyncButton } from "@/components/ui/async-button";
import { AsyncLink } from "@/components/ui/async-link";
import { Reveal } from "@/components/animations/reveal";

type ServicePageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = serviceDetails.find((item) => item.slug === params.slug);
  if (!service) {
    return {
      title: "Service Not Found",
    };
  }
  return {
    title: service.name,
    description: service.tagline,
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = serviceDetails.find((item) => item.slug === params.slug);
  if (!service) {
    notFound();
  }

  return (
    <div className="bg-cream py-24">
      <div className="page-container flex flex-col gap-14">
        <Reveal className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center rounded-full bg-gilded/20 px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.4em] text-gilded">
            Service Pillar
          </span>
          <h1 className="text-display-l leading-tight text-midnight">
            {service.name}
          </h1>
          <p className="max-w-3xl text-[1.05rem] text-charcoal/80">
            {service.tagline}
          </p>
        </Reveal>

        <ServiceCarousel images={service.heroImages} title={service.name} />

        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-10">
            <section className="space-y-6 text-[0.98rem] leading-[1.8] text-charcoal/80">
              {service.overview.map((paragraph, idx) => (
                <Reveal key={idx} delay={idx * 0.1}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </section>

            <section className="rounded-[32px] bg-white/90 p-8 shadow-[0_24px_60px_rgba(10,26,46,0.12)]">
              <Reveal className="flex flex-col gap-6">
                <div>
                  <h2 className="font-display text-[1.8rem] text-midnight">
                    {service.methodology.title}
                  </h2>
                  <p className="mt-3 text-[0.95rem] text-charcoal/70">
                    {service.methodology.description}
                  </p>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                  {service.methodology.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-[24px] bg-mist/80 p-6 shadow-[0_12px_32px_rgba(10,26,46,0.12)]"
                    >
                      <h3 className="font-display text-[1.2rem] text-midnight">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-[0.9rem] text-charcoal/70">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>

            {service.timeline ? (
              <section className="space-y-6">
                <h2 className="font-display text-[1.6rem] text-midnight">
                  Progression Timeline
                </h2>
                <div className="relative border-l border-gilded/50 pl-8">
                  <div className="absolute left-[-9px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-gilded via-gilded/50 to-transparent" />
                  <div className="space-y-8">
                    {service.timeline.map((step) => (
                      <Reveal key={step.stage}>
                        <div className="relative rounded-[24px] bg-white/90 p-6 shadow-[0_16px_36px_rgba(10,26,46,0.12)]">
                          <span className="absolute -left-11 top-6 flex h-7 w-7 items-center justify-center rounded-full bg-gilded text-[0.75rem] font-semibold text-midnight shadow-[0_8px_20px_rgba(201,169,110,0.32)]">
                            •
                          </span>
                          <h3 className="font-display text-[1.2rem] text-midnight">
                            {step.stage}
                          </h3>
                          <p className="mt-2 text-[0.9rem] text-charcoal/70">
                            {step.description}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            {service.partnerSpotlight ? (
              <section className="space-y-6">
                <h2 className="font-display text-[1.6rem] text-midnight">
                  Partner Spotlights
                </h2>
                <div className="grid gap-6 md:grid-cols-3">
                  {service.partnerSpotlight.map((partner) => (
                    <Reveal
                      key={partner.name}
                      className="rounded-[24px] bg-mist/80 p-6 shadow-[0_16px_34px_rgba(10,26,46,0.12)]"
                    >
                      <h3 className="text-[1rem] font-semibold uppercase tracking-[0.2em] text-midnight">
                        {partner.name}
                      </h3>
                      <p className="mt-3 text-[0.9rem] text-charcoal/70">
                        {partner.description}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </section>
            ) : null}

            {service.industryTags ? (
              <section className="space-y-4">
                <h2 className="font-display text-[1.6rem] text-midnight">
                  Industry Domains
                </h2>
                <div className="flex flex-wrap gap-3">
                  {service.industryTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-midnight/15 bg-white/80 px-4 py-2 text-[0.85rem] text-midnight shadow-[0_10px_24px_rgba(10,26,46,0.12)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="space-y-8">
            <div className="rounded-[28px] bg-midnight text-cream p-8 shadow-[0_24px_60px_rgba(10,26,46,0.18)]">
              <h3 className="font-display text-[1.4rem]">Ready to collaborate?</h3>
              <p className="mt-3 text-[0.9rem] text-cream/80">
                Schedule a diagnostic conversation tailored to your priorities.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <AsyncButton href={service.cta.scheduleHref}>
                  Schedule a Consultation
                </AsyncButton>
                {service.cta.secondary ? (
                  <AsyncButton
                    href={service.cta.secondary.href}
                    variant={service.cta.secondary.variant ?? "navy"}
                  >
                    {service.cta.secondary.label}
                  </AsyncButton>
                ) : null}
              </div>
            </div>

            {service.academicHighlights ? (
              <div className="rounded-[28px] bg-white/90 p-6 shadow-[0_18px_48px_rgba(10,26,46,0.12)]">
                <h3 className="font-display text-[1.25rem] text-midnight">
                  Academic Impact
                </h3>
                <div className="mt-4 space-y-4">
                  {service.academicHighlights.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between rounded-[18px] bg-mist/70 px-4 py-3"
                    >
                      <span className="text-[0.85rem] text-charcoal/70">
                        {stat.label}
                      </span>
                      <span className="text-[1.2rem] font-semibold text-midnight">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {service.engagementMetrics ? (
              <div className="rounded-[28px] bg-white/90 p-6 shadow-[0_18px_48px_rgba(10,26,46,0.12)]">
                <h3 className="font-display text-[1.25rem] text-midnight">
                  Engagement Metrics
                </h3>
                <div className="mt-4 space-y-4">
                  {service.engagementMetrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col">
                      <span className="text-[0.85rem] text-charcoal/70">
                        {metric.label}
                      </span>
                      <span className="text-[1.35rem] font-semibold text-midnight">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {service.growthMetrics ? (
              <div className="rounded-[28px] bg-white/90 p-6 shadow-[0_18px_48px_rgba(10,26,46,0.12)]">
                <h3 className="font-display text-[1.25rem] text-midnight">
                  Growth Outcomes
                </h3>
                <div className="mt-4 space-y-4">
                  {service.growthMetrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col">
                      <span className="text-[0.85rem] text-charcoal/70">
                        {metric.label}
                      </span>
                      <span className="text-[1.35rem] font-semibold text-midnight">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="rounded-[28px] bg-mist/70 p-6 shadow-[0_18px_48px_rgba(10,26,46,0.12)]">
              <h3 className="font-display text-[1.25rem] text-midnight">
                Success Snapshots
              </h3>
              <div className="mt-4 space-y-4">
                {service.sidebarCases.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[20px] bg-white/90 p-5 shadow-[0_14px_34px_rgba(10,26,46,0.12)]"
                  >
                    <p className="text-[0.85rem] font-semibold text-midnight">
                      {item.title}
                    </p>
                    <p className="mt-2 text-[0.9rem] text-charcoal/70">
                      {item.result}
                    </p>
                    <div className="mt-3">
                      <AsyncLink label="Learn More >" href={item.link} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
