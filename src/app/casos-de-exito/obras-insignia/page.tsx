import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/layout/SiteHeader";
import { SiteFooter } from "@/components/site/layout/SiteFooter";
import { CaseStudyLayout } from "@/components/site/casos-de-exito/CaseStudyLayout";
import { obrasInsigniaCase } from "@/components/site/casos-de-exito/obras-insignia";

export const metadata: Metadata = {
  title: "Obras Insignia | Casos de éxito | Evolución IA",
  description:
    "Cómo Obras Insignia dejó de perder tiempo bajando y subiendo fotos de sus obras a mano, automatizando la gestión de fotos de obra desde WhatsApp.",
};

export default function ObrasInsigniaPage() {
  return (
    <>
      <SiteHeader />
      <CaseStudyLayout data={obrasInsigniaCase} />
      <SiteFooter />
    </>
  );
}
