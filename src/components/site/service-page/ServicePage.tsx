import { SiteHeader } from "../layout/SiteHeader";
import { SiteFooter } from "../layout/SiteFooter";
import { ContactoSection } from "../contacto/ContactoSection";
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
        <ContactoSection {...content.cta} />
      </main>
      <SiteFooter />
    </>
  );
}
