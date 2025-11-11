export type ServicePillar = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  detailsLink: string;
};

export type CaseStudyPreview = {
  slug: string;
  label: string;
  title: string;
  image: string;
  buttonLabel: string;
};

export const heroContent = {
  tagline: "Guiding transformative journeys since 2018",
  title: "Your Future, Architected",
  description:
    "We craft pathways from potential to prominence—whether you're a student discovering your destiny, a community seeking connection, or an innovator reshaping markets.",
  cta: {
    label: "Explore Our Pillars",
    href: "#services",
  },
  background:
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1800&q=80",
};

export const servicePillars: ServicePillar[] = [
  {
    id: "education",
    number: "01",
    title: "Education & Career Consultancy: The Architects of Destiny",
    subtitle: "Nurturing potential from spark to significance.",
    description:
      "Nurturing seeds of potential from age 10 to global academia, guiding young adults from uncertainty to purposeful careers.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    detailsLink: "/services/education-and-career",
  },
  {
    id: "community",
    number: "02",
    title: "Community Building & Events: The Weavers of Human Connection",
    subtitle: "Turning gatherings into enduring ecosystems.",
    description:
      "Cultivating collective spirit for SingCham & NUIH, transforming groups into thriving ecosystems through unforgettable experiences.",
    image:
      "https://images.unsplash.com/photo-1542744095-291d1f67b221?auto=format&fit=crop&w=1600&q=80",
    detailsLink: "/services/community-building",
  },
  {
    id: "innovation",
    number: "03",
    title: "Consumer & Technology Business Development: The Alchemy of Innovation",
    subtitle: "Scaling brave ideas into market legacies.",
    description:
      "Catalyzing breakthrough discoveries into market legacies for consumer pioneers and deep tech visionaries.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80",
    detailsLink: "/services/consumer-technology",
  },
];

export const caseHighlights: CaseStudyPreview[] = [
  {
    slug: "youth-development",
    label: "Youth Development",
    title: "150+ Students Guided to Top-Tier Global Universities",
    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80",
    buttonLabel: "Read Case Study",
  },
  {
    slug: "community-ecosystem",
    label: "Community Ecosystem",
    title: "SingCham Annual Gala: 800+ Attendees, Unprecedented Engagement",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    buttonLabel: "Read Case Study",
  },
  {
    slug: "deep-tech-launch",
    label: "Deep Tech Launch",
    title: "AI Diagnostics Startup: From Lab to $50M Series A",
    image:
      "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=1200&q=80",
    buttonLabel: "Read Case Study",
  },
  {
    slug: "consumer-growth",
    label: "Consumer Growth",
    title: "Sustainable Fashion Brand: 300% Market Expansion in 18 Months",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    buttonLabel: "Read Case Study",
  },
];

export const faqs = [
  {
    question: "What age groups do you support in education consultancy?",
    answer:
      "We support learners from age 10 through early-career professionals. Our advisors tailor academic roadmaps, skill-building frameworks, and global admissions strategies to meet each milestone in a student's life, ensuring continuity from foundational exploration to postgraduate specialisation.",
  },
  {
    question: "How do you measure success in community building?",
    answer:
      "Each program begins with co-created success indicators—from attendance and participation scores to sentiment analysis and post-event activation. We pair qualitative storytelling with quantitative dashboards, revealing not just turnout but long-term relationship strength.",
  },
  {
    question: "What stages of startups do you work with?",
    answer:
      "Our innovation team partners with founders from pre-seed concept refinement to pre-IPO growth. We build go-to-market playbooks, calibrate product positioning, and orchestrate investor narratives that unlock funding and scale.",
  },
  {
    question: "Do you operate internationally?",
    answer:
      "Yes. Our core team is anchored in Singapore with partner strategists in North America, Europe, and the Middle East. We deploy locally nuanced teams who can navigate cultural dynamics while preserving strategic coherence across markets.",
  },
  {
    question: "What is your typical engagement model?",
    answer:
      "Engagements begin with a diagnostic sprint, leading to a co-authored roadmap. Based on complexity, we offer retained advisory, project-based delivery, or embedded leadership pods that operate alongside your teams for 3 to 12 months.",
  },
  {
    question: "How do you ensure cultural sensitivity across markets?",
    answer:
      "We invest in ethnographic research, cross-market advisory councils, and multilingual storytelling. Every strategy undergoes a cultural resonance audit, ensuring communications and activations honour local perspectives while delivering global consistency.",
  },
];

export const aboutContent = {
  heading: "Evercrest is the companion for those shaping tomorrow.",
  description:
    "We bring together strategists, educators, community weavers, and venture builders who believe in progress with purpose. From Marina Bay to Manhattan, we are known for our storytelling prowess, analytical rigour, and the humanity we bring to each partnership.",
  stats: [
    { label: "Global Admissions Offers", value: "320+" },
    { label: "Communities Activated", value: "45" },
    { label: "Innovation Capital Raised", value: "$210M" },
  ],
  narrative:
    "Our work spans continents and cultures, yet our promise is consistent: every engagement is designed to reveal clarity, ignite confidence, and deliver measurable momentum.",
  background:
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1500&q=80",
};
