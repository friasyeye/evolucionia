import type { ServicePageContent } from "../types";

// Las imágenes (hero, fases y cards) son placeholders reutilizados de automatización;
// pendientes de sustituir por visuales específicos de consultoría.
export const CONSULTORIA_IA_CONTENT: ServicePageContent = {
  hero: {
    title: "Consultoría de IA",
    subtitle:
      "Antes de recomendarte nada, miramos cómo funciona tu negocio de verdad — no estimamos lo que necesitas, lo medimos — y te decimos con criterio qué soluciones de IA tienen sentido para ti y cuáles no.",
    image: {
      src: "/images/bio-system-diagram.png",
      alt: "Diagrama del sistema de consultoría de IA",
    },
  },
  intro: [
    {
      kind: "lead",
      text: "Consultoría de IA es sentarnos contigo antes de proponerte nada y entender qué parte de tu negocio se beneficiaría de verdad de una automatización, un chatbot o un agente de IA — y qué parte no lo necesita.",
    },
    {
      kind: "body",
      text: "Miramos qué tareas se repiten, dónde se pierde tiempo, qué decisiones podrían delegarse y dónde no tiene sentido meter IA todavía. Te lo explicamos en términos claros, sin tecnicismos, y con ejemplos de tu propio negocio.",
    },
    {
      kind: "lead",
      text: "No partimos de una solución ya decidida de antemano. Primero medimos qué está pasando realmente, y a partir de ahí recomendamos — aunque la recomendación sea no automatizar nada por ahora.",
    },
    {
      kind: "body",
      text: "Y si decides seguir adelante, esa consultoría se convierte en la base del proyecto: ya sabemos por dónde empezar.",
    },
    { kind: "body", text: "Así lo hacemos, paso a paso:" },
  ],
  phases: [
    {
      n: "01",
      title: "Diagnóstico",
      body: "Empezamos por entender tu negocio desde cero: qué procesos tienes, qué herramientas usas, dónde se pierde tiempo y qué ya habéis intentado automatizar antes. Como consultora de IA, no llegamos con una solución prediseñada — llegamos a escuchar primero.",
      img: "/images/diagnostico.jpg",
    },
    {
      n: "02",
      title: "Análisis",
      body: "Con esa información analizamos qué tiene sentido para tu caso: automatizar un proceso, montar un chatbot, un agente de IA, o nada de lo anterior. No es una consultoría de IA genérica que recomienda lo mismo a todo el mundo — el análisis parte de tu situación concreta.",
      img: "/images/diseño_sistemajpg.jpg",
    },
    {
      n: "03",
      title: "Recomendación",
      body: "Te entregamos un plan claro: qué conviene hacer primero, qué impacto tendría y qué inversión requiere, sin tecnicismos. Como consultor de IA, nuestro trabajo aquí es que tomes la decisión con información real, no con suposiciones.",
      img: "/images/implementation.jpg",
    },
    {
      n: "04",
      title: "Seguimiento",
      body: "Si decides seguir adelante, ese plan se convierte en el punto de partida del proyecto, y seguimos acompañándote durante la implementación. Llevamos tiempo ofreciendo consultoría de IA para empresas de sectores distintos, así que sabemos qué preguntas hacer para no perder tiempo en el camino.",
      img: "/images/servidoresjpg.jpg",
    },
  ],
  postDelivery: {
    title: "Esto no acaba en el diagnóstico",
    subtitle: "Así seguimos después de entregarte el plan.",
    cards: [
      {
        title: "No te dejamos solo con el informe",
        body: "El plan viene explicado, no solo entregado. Resolvemos tus dudas sobre cada recomendación hasta que tengas claro qué significa para tu negocio.",
        img: "/images/monitoring.jpg",
      },
      {
        title: "Sin compromiso de continuar",
        body: "La consultoría no obliga a contratar nada después. Si decides no seguir adelante con ninguna recomendación, el diagnóstico es tuyo igualmente.",
        img: "/images/mantenimiento.jpg",
      },
      {
        title: "Seguimos si decides avanzar",
        body: "Si eliges automatizar, montar un chatbot o un agente de IA, pasamos directamente a ese proyecto con todo lo que ya sabemos de tu negocio — no empezamos de cero.",
        img: "/images/crecimientojpg.jpg",
      },
    ],
  },
  faqs: [
    {
      q: "¿La consultoría de IA tiene coste?",
      a: "El primer diagnóstico es gratuito. Si después quieres seguir adelante con un proyecto de automatización, chatbot o agente de IA, eso ya tiene un coste asociado, pero la consultoría inicial no.",
    },
    {
      q: "¿Cuánto dura una consultoría de IA?",
      a: "Normalmente se resuelve en una o dos reuniones cortas, dependiendo de la complejidad de tu negocio.",
    },
    {
      q: "¿Qué recibo al final de la consultoría?",
      a: "Un plan claro con las recomendaciones priorizadas: qué automatizar, qué chatbot o agente de IA tendría sentido (si lo tiene), y en qué orden abordarlo.",
    },
    {
      q: "¿Necesito tener conocimientos de tecnología o IA para pedir una consultoría?",
      a: "No. La consultoría está pensada justamente para quien no sabe qué opciones tiene ni cómo evaluarlas — te lo explicamos sin tecnicismos.",
    },
    {
      q: "¿Estoy obligado a contratar un proyecto después de la consultoría?",
      a: "No. El diagnóstico y la recomendación son tuyos los uses o no, no hay ningún compromiso de contratación posterior.",
    },
    {
      q: "¿Qué diferencia hay entre pedir una consultoría y contactar directamente para un servicio concreto como automatización o chatbots?",
      a: "Si ya sabes qué necesitas, puedes ir directo al servicio. La consultoría tiene sentido cuando no estás seguro de qué conviene más a tu negocio, o quieres una visión completa antes de decidir.",
    },
    {
      q: "¿La consultoría de IA sirve para cualquier tipo de negocio?",
      a: "Sirve para cualquier negocio con procesos o atención al cliente que se repitan, independientemente del sector. Lo que cambia es la recomendación final, no si tiene sentido pedirla.",
    },
  ],
  cta: {
    ctaTitle: "Pide tu diagnóstico gratuito",
    contextFieldLabel: "Cuéntanos brevemente qué te gustaría mejorar en tu negocio",
  },
};
