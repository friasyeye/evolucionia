import type { ServicePageContent } from "../types";

// Las imágenes (hero, fases y cards) son placeholders reutilizados de automatización;
// pendientes de sustituir por visuales específicos de agentes de IA.
export const AGENTES_IA_CONTENT: ServicePageContent = {
  hero: {
    title: "Desarrollo de agentes de IA",
    subtitle:
      "Antes de montar nada, miramos qué tareas de tu empresa necesitan que alguien decida algo, no solo que se repita un paso, y construimos un agente de IA capaz de evaluar cada caso y actuar por su cuenta — conectado a las herramientas que ya usas, sin que tengas que estar pendiente.",
    image: {
      src: "/images/bio-system-diagram.png",
      alt: "Diagrama del sistema de agente de IA",
    },
  },
  intro: [
    {
      kind: "lead",
      text: "Un agente de IA es un sistema que no solo responde o repite un proceso fijo: analiza una situación, decide qué hacer y lo ejecuta, usando las herramientas de tu empresa como lo haría alguien de tu equipo.",
    },
    {
      kind: "body",
      text: "Revisa un documento y decide si falta algo. Prioriza qué clientes atender primero. Rellena un informe cruzando datos de varias fuentes. Avisa cuando algo necesita que decida una persona.",
    },
    {
      kind: "lead",
      text: "No sigue un guion cerrado paso a paso como una automatización. Analiza cada caso y actúa de forma distinta según lo que encuentra, porque está entrenado con el criterio real de tu negocio.",
    },
    {
      kind: "body",
      text: "Y cuando una decisión es demasiado importante o arriesgada para tomarla solo, no la toma: la deja preparada y espera a que alguien la confirme.",
    },
    { kind: "body", text: "Así lo hacemos, paso a paso:" },
  ],
  phases: [
    {
      n: "01",
      title: "Diagnóstico",
      body: "Antes de diseñar nada, miramos qué decisiones toma tu equipo cada día, cuáles siguen una lógica clara y cuáles necesitan criterio humano que no se puede delegar. Como agencia de agentes de IA, no partimos de un caso de uso genérico — partimos de las decisiones reales que se toman en tu empresa.",
      img: "/images/diagnostico.jpg",
    },
    {
      n: "02",
      title: "Diseño del agente",
      body: "Con esa información diseñamos qué puede decidir el agente, qué información necesita para decidirlo bien y en qué casos debe parar y pedir confirmación. No es un desarrollo de agentes de IA estándar que sirve para cualquiera — está pensado para cómo decide tu equipo hoy.",
      img: "/images/diseño_sistemajpg.jpg",
    },
    {
      n: "03",
      title: "Entrenamiento e integración",
      body: "Entrenamos al agente con el criterio y la información real de tu empresa, y lo conectamos a las herramientas que ya usas para que pueda actuar directamente sobre ellas. Llevamos tiempo montando agentes de IA para empresas de sectores distintos, así que sabemos qué decisiones conviene automatizar primero y cuáles no.",
      img: "/images/implementation.jpg",
    },
    {
      n: "04",
      title: "Seguimiento",
      body: "Una vez en marcha, revisamos qué decisiones está tomando el agente, si acierta y dónde conviene ajustar el margen de autonomía que le dimos. Como empresa de agentes de IA, no desaparecemos después de la entrega — seguimos ahí.",
      img: "/images/servidoresjpg.jpg",
    },
  ],
  postDelivery: {
    title: "Esto no acaba en la entrega",
    subtitle: "Así seguimos después de que el agente esté funcionando.",
    cards: [
      {
        title: "Supervisión y margen de autonomía",
        body: "No le damos autonomía total desde el primer día. Revisamos qué decisiones toma, si acierta, y vamos ampliando su margen de autonomía poco a poco, a medida que demuestra que funciona bien.",
        img: "/images/monitoring.jpg",
      },
      {
        title: "Evoluciona con tu negocio",
        body: "Si más adelante quieres que el agente tome más decisiones o cubra más procesos, se amplía sobre lo que ya existe — no hace falta empezar de cero.",
        img: "/images/mantenimiento.jpg",
      },
      {
        title: "Te vas cuando quieras",
        body: "No hay contratos eternos ni penalizaciones por dejarlo. Si un día decides que ya no lo necesitas, te vas cuando quieras.",
        img: "/images/crecimientojpg.jpg",
      },
    ],
  },
  faqs: [
    {
      q: "¿Qué diferencia hay entre un agente de IA y una automatización de procesos?",
      a: "Una automatización de procesos sigue siempre los mismos pasos predefinidos, sin desviarse. Un agente de IA analiza cada situación y decide qué hacer según el caso, por lo que puede actuar de forma distinta aunque la tarea de partida sea parecida.",
    },
    {
      q: "¿Qué diferencia hay entre un agente de IA y un chatbot?",
      a: "Un chatbot está pensado para conversar con tus clientes y resolver lo que necesiten en esa conversación. Un agente de IA trabaja de forma más amplia dentro de tu negocio, tomando decisiones y ejecutando tareas que no siempre implican hablar con nadie.",
    },
    {
      q: "¿Es seguro dejar que un agente de IA tome decisiones en mi empresa?",
      a: "Sí, porque el agente no tiene autonomía total desde el principio. Empieza con un margen de decisión limitado y revisado por vosotros, y solo se amplía cuando demuestra que acierta de forma consistente.",
    },
    {
      q: "¿Qué pasa si el agente toma una decisión equivocada?",
      a: "Si el error está dentro del margen de autonomía que le dimos, lo detectamos en el seguimiento y ajustamos el agente para que no se repita. Para las decisiones de mayor riesgo, el agente no decide solo: las deja preparadas para que las confirme una persona.",
    },
    {
      q: "¿Necesito tener ya procesos automatizados antes de montar un agente de IA?",
      a: "No es un requisito. Podemos montar un agente de IA aunque no tengas ningún proceso automatizado todavía — de hecho, muchas veces el diagnóstico del agente acaba identificando tareas que también merece la pena automatizar por separado.",
    },
    {
      q: "¿Con qué herramientas se puede conectar un agente de IA?",
      a: "Se conecta a las herramientas que ya usa tu empresa: correo, CRM, documentos, hojas de cálculo, y cualquier sistema con el que trabaje tu equipo habitualmente. No hace falta cambiar de herramientas para montar un agente de IA.",
    },
    {
      q: "¿Cuánto tiempo tarda en implementarse un agente de IA?",
      a: "Depende de cuántas decisiones tenga que tomar el agente y de cuántas herramientas se conecten, pero el proceso suele tardar desde unas semanas: diagnóstico, diseño, entrenamiento con el criterio real de tu empresa y conexión a tus herramientas.",
    },
  ],
  cta: {
    ctaTitle: "Cuéntanos qué te gustaría que hiciera tu agente de IA",
    contextFieldLabel: "¿Qué te gustaría que hiciera tu agente de IA?",
  },
};
