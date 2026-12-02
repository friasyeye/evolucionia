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

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection
          h1="Partner tecnológico – Estudios de arquitectura y construcción"
          headline="Automatización y tecnología a&nbsp;medida para estudios de arquitectura"
          body="Recupera horas cada semana sin cambiar tu forma de trabajar ni aprender programas complicados, para que tu equipo dedique más tiempo a diseñar, a los proyectos y a lo que de verdad importa."
        />
        <WorkTransformSection
          heading="Tu criterio es lo que distingue a tu estudio. No la gestión que lo rodea."
          body="Es una parte necesaria de cada proyecto y alguien tiene que sacarla adelante. Pero cada hora que se lleva es una hora que no va a la arquitectura."
          panelTitle="Tu estudio sigue siendo tu estudio"
          steps={[
            { n: "1", title: "Cambiamos lo necesario", body: "Lo que ya funciona se queda. Partimos de cómo trabaja hoy tu estudio y solo tocamos lo que te está quitando tiempo." },
            { n: "2", title: "Tú marcas los límites", body: "Decides qué se automatiza y qué no. El criterio, el diseño y las decisiones importantes siguen en manos de tu equipo." },
            { n: "3", title: "Seguimos a tu lado", body: "No desaparecemos tras la entrega. Revisamos que todo siga funcionando y lo ajustamos cuando algo cambie en tu estudio." },
          ]}
          showCta={false}
          largeSteps
        />
        <WorkTransformImagesSection
          heading="Montamos sistemas simples de usar y fiables, que trabajan por detrás mientras tu equipo decide."
          cards={[
            {
              img: "/images/logos/card-automatizacion-procesos.jfif",
              title: "Automatización de procesos",
              body: "El trabajo que siempre se hace igual, hecho sin que nadie lo haga.",
            },
            {
              img: "/images/logos/card-agentes-ia.jpg",
              title: "Agentes de IA",
              body: "Las decisiones de siempre, tomadas sin que nadie pare a tomarlas.",
            },
            {
              img: "/images/crecimientojpg.jpg",
              title: "Consultoría y diagnóstico",
              body: "El primer paso, claro antes de que cambies nada.",
              href: "/servicios/consultoria-de-ia",
            },
          ]}
        />
        <ResultadosSection />
        <DeCeroAFuncionandoSection />
        <BioSection />
        <IntegracionesSection />
        <MetodoSection />
        <FaqSection />
        <ClosingCtaSection />
      </main>
      <SiteFooter
        tagline="Montamos sistemas simples de usar y fiables, que trabajan por detrás mientras tu equipo decide."
        hideChatbots
      />
    </>
  );
}
