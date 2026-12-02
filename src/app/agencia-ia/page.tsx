import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/layout/SiteHeader";
import { HeroSection } from "@/components/site/home/HeroSection";
import { WorkTransformSection } from "@/components/site/home/WorkTransformSection";
import { WorkTransformImagesSection } from "@/components/site/home/WorkTransformImagesSection";
import { DeCeroAFuncionandoSection } from "@/components/site/home/DeCeroAFuncionandoSection";
import { BioSection } from "@/components/site/home/BioSection";
import { MetodoSection } from "@/components/site/home/MetodoSection";
import { ResultadosSection } from "@/components/site/home/ResultadosSection";
import { IntegracionesSection } from "@/components/site/home/IntegracionesSection";
// LeadMagnetSection: retirada de la home a propósito (pedir
// contexto antes de reactivar). El componente se queda en el repo sin usar.
import { FaqSection } from "@/components/site/home/FaqSection";
import { ClosingCtaSection } from "@/components/site/home/ClosingCtaSection";
import { SiteFooter } from "@/components/site/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Agencia de Inteligencia Artificial para empresas | Evolución IA",
  description:
    "Desarrollamos automatizaciones de procesos, chatbots y agentes de IA a medida para que tu negocio escale y se posicione por delante de su competencia. ¡Pide tu Auditoría!",
};

export default function AgenciaIaPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection
          h1="Agencia de IA"
          headline="Automatización e IA diseñada a medida para empresas"
          body="¿Tareas repetitivas que le quitan tiempo a tu equipo? ¿Información repartida entre WhatsApp, email y carpetas sueltas? En Evolución IA desarrollamos automatizaciones, chatbots y agentes de IA a medida que se adaptan a cómo ya trabaja tu equipo, y te devuelven tiempo para lo que de verdad importa"
        />
        <WorkTransformSection />
        <WorkTransformImagesSection />
        <ResultadosSection />
        <DeCeroAFuncionandoSection />
        <BioSection />
        <IntegracionesSection />
        <MetodoSection />
        <FaqSection />
        <ClosingCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
