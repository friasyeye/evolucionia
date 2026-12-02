import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/layout/SiteHeader";
import { HeroSection } from "@/components/site/home/HeroSection";
import { WorkTransformSection } from "@/components/site/home/WorkTransformSection";
import { WorkTransformImagesSection } from "@/components/site/home/WorkTransformImagesSection";
import { ResultadosSection } from "@/components/site/home/ResultadosSection";
// LeadMagnetSection: retirada de la home a propósito (pedir
// contexto antes de reactivar). El componente se queda en el repo sin usar.
import { FaqSection } from "@/components/site/home/FaqSection";
import { ClosingCtaSection } from "@/components/site/home/ClosingCtaSection";
import { SiteFooter } from "@/components/site/layout/SiteFooter";

const FAQ_AGENCIA_IA = [
  {
    q: "¿Qué hace una agencia de IA?",
    a: "Estudia cómo trabaja tu empresa, detecta las tareas que se repiten y monta sistemas con inteligencia artificial que las hacen por ti: automatizaciones de procesos, chatbots y agentes de IA conectados a las herramientas que ya usas.",
  },
  {
    q: "¿En qué se diferencia una agencia de IA de usar ChatGPT?",
    a: "ChatGPT es una herramienta que alguien tiene que abrir, usar y revisar cada vez. Una agencia de IA monta un sistema integrado en tus procesos, que actúa sin que nadie tenga que operarlo.",
  },
  {
    q: "¿Qué puede automatizar la inteligencia artificial en mi empresa?",
    a: "Tareas con un patrón claro: clasificar correos, extraer datos de documentos, redactar respuestas, actualizar el CRM o atender preguntas frecuentes. En el diagnóstico vemos cuáles merece la pena abordar primero.",
  },
  {
    q: "¿Cuánto cuesta contratar una agencia de inteligencia artificial?",
    a: "Depende del proceso y de las herramientas que haya que conectar. Tras el diagnóstico gratuito te damos el precio exacto antes de que decidas nada.",
  },
  {
    q: "¿Cuánto se tarda en ver resultados?",
    a: "En menos de 45 días ya hay trabajo que tu equipo deja de hacer a mano. El plazo exacto depende de la complejidad del proceso.",
  },
];

export const metadata: Metadata = {
  alternates: { canonical: "https://evolucionia.com/agencia-ia" },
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
        <FaqSection items={FAQ_AGENCIA_IA} />
        <ClosingCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
