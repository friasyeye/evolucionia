import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/layout/SiteHeader";
import { SiteFooter } from "@/components/site/layout/SiteFooter";
import { CaseStudyLayout } from "@/components/site/casos-de-exito/CaseStudyLayout";
import { ekoTourCase } from "@/components/site/casos-de-exito/eko-tour";

export const metadata: Metadata = {
  title: "Eko Tour Tennis Academy | Casos de éxito | Evolución IA",
  description:
    "Cómo Eko Tour Tennis Academy dejó de perseguir firmas y papeleo cada temporada automatizando la documentación de inscripciones.",
};

export default function EkoTourPage() {
  return (
    <>
      <SiteHeader />
      <CaseStudyLayout data={ekoTourCase} />
      <SiteFooter />
    </>
  );
}
