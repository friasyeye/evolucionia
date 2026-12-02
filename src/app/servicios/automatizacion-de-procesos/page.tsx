import type { Metadata } from "next";
import { ServicePage } from "@/components/site/service-page/ServicePage";
import { AUTOMATIZACION_CONTENT } from "@/components/site/service-page/content/automatizacion";

export const metadata: Metadata = {
  title: "Automatización de procesos | Agencia de automatización con IA",
  description:
    "Automatizamos las tareas que se repiten siempre igual en tu negocio, con un sistema a medida y sin tocar lo que ya funciona. ¿Hablamos?",
};

export default function AutomatizacionDeProcesosPage() {
  return <ServicePage content={AUTOMATIZACION_CONTENT} />;
}
