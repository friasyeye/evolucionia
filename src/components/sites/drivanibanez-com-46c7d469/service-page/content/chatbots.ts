import type { ServicePageContent } from "../types";

// Las imágenes (hero, fases y cards) son placeholders reutilizados de automatización;
// pendientes de sustituir por visuales específicos de chatbots.
export const CHATBOTS_CONTENT: ServicePageContent = {
  hero: {
    title: "Desarrollo de chatbots con IA",
    subtitle:
      "Antes de montar nada, miramos cómo hablan tus clientes con tu negocio y construimos un chatbot con IA entrenado al 100% con tu información — no un ChatGPT genérico pegado a tu WhatsApp — capaz de tomar acciones como reservar en tu calendario o actualizar tu CRM.",
    image: {
      src: "/images/bio-system-diagram.png",
      alt: "Diagrama del sistema de chatbot con IA",
    },
  },
  intro: [
    {
      kind: "lead",
      text: "Un chatbot con IA es un sistema que habla con tus clientes como lo haría alguien de tu equipo, pero no se cansa, no se va de vacaciones y responde al segundo.",
    },
    {
      kind: "body",
      text: "Responde preguntas sobre precios, horarios o disponibilidad. Reserva una cita en tu calendario. Actualiza un dato en tu CRM. Deriva a una persona real cuando hace falta.",
    },
    {
      kind: "lead",
      text: "No funciona con una lista de respuestas guardadas. Entiende lo que le preguntan, aunque no sea literal, porque está entrenado con la información real de tu negocio.",
    },
    {
      kind: "body",
      text: "Y cuando no sabe algo, no se lo inventa: avisa y pasa la conversación a alguien de tu equipo.",
    },
    { kind: "body", text: "Así lo hacemos, paso a paso:" },
  ],
  phases: [
    {
      n: "01",
      title: "Diagnóstico",
      body: "Antes de diseñar nada, miramos qué preguntan realmente tus clientes, qué partes de la conversación se repiten siempre igual y qué se puede resolver solo sin que pierda calidad. Como agencia de chatbots, no partimos de un guion genérico — partimos de las conversaciones reales de tu negocio.",
      img: "/images/diagnostico.jpg",
    },
    {
      n: "02",
      title: "Diseño del chatbot",
      body: "Con esa información diseñamos cómo responde el chatbot, qué acciones puede tomar (reservar, consultar, actualizar un dato) y con qué herramientas se conecta. No es un desarrollo de chatbots estándar que sirve para cualquiera — está pensado para tu forma de atender a tus clientes.",
      img: "/images/diseño_sistemajpg.jpg",
    },
    {
      n: "03",
      title: "Entrenamiento e integración",
      body: "Entrenamos el chatbot con la información real de tu negocio (precios, horarios, catálogo, preguntas frecuentes) y lo conectamos a donde ya hablas con tus clientes: WhatsApp, tu web, o ambos. Llevamos tiempo montando chatbots para negocios distintos, así que sabemos qué integraciones funcionan bien y cuáles dan problemas más adelante.",
      img: "/images/implementation.jpg",
    },
    {
      n: "04",
      title: "Seguimiento",
      body: "Una vez en marcha, revisamos qué está respondiendo, detectamos dónde se queda corto y lo ajustamos. Como empresa de chatbots, no desaparecemos después de la entrega — seguimos ahí.",
      img: "/images/servidoresjpg.jpg",
    },
  ],
  postDelivery: {
    title: "Esto no acaba en la entrega",
    subtitle: "Así seguimos después de que el chatbot esté funcionando.",
    cards: [
      {
        title: "Ajuste continuo",
        body: "Las conversaciones reales no siempre son las que esperábamos. Revisamos qué preguntan tus clientes y dónde le cuesta responder al chatbot, y lo vamos afinando con el tiempo.",
        img: "/images/monitoring.jpg",
      },
      {
        title: "Crece si tu negocio crece",
        body: "Si más adelante quieres que el chatbot haga más cosas (nuevas acciones, nuevas integraciones), se amplía sobre lo que ya existe — no hace falta empezar de cero.",
        img: "/images/mantenimiento.jpg",
      },
      {
        title: "Sin letra pequeña",
        body: "No hay contratos eternos ni penalizaciones por dejarlo. Si un día decides que ya no lo necesitas, te vas cuando quieras.",
        img: "/images/crecimientojpg.jpg",
      },
    ],
  },
  faqs: [
    {
      q: "¿En qué se diferencia un chatbot con IA de un bot de respuestas automáticas?",
      a: "Un bot de respuestas automáticas solo reconoce palabras clave y repite un mensaje guardado. Un chatbot con IA entiende el sentido de lo que le preguntan, aunque esté escrito de formas distintas, y responde con información real de tu negocio en vez de un mensaje genérico.",
    },
    {
      q: "¿El chatbot funciona en WhatsApp, en la web, o en ambos?",
      a: "Depende de dónde hablen tus clientes contigo. Podemos integrarlo en WhatsApp, en tu web, o en los dos a la vez, manteniendo la misma información y el mismo comportamiento en cualquier canal.",
    },
    {
      q: "¿Qué pasa si el chatbot no sabe responder a algo?",
      a: "No se inventa una respuesta. Si no tiene la información o la pregunta requiere una decisión que no le corresponde, deriva la conversación a una persona de tu equipo.",
    },
    {
      q: "¿El chatbot puede hacer algo más que responder preguntas, como reservar una cita o actualizar un dato en mi CRM?",
      a: "Sí. Además de responder, puede ejecutar acciones como reservar en tu calendario, actualizar un registro en tu CRM o enviar una notificación interna, siempre conectado a las herramientas que ya usas.",
    },
    {
      q: "¿Cuánto tiempo tarda en implementarse un chatbot con IA?",
      a: "Depende de cuánta información tenga que manejar y de cuántas herramientas se conecten, pero el proceso suele tardar entre pocos días y unas semanas: diagnóstico, diseño, entrenamiento con tu información real y conexión a tus herramientas.",
    },
    {
      q: "¿Tengo que preparar yo toda la información para entrenar al chatbot?",
      a: "No necesitas prepararla en un formato concreto. Nosotros nos encargamos de recoger la información que ya tienes (web, documentos, preguntas frecuentes, catálogo) y organizarla para entrenar el chatbot.",
    },
    {
      q: "¿Qué diferencia hay entre un chatbot y un agente de IA?",
      a: "Un chatbot está pensado para conversar con tus clientes y resolver lo que necesiten en esa conversación. Un agente de IA trabaja de forma más amplia dentro de tu negocio, ejecutando tareas y tomando decisiones que no siempre pasan por una conversación directa con un cliente.",
    },
  ],
  cta: {
    ctaTitle: "Cuéntanos qué te gustaría que resolviera tu chatbot",
    contextFieldLabel: "¿Qué te gustaría que resolviera tu chatbot?",
  },
};
