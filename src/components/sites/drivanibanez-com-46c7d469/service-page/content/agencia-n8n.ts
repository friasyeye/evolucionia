import type { ServicePageContent } from "../types";

// Las imágenes (hero, fases y cards) son placeholders reutilizados de automatización;
// pendientes de sustituir por visuales específicos de n8n.
export const AGENCIA_N8N_CONTENT: ServicePageContent = {
  hero: {
    title: "Automatización con n8n",
    subtitle:
      "Antes de montar nada, miramos qué puede resolver n8n en tu negocio, y como agencia n8n especializada, no un generalista que también la toca, construimos flujos conectados a tus herramientas que funcionan aunque no sepas programar.",
    image: {
      src: "/images/bio-system-diagram.png",
      alt: "Diagrama de un flujo de automatización con n8n",
    },
  },
  intro: [
    {
      kind: "lead",
      text: "n8n es una herramienta que conecta tus programas entre sí y hace que se pasen información solos, sin que nadie tenga que copiar y pegar nada a mano.",
    },
    {
      kind: "body",
      text: "Cuando entra un lead, se crea automáticamente en tu CRM. Cuando llega una factura, se guarda en la carpeta correcta. Cuando cambia un dato en una herramienta, se actualiza también en las demás.",
    },
    {
      kind: "lead",
      text: "No es una plataforma cerrada: se conecta con prácticamente cualquier programa que ya uséis, y los flujos quedan documentados y accesibles, no escondidos en una caja negra.",
    },
    {
      kind: "body",
      text: "Hemos montado soluciones tanto con n8n como con código a medida, así que no te proponemos n8n porque sea lo único que sabemos hacer. Si tu caso encaja mejor con otra solución, te lo decimos con el mismo criterio con el que decidimos todo lo demás.",
    },
    { kind: "body", text: "Así lo hacemos, paso a paso:" },
  ],
  phases: [
    {
      n: "01",
      title: "Diagnóstico",
      body: "Miramos qué procesos quieres automatizar y decidimos si n8n es la herramienta adecuada para tu caso o si conviene resolverlo con código a medida. Como agencia n8n, no partimos de la idea de que todo tiene que pasar por esta herramienta.",
      img: "/images/diagnostico.jpg",
    },
    {
      n: "02",
      title: "Diseño del flujo",
      body: "Diseñamos los flujos de trabajo: qué dispara cada automatización, qué pasos sigue y con qué herramientas se conecta. No es una automatización con n8n genérica copiada de una plantilla, está pensada para tus herramientas y tu forma de trabajar.",
      img: "/images/diseño_sistemajpg.jpg",
    },
    {
      n: "03",
      title: "Implementación",
      body: "Montamos los flujos en n8n y los conectamos a tus sistemas actuales, probando que funcionen con datos reales antes de darlos por buenos. Llevamos tiempo trabajando con n8n en negocios distintos, así que sabemos qué conexiones son fiables y cuáles dan problemas.",
      img: "/images/implementation.jpg",
    },
    {
      n: "04",
      title: "Seguimiento",
      body: "Una vez en marcha, revisamos que los flujos sigan funcionando y los ajustamos si cambia alguna de tus herramientas. Como agencia n8n, no desaparecemos después de montarlo, seguimos disponibles si algo necesita un ajuste.",
      img: "/images/servidoresjpg.jpg",
    },
  ],
  postDelivery: {
    title: "Esto no acaba en la entrega",
    subtitle: "Así seguimos después de que los flujos estén funcionando.",
    cards: [
      {
        title: "Detectamos cuando algo deja de encajar",
        body: "Las herramientas que conectas cambian con el tiempo: una API se actualiza, un programa cambia de versión. Revisamos que los flujos sigan funcionando y los ajustamos cuando algo deja de encajar.",
        img: "/images/monitoring.jpg",
      },
      {
        title: "Se amplía sobre lo que ya existe",
        body: "Si más adelante quieres automatizar más procesos, se añaden sobre los flujos que ya tienes montados, sin tener que rehacer lo que ya funciona.",
        img: "/images/mantenimiento.jpg",
      },
      {
        title: "Sin contratos eternos",
        body: "No hay contratos eternos ni penalizaciones por dejarlo. Si un día decides que ya no lo necesitas, te vas cuando quieras.",
        img: "/images/crecimientojpg.jpg",
      },
    ],
  },
  faqs: [
    {
      q: "¿Qué es n8n y por qué usarlo en vez de otra herramienta?",
      a: "n8n es una herramienta de automatización que conecta tus programas entre sí y permite construir flujos de trabajo complejos sin depender de una plataforma cerrada. A diferencia de otras herramientas más limitadas, se puede alojar de forma privada y adaptar a casi cualquier caso, incluso los que no encajan en una plantilla estándar.",
    },
    {
      q: "¿Tengo que usar n8n obligatoriamente o podéis automatizar con otra herramienta?",
      a: "No. Usamos n8n cuando es la opción que mejor encaja con tu caso, pero también trabajamos con código a medida cuando tiene más sentido. La herramienta se elige según lo que necesitas, no al revés.",
    },
    {
      q: "¿Qué pasa si ya tengo flujos montados en n8n pero no funcionan bien?",
      a: "Podemos revisarlos, detectar qué está fallando y corregirlos, sin tener que empezar desde cero. No hace falta que el proyecto nazca con nosotros para que podamos ayudarte con él.",
    },
    {
      q: "¿Dónde se alojan los datos de los flujos que montáis?",
      a: "Depende de lo que prefieras: podemos alojar n8n en un servidor privado controlado por nosotros o por ti, lo que te da control total sobre dónde viven tus datos.",
    },
    {
      q: "¿Podéis migrar mis automatizaciones de Zapier o Make a n8n?",
      a: "Sí. Revisamos lo que ya tienes montado en esas herramientas y lo recreamos en n8n, normalmente con ventajas de coste y de flexibilidad a largo plazo.",
    },
    {
      q: "¿Necesito saber programar para mantener los flujos después?",
      a: "No. Los flujos se diseñan para que se puedan entender y ajustar sin necesidad de programar, aunque si en algún momento necesitas un cambio más complejo, seguimos disponibles para hacerlo.",
    },
    {
      q: "¿Qué diferencia hay entre una automatización con n8n y una automatización de procesos?",
      a: "No son cosas distintas: n8n es una de las herramientas que usamos para automatizar procesos. Aquí te lo explicamos específicamente porque ya sabes que quieres trabajar con esta herramienta en concreto.",
    },
  ],
  cta: {
    ctaTitle: "Cuéntanos qué te gustaría automatizar con n8n",
    contextFieldLabel: "¿Qué te gustaría automatizar con n8n?",
  },
};
