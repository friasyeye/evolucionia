import { SiteHeader } from "../root-8a5edab2/SiteHeader";
import { SiteFooter } from "../root-8a5edab2/SiteFooter";
import { CitaSection } from "../cita-69e26383/CitaSection";
import { ServiceHero } from "./ServiceHero";
import { ServiceProcessSection } from "./ServiceProcessSection";
import { ServicePostDeliverySection } from "./ServicePostDeliverySection";
import { ServiceFaqSection } from "./ServiceFaqSection";
import type { ServicePageContent } from "./types";

export function ServicePage({ content }: { content: ServicePageContent }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <ServiceHero {...content.hero} />
        <ServiceProcessSection intro={content.intro} phases={content.phases} />
        <ServicePostDeliverySection {...content.postDelivery} />
        <ServiceFaqSection faqs={content.faqs} />
        <CitaSection {...content.cta} />
      </main>
      <SiteFooter />
    </>
  );
}
