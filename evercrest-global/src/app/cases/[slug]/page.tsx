import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { caseStudies } from "@/data/cases";
import { Reveal } from "@/components/animations/reveal";
import { AsyncButton } from "@/components/ui/async-button";
import { AsyncLink } from "@/components/ui/async-link";

type CasePageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: CasePageProps): Metadata {
  const study = caseStudies.find((item) => item.slug === params.slug);
  if (!study) {
    return { title: "Case Not Found" };
  }
  return {
    title: study.title,
    description: `${study.sector} success story with Evercrest Global.`,
  };
}

export default function CasePage({ params }: CasePageProps) {
  const study = caseStudies.find((item) => item.slug === params.slug);
  if (!study) {
    notFound();
  }

  const similarCases = caseStudies.filter((item) =>
    study.similar.includes(item.slug)
  );

  return (
    <div className="bg-cream py-24">
      <div className="page-container flex flex-col gap-12">
        <Reveal className="flex flex-col gap-3">
          <span className="inline-flex w-fit items-center rounded-full bg-gilded/20 px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.4em] text-gilded">
            {study.sector}
          </span>
          <h1 className="text-display-l leading-tight text-midnight">
            {study.title}
          </h1>
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-midnight/10 shadow-[0_24px_60px_rgba(10,26,46,0.16)]">
            <div className="relative aspect-[5/3] w-full">
              <Image
                src={study.heroImage}
                alt={study.title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-10 text-[0.98rem] leading-[1.8] text-charcoal/80">
            <ContentSection title="Client Background" paragraphs={study.clientBackground} />
            <ContentSection title="Challenges" paragraphs={study.challenge} />
            <ContentSection title="Evercrest Solution" paragraphs={study.solution} />

            <section className="rounded-[28px] bg-white/90 p-8 shadow-[0_20px_52px_rgba(10,26,46,0.12)]">
              <h2 className="font-display text-[1.6rem] text-midnight">
                Quantifiable Results
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {study.results.map((result) => (
                  <div
                    key={result.label}
                    className="rounded-[22px] bg-mist/70 p-5 text-center shadow-[0_16px_36px_rgba(10,26,46,0.12)]"
                  >
                    <p className="text-[1.6rem] font-semibold text-midnight">
                      {result.value}
                    </p>
                    <p className="mt-2 text-[0.85rem] uppercase tracking-[0.3em] text-charcoal/60">
                      {result.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <ContentSection title="Key Insights" paragraphs={study.insights} />
          </div>

          <aside className="space-y-8">
            <div className="rounded-[28px] bg-midnight text-cream p-8 shadow-[0_24px_60px_rgba(10,26,46,0.2)]">
              <h3 className="font-display text-[1.4rem]">启动您的成功故事</h3>
              <p className="mt-3 text-[0.9rem] text-cream/80">
                与 Evercrest Global 团队对接，让成果复制到您的组织中。
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <AsyncButton href="/consultation">Start Your Journey</AsyncButton>
                <AsyncButton href="/#services" variant="navy">
                  Explore Services
                </AsyncButton>
              </div>
            </div>

            <div className="rounded-[28px] bg-white/90 p-6 shadow-[0_18px_48px_rgba(10,26,46,0.12)]">
              <h3 className="font-display text-[1.25rem] text-midnight">
                客户证言
              </h3>
              <blockquote className="mt-4 space-y-3 text-[0.95rem] text-charcoal/75">
                <p>“{study.testimonial.quote}”</p>
                <footer className="text-[0.85rem] font-medium text-midnight">
                  {study.testimonial.name} · {study.testimonial.role}
                </footer>
              </blockquote>
            </div>

            <div className="rounded-[28px] bg-mist/70 p-6 shadow-[0_18px_48px_rgba(10,26,46,0.12)]">
              <h3 className="font-display text-[1.25rem] text-midnight">
                深入了解
              </h3>
              <p className="mt-3 text-[0.9rem] text-charcoal/70">
                想了解类似项目如何落地？预约咨询，我们将分享背后的方法论与执行细节。
              </p>
              <div className="mt-3">
                <AsyncLink label="Arrange a Discovery Call" href="/consultation" />
              </div>
            </div>
          </aside>
        </div>

        <section className="space-y-6">
          <h2 className="font-display text-[1.6rem] text-midnight">
            Similar Cases
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {similarCases.map((item) => (
              <Reveal
                key={item.slug}
                className="rounded-[28px] bg-white/90 p-6 shadow-[0_18px_48px_rgba(10,26,46,0.12)]"
              >
                <div className="relative h-48 w-full overflow-hidden rounded-[24px]">
                  <Image
                    src={item.heroImage}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-3">
                  <span className="inline-flex w-fit items-center rounded-full bg-gilded/20 px-3 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.3em] text-gilded">
                    {item.sector}
                  </span>
                  <h3 className="font-display text-[1.2rem] text-midnight">
                    {item.title}
                  </h3>
                  <AsyncLink label="Read Case Study" href={`/cases/${item.slug}`} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

const ContentSection = ({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: string[];
}) => (
  <section className="space-y-4">
    <h2 className="font-display text-[1.6rem] text-midnight">{title}</h2>
    <div className="space-y-4">
      {paragraphs.map((text, index) => (
        <Reveal key={`${title}-${index}`}>
          <p>{text}</p>
        </Reveal>
      ))}
    </div>
  </section>
);
