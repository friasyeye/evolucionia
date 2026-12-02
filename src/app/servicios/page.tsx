import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/layout/SiteHeader";
import { SiteFooter } from "@/components/site/layout/SiteFooter";
import { ServiciosHero } from "@/components/site/servicios/ServiciosHero";
import { ServiciosFaqSection } from "@/components/site/servicios/ServiciosFaqSection";
import { ContactoSection } from "@/components/site/contacto/ContactoSection";

export const metadata: Metadata = {
  title: "Servicios de IA para empresas",
  description:
    "Automatización de procesos, chatbots y agentes de IA a medida. Miramos cómo funciona tu negocio antes de montar nada. ¿Hablamos?",
};

export default function ServiciosPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <ServiciosHero />
        <ServiciosFaqSection />
        <ContactoSection
          ctaTitle="Cuéntanos qué te gustaría automatizar o mejorar con IA"
          contextFieldLabel="¿Qué te gustaría automatizar o mejorar con IA?"
        />
      </main>
      <SiteFooter />
    </>
  );
}
