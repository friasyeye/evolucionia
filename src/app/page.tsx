import { SiteHeader } from "@/components/site/layout/SiteHeader";
import { HeroSection } from "@/components/site/home/HeroSection";
import { WorkTransformSection } from "@/components/site/home/WorkTransformSection";
import { WorkTransformImagesSection } from "@/components/site/home/WorkTransformImagesSection";
import { DeCeroAFuncionandoSection } from "@/components/site/home/DeCeroAFuncionandoSection";
import { BioSection } from "@/components/site/home/BioSection";
import { MetodoSection } from "@/components/site/home/MetodoSection";
import { ResultadosSection } from "@/components/site/home/ResultadosSection";
import { IntegracionesSection } from "@/components/site/home/IntegracionesSection";
// LeadMagnetSection: retirada de la home a propósito (ver AGENTS.md / pedir
// contexto antes de reactivar). El componente se queda en el repo sin usar.
import { FaqSection } from "@/components/site/home/FaqSection";
import { ClosingCtaSection } from "@/components/site/home/ClosingCtaSection";
import { SiteFooter } from "@/components/site/layout/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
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
