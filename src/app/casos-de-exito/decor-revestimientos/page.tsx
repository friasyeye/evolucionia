import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/layout/SiteHeader";
import { SiteFooter } from "@/components/site/layout/SiteFooter";
import { CaseStudyLayout } from "@/components/site/casos-de-exito/CaseStudyLayout";
import { decorRevestimientosCase } from "@/components/site/casos-de-exito/decor-revestimientos";

export const metadata: Metadata = {
  title: "Decor Revestimientos | Casos de éxito | Evolución IA",
  description:
    "Cómo Decor Revestimientos dejó de rehacer presupuestos desde cero cada vez con una herramienta a medida.",
};

export default function DecorRevestimientosPage() {
  return (
    <>
      <SiteHeader />
      <CaseStudyLayout data={decorRevestimientosCase} />
      <SiteFooter />
    </>
  );
}
