export type ServiceDetail = {
  slug: string;
  name: string;
  tagline: string;
  heroImages: string[];
  overview: string[];
  methodology: {
    title: string;
    description: string;
    pillars: { title: string; description: string }[];
  };
  sidebarCases: { title: string; result: string; link: string }[];
  stats?: { label: string; value: string }[];
  timeline?: { stage: string; description: string }[];
  academicHighlights?: { label: string; value: string }[];
  partnerSpotlight?: { name: string; description: string }[];
  engagementMetrics?: { label: string; value: string }[];
  industryTags?: string[];
  growthMetrics?: { label: string; value: string }[];
  cta: {
    scheduleHref: string;
    secondary?: { label: string; href: string; variant?: "navy" | "ghost" };
  };
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "education-and-career",
    name: "Education & Career Consultancy",
    tagline: "Designing generational trajectories with precision and empathy.",
    heroImages: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1559060019-4f7d6b57b158?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80",
    ],
    overview: [
      "Families and ambitious young professionals come to Evercrest Global when the stakes are high and the possibilities limitless. We map learning journeys as carefully as an architect drafts a skyline—anchoring foundational discovery, ensuring academic excellence, and threading in the soft skills that unlock leadership. Our consultants collaborate with psychologists, admissions officers, and industry mentors to illuminate every inflection point from middle school curiosity to postgraduate ambition.",
      "Each engagement begins with a diagnostic across aptitude, motivation, and context. We design bespoke curricula, supervise portfolio development, and script communications that resonate with global admissions committees. Beyond placements, we cultivate resilience and relevance—coaching clients to articulate purpose, demonstrate impact, and secure scholarships that honour both talent and need.",
      "Our service model blends immersion workshops, one-on-one coaching, and milestone dashboards for every family stakeholder. The result: a compass that remains reliable through international relocations, academic shifts, and evolving career aspirations. We stay alongside clients through matriculation, internships, and early professional decisions, ensuring transitions feel intentional rather than reactive.",
      "The programme culminates in a leadership legacy blueprint that documents the learner’s intellectual edge, community contribution, and professional momentum. Families receive quarterly intelligence briefings and access to our global mentor guild, ensuring continuity even as students move overseas. With proprietary analytics tracking wellbeing, academic rigour, and opportunity pipelines, we surface insights that inform future decisions and keep each journey purposeful.",
    ],
    methodology: {
      title: "Our Architected Pathways Framework",
      description:
        "Combining data-informed foresight with human insight, we orchestrate long-term plans that stay adaptive without losing direction.",
      pillars: [
        {
          title: "Discovery Diagnostics",
          description:
            "360º profiling of academic drivers, cognitive preferences, and extracurricular passions to reveal each learner’s true north.",
        },
        {
          title: "Opportunity Engineering",
          description:
            "Curated programs, internships, and research immersions that demonstrate intellectual depth and community contribution.",
        },
        {
          title: "Narrative Stewardship",
          description:
            "Story coaching, interview simulations, and scholarship strategy that communicate clarity, courage, and cultural fluency.",
        },
      ],
    },
    sidebarCases: [
      {
        title: "Singapore • 18-Month Acceleration",
        result: "Secured 12 Russell Group offers and $1.2M in scholarships for siblings pivoting into STEM.",
        link: "/cases/youth-development",
      },
      {
        title: "UAE • Global Citizens Program",
        result: "90% admit rate to U.S. liberal arts colleges with bespoke social impact portfolios.",
        link: "/cases/community-ecosystem",
      },
    ],
    timeline: [
      {
        stage: "Ages 10-13 · Curiosity Lab",
        description:
          "Exploratory diagnostics, interdisciplinary enrichment, and parental coaching centred on growth mindsets.",
      },
      {
        stage: "Ages 14-18 · Global Admissions Studio",
        description:
          "Capstone project design, rigorous subject tutoring, testing strategy, and admissions narrative orchestration.",
      },
      {
        stage: "Ages 19-24 · Early Career Launchpad",
        description:
          "Internship brokerage, mentorship matching, and professional branding for first-role success.",
      },
    ],
    academicHighlights: [
      { label: "Top-Tier Acceptance Rate", value: "92%" },
      { label: "Scholarship Dollars Secured", value: "US$18.4M" },
      { label: "Countries Placed", value: "17" },
    ],
    cta: {
      scheduleHref: "/consultation?service=education",
      secondary: {
        label: "Download Education Planning Guide",
        href: "/resources/education-planning-guide.pdf",
        variant: "navy",
      },
    },
  },
  {
    slug: "community-building",
    name: "Community Building & Events",
    tagline: "Staging encounters that evolve into enduring ecosystems.",
    heroImages: [
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1520962918287-7448c2878f65?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522071901873-411886a10004?auto=format&fit=crop&w=1600&q=80",
    ],
    overview: [
      "Communities thrive when every interaction feels purposeful. Evercrest Global choreographs flagship events, micro-gatherings, and digital touchpoints that sustain engagement long after the lights dim. From diaspora chambers to alumni coalitions, we align experience design with strategic outcomes—membership growth, investor confidence, policy influence, or cultural renaissance.",
      "Our strategists embed with your core team to articulate audience personas, craft editorial calendars, and define a signature narrative arc. We then partner with creative technologists to deliver immersive environments: sensory storytelling, data-rich installations, and hospitality rituals that honour heritage while signalling forward momentum.",
      "Measurement is integral. We install listening loops—surveys, sentiment analysis, and community councils—that track the health of relationships over time. Each engagement culminates in a governance blueprint with playbooks for seasonality, sponsorship, and ambassador empowerment, enabling your team to steward growth sustainably.",
      "Evercrest’s community lab continues beyond launch, conducting quarterly retrospectives and talent accelerators for volunteer leaders. We convene regional exchange residencies, publish insights on emerging engagement patterns, and co-create funding strategies that compound impact. The result is a living ecosystem where members feel seen, partners stay invested, and new ideas find a fertile home.",
    ],
    methodology: {
      title: "Experience-to-Ecosystem Blueprint",
      description:
        "Our holistic model ensures every event activates belonging, shared purpose, and measurable impact.",
      pillars: [
        {
          title: "Immersion Strategy",
          description:
            "Contextual research, persona mapping, and storytelling architecture that anchors programming decisions.",
        },
        {
          title: "Multisensory Production",
          description:
            "Designing visual, culinary, and digital moments that reinforce your brand’s promise and invite participation.",
        },
        {
          title: "Continuity Engineering",
          description:
            "Post-event rituals, content syndication, and leadership councils that keep conversations alive all year.",
        },
      ],
    },
    sidebarCases: [
      {
        title: "SingCham Annual Gala",
        result: "800+ leaders, 94% satisfaction, six new strategic partners onboarded within 60 days.",
        link: "/cases/community-ecosystem",
      },
      {
        title: "NUIH Impact Residency",
        result: "Scaled volunteer corps 3x and launched a digital storytelling hub with 50K monthly visits.",
        link: "/cases/deep-tech-launch",
      },
    ],
    partnerSpotlight: [
      {
        name: "SingCham",
        description: "Crafted a transnational celebration uniting policymakers, founders, and artists from 12 countries.",
      },
      {
        name: "NUIH",
        description: "Developed thematic residencies elevating indigenous innovation stories across APAC.",
      },
      {
        name: "Guild of Pioneer Youth",
        description: "Built mentoring architecture linking diaspora leaders with first-generation scholars.",
      },
    ],
    engagementMetrics: [
      { label: "Average NPS Lift", value: "+36" },
      { label: "Membership Growth YoY", value: "64%" },
      { label: "Experience ROI", value: "5.2x" },
    ],
    cta: {
      scheduleHref: "/consultation?service=community",
      secondary: {
        label: "View Event Gallery",
        href: "/resources/event-gallery.pdf",
        variant: "navy",
      },
    },
  },
  {
    slug: "consumer-technology",
    name: "Consumer & Technology Business Development",
    tagline: "Accelerating pioneers from lab breakthroughs to market domination.",
    heroImages: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1521790361543-f645cf042ec4?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&w=1600&q=80",
    ],
    overview: [
      "Innovation needs disciplined storytelling to earn adoption. Evercrest Global bridges technical excellence with market demand, guiding founders and corporate intrapreneurs through product-market validation, channel strategy, and capital readiness. We lean into ethnographic research, pricing experimentation, and strategic partnerships to ensure each launch is both ambitious and grounded.",
      "Our consultants align cross-functional squads—product, marketing, sales, and investor relations—around a shared growth thesis. From Asia-Pacific consumer pilots to deep tech regulatory navigation, we orchestrate the choreography required to unlock new revenue streams while preserving ethical guardrails.",
      "We champion a build-measure-accelerate cadence, integrating real-time dashboards with boardroom storytelling. Clients gain clarity on acquisition economics, stakeholder sentiment, and expansion priorities, enabling decisions that compound rather than cannibalise momentum.",
      "Beyond launch, we embed venture sherpas who co-pilot hiring, executive communication, and investor governance. Our capital intelligence team maps strategic money, while our brand studio ensures every milestone lands with emotional and analytical precision. Whether preparing for a cross-border JV or an IPO roadshow, Evercrest equips leaders with a narrative, network, and numerical logic that resonate worldwide.",
    ],
    methodology: {
      title: "Market Momentum Engine",
      description:
        "A repeatable operating system for scaling innovations with speed, veracity, and cultural intelligence.",
      pillars: [
        {
          title: "Insight Mining",
          description:
            "Customer co-creation labs, competitor forensics, and regulatory scans feeding a differentiated positioning thesis.",
        },
        {
          title: "Growth Architecture",
          description:
            "Revenue scenario modelling, channel orchestration, and partnership roadmaps tuned to your ambition.",
        },
        {
          title: "Capital & Credibility",
          description:
            "Investor storytelling, diligence readiness, and leadership coaching to inspire confidence from Seed to Series C.",
        },
      ],
    },
    sidebarCases: [
      {
        title: "AI Diagnostics Scale-Up",
        result: "Closed $50M Series A and expanded into three ASEAN health systems in under 14 months.",
        link: "/cases/deep-tech-launch",
      },
      {
        title: "Sustainable Fashion Collective",
        result: "Achieved 300% revenue growth with a circular commerce marketplace spanning 7 cities.",
        link: "/cases/consumer-growth",
      },
    ],
    industryTags: ["Artificial Intelligence", "Biotechnology", "Climate Tech", "Consumer Electronics", "Fintech"],
    growthMetrics: [
      { label: "Capital Raised by Clients", value: "$420M" },
      { label: "Average Revenue Lift", value: "3.4x" },
      { label: "New Market Entries", value: "22" },
    ],
    cta: {
      scheduleHref: "/consultation?service=innovation",
      secondary: {
        label: "Submit Your Innovation Brief",
        href: "mailto:hello@evercrestglobal.com?subject=Innovation%20Brief%20Submission",
        variant: "navy",
      },
    },
  },
];
