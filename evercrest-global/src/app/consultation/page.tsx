import type { Metadata } from "next";
import { SectionTitle } from "@/components/section-title";
import { ConsultationForm } from "@/components/forms/consultation-form";

export const metadata: Metadata = {
  title: "Begin Your Transformation",
  description:
    "Initiate a consultation with Evercrest Global to architect education pathways, activate communities, and accelerate innovation.",
};

type ConsultationPageProps = {
  searchParams: Record<string, string | string[] | undefined>;
};

export default function ConsultationPage({ searchParams }: ConsultationPageProps) {
  const initialService =
    typeof searchParams?.service === "string" ? searchParams.service : undefined;

  return (
    <div className="bg-cream py-24">
      <div className="page-container flex flex-col items-center gap-12">
        <SectionTitle
          title="Begin Your Transformation"
          subtitle="Share your vision—our team will respond within one business day with a tailored diagnostic call agenda."
        />
        <ConsultationForm initialService={initialService} />
      </div>
    </div>
  );
}
