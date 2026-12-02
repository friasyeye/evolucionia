import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/layout/SiteHeader";
import { SiteFooter } from "@/components/site/layout/SiteFooter";
import { ContactoSection } from "@/components/site/contacto/ContactoSection";

export const metadata: Metadata = {
  title: "Contacto | Evolución IA",
  description: "Cuéntanos tu caso. Te respondemos en menos de 24 horas.",
};

export default function ContactoPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <ContactoSection />
      </main>
      <SiteFooter />
    </>
  );
}
