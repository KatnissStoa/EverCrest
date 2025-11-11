import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.evercrestglobal.com"),
  title: {
    default: "Evercrest Global | Transformative Consultancy for Education, Community & Innovation",
    template: "%s | Evercrest Global Consultancy",
  },
  description:
    "Evercrest Global partners with families, communities, and innovators to architect education journeys, orchestrate community ecosystems, and accelerate consumer & technology ventures with global impact.",
  keywords: [
    "Evercrest Global",
    "education consultancy",
    "community building",
    "technology business development",
    "Singapore consultancy",
    "global strategic advisory",
  ],
  openGraph: {
    title: "Evercrest Global | Transformative Consultancy",
    description:
      "Trusted advisors crafting pathways from potential to prominence. Explore our pillars spanning education, community ecosystems, and consumer-tech growth.",
    url: "https://www.evercrestglobal.com",
    siteName: "Evercrest Global",
    images: [
      {
        url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Evercrest Global consultancy brand imagery",
      },
    ],
    type: "website",
    locale: "en_SG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Evercrest Global | Transformative Consultancy",
    description:
      "Discover how Evercrest Global guides education futures, community ecosystems, and innovation breakthroughs with precision and empathy.",
    images: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-cream text-charcoal">
        <Providers>
          <Header />
          <main className="pt-28">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
