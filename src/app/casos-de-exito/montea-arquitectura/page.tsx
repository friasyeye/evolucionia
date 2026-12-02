import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/layout/SiteHeader";
import { SiteFooter } from "@/components/site/layout/SiteFooter";
import { CaseStudyLayout } from "@/components/site/casos-de-exito/CaseStudyLayout";
import { monteaArquitecturaCase } from "@/components/site/casos-de-exito/montea-arquitectura";

export const metadata: Metadata = {
  title: "Renovamarin | Casos de éxito | Evolución IA",
  description:
    "Cómo Renovamarin tiene todo su histórico de proyectos accesible en un solo asistente interno, reduciendo un 70% el tiempo dedicado a buscar precedentes.",
};

export default function MonteaArquitecturaPage() {
  return (
    <>
      <SiteHeader />
      <CaseStudyLayout data={monteaArquitecturaCase} />
      <SiteFooter />
    </>
  );
}
