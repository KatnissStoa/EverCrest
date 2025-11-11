export type CaseStudy = {
  slug: string;
  title: string;
  sector: string;
  heroImage: string;
  clientBackground: string[];
  challenge: string[];
  solution: string[];
  results: { label: string; value: string }[];
  testimonial: { quote: string; name: string; role: string };
  insights: string[];
  similar: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "youth-development",
    title: "Transforming 150+ Students' Academic Journeys in Singapore",
    sector: "Youth Development",
    heroImage:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1600&q=80",
    clientBackground: [
      "The Horizon Scholars Collective is a coalition of Singapore-based families seeking a cohesive advisory partner capable of guiding students from early secondary school into global tertiary pathways.",
      "Evercrest Global was commissioned to harmonise academic strategy, portfolio development, and scholarship attainment across the collective’s 150 learners with diverse aspirations—from liberal arts to quantum computing.",
    ],
    challenge: [
      "Divergent educational aspirations and inconsistent mentoring standards led to fragmented progress tracking and application storytelling.",
      "Parents required evidence-backed guidance on balancing competitive academic demands with wellbeing and leadership development.",
    ],
    solution: [
      "Deployed the Architected Pathways Framework with personalised dashboards mapping skills, achievements, and readiness milestones for each learner.",
      "Launched a mentorship guild pairing students with industry leaders, paired with communication labs that elevated personal narratives and interview confidence.",
      "Designed scholarship bid strategies, including financial documentation sprints and alumni ambassador coaching.",
    ],
    results: [
      { label: "Global Admissions Offers", value: "212" },
      { label: "Scholarships Secured", value: "US$4.6M" },
      { label: "Parent Satisfaction", value: "98%" },
    ],
    testimonial: {
      quote:
        "Evercrest gave our children clarity and confidence. Their advisors choreographed a journey that honoured curiosity and discipline in equal measure.",
      name: "Elaine Tan",
      role: "Founder, Horizon Scholars Collective",
    },
    insights: [
      "Early narrative coaching increases scholarship success by 34% when integrated with community impact projects.",
      "Families who adopted the milestone dashboard saw a 2x improvement in timely submission of portfolio elements.",
    ],
    similar: ["community-ecosystem", "deep-tech-launch"],
  },
  {
    slug: "community-ecosystem",
    title: "SingCham Annual Gala: 800+ Attendees, Unprecedented Engagement",
    sector: "Community Ecosystem",
    heroImage:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    clientBackground: [
      "Singapore Chamber of Commerce in China (SingCham) envisioned a flagship gala that would unify cross-border business leaders, cultural ambassadors, and policy stakeholders.",
      "They required an experience that could celebrate heritage, spotlight emerging partnerships, and catalyse yearlong initiatives.",
    ],
    challenge: [
      "Previous events suffered from transactional networking, limited storytelling cohesion, and declining sponsorship momentum.",
      "The organisation needed a scalable governance model to sustain engagement beyond the gala evening.",
    ],
    solution: [
      "Architected a thematic journey—'Bridges of Ingenuity'—embedding multisensory storytelling, interactive data sculptures, and curated dialogue sessions.",
      "Installed a digital engagement layer featuring invitation microsites, live sentiment polling, and post-event content syndication.",
      "Formed an ambassador council to steward follow-on initiatives, supported by monthly activation playbooks and KPI dashboards.",
    ],
    results: [
      { label: "Attendee Satisfaction", value: "94%" },
      { label: "Strategic Partnerships Formed", value: "12" },
      { label: "Sponsorship Revenue Lift", value: "3.1x" },
    ],
    testimonial: {
      quote:
        "Evercrest transformed our gala into a living ecosystem. The experience still fuels collaborations a year later.",
      name: "David Leong",
      role: "Chairperson, SingCham Annual Gala Committee",
    },
    insights: [
      "Experience continuity councils increase yearlong participation by 52% across community organisations.",
      "Layering digital sentiment tracking enabled real-time adjustments to programming, elevating satisfaction by 18 points.",
    ],
    similar: ["youth-development", "consumer-growth"],
  },
  {
    slug: "deep-tech-launch",
    title: "AI Diagnostics Startup: From Lab to $50M Series A",
    sector: "Deep Tech Launch",
    heroImage:
      "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=1600&q=80",
    clientBackground: [
      "DiagnoSphere, a university spin-out, developed AI models capable of predicting chronic disease onset nine months earlier than incumbent solutions.",
      "They sought market validation across ASEAN, regulatory clearance, and investor alignment ahead of a major fundraising round.",
    ],
    challenge: [
      "Scientific credibility was high, but commercial narratives lagged, making it difficult to secure pilot agreements with health systems.",
      "The founding team needed to harmonise clinical, technical, and commercial voices for investor diligence.",
    ],
    solution: [
      "Conducted multi-market ethnographic research to refine patient and clinician personas, leading to a sharper product positioning strategy.",
      "Orchestrated pilot programs in Singapore, Thailand, and Indonesia, aligning compliance frameworks and outcomes dashboards.",
      "Crafted an investor storytelling suite—data room design, vision film, and leadership coaching sessions—that instilled confidence.",
    ],
    results: [
      { label: "Series A Funding", value: "$50M" },
      { label: "Pilot Conversion Rate", value: "78%" },
      { label: "Market Expansion Time", value: "-40%" },
    ],
    testimonial: {
      quote:
        "Evercrest helped us speak the language of both clinicians and venture partners. Their discipline accelerated every milestone.",
      name: "Dr. Naveen Gupta",
      role: "CEO, DiagnoSphere",
    },
    insights: [
      "Narrative harmonisation workshops reduced investor diligence cycles by 28%.",
      "Early regulatory co-design with partner hospitals minimised rework costs by 41%.",
    ],
    similar: ["consumer-growth", "community-ecosystem"],
  },
  {
    slug: "consumer-growth",
    title: "Sustainable Fashion Brand: 300% Market Expansion in 18 Months",
    sector: "Consumer Growth",
    heroImage:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
    clientBackground: [
      "Velvet Arcadia is an eco-luxury fashion house based in Singapore, seeking to expand its circular commerce model across Asia-Pacific.",
      "The brand needed to elevate digital storytelling, optimise omnichannel operations, and attract mission-aligned investors.",
    ],
    challenge: [
      "Fragmented customer data and supplier networks hindered the brand’s ability to scale without compromising ethical commitments.",
      "Investors required clarity on repeatable growth levers and measurable sustainability outcomes.",
    ],
    solution: [
      "Launched a customer intimacy program incorporating lifecycle analytics, loyalty design, and pop-up sensory experiences in five cities.",
      "Negotiated manufacturing partnerships with regenerative textile pioneers, ensuring traceability and storytelling parity.",
      "Prepared investor diligence materials highlighting margin resilience, ESG reporting, and expansion scenarios.",
    ],
    results: [
      { label: "Revenue Growth", value: "300%" },
      { label: "Repeat Purchase Rate", value: "+42%" },
      { label: "Series B Funding", value: "$32M" },
    ],
    testimonial: {
      quote:
        "Evercrest gave us the confidence to scale without losing soul. They navigated data, supply chain, and investor demands seamlessly.",
      name: "Marianne Koh",
      role: "Founder, Velvet Arcadia",
    },
    insights: [
      "Circular commerce brands with immersive pop-ups achieved 2.5x higher conversion versus traditional retail events.",
      "Transparency dashboards improved supplier accountability scores by 31%.",
    ],
    similar: ["deep-tech-launch", "youth-development"],
  },
];
