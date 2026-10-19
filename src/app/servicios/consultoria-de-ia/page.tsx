import type { Metadata } from "next";
import { ServicePage } from "@/components/sites/drivanibanez-com-46c7d469/service-page/ServicePage";
import { CONSULTORIA_IA_CONTENT } from "@/components/sites/drivanibanez-com-46c7d469/service-page/content/consultoria-ia";

export const metadata: Metadata = {
  title: "Consultoría de IA | Diagnóstico gratuito",
  description:
    "Te decimos con criterio qué soluciones de IA tienen sentido para tu negocio y cuáles no. Primer diagnóstico gratuito y sin compromiso. Pídelo.",
};

export default function ConsultoriaDeIaPage() {
  return <ServicePage content={CONSULTORIA_IA_CONTENT} />;
}
