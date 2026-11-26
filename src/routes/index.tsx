import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { FloatingContactBar } from "@/components/FloatingContactBar";
import { COMPANY } from "@/data/guincho-tuca";

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: COMPANY.name,
  description:
    "Guincho e reboque de carros em Itajaí, com atendimento 24 horas todos os dias.",
  telephone: "+55-47-98473-4267",
  areaServed: COMPANY.region,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Victor Zaguini, 453 - Dom Bosco",
    addressLocality: "Itajaí",
    addressRegion: "SC",
    postalCode: "88307-080",
    addressCountry: "BR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "5",
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guincho Tuca | Reboque 24 Horas em Itajaí SC" },
      {
        name: "description",
        content:
          "Precisa de reboque em Itajaí? O Guincho Tuca atende 24 horas. Ligue ou chame no WhatsApp (47) 98473-4267.",
      },
      {
        property: "og:title",
        content: "Guincho Tuca | Reboque 24 Horas em Itajaí SC",
      },
      {
        property: "og:description",
        content:
          "Reboque de carros em Itajaí, com atendimento 24 horas todos os dias.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA) }}
      />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CtaBannerSection />
        <ReviewsSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingContactBar />
    </div>
  );
}
