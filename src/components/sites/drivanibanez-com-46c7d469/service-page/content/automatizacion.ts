import type { ServicePageContent } from "../types";

export const AUTOMATIZACION_CONTENT: ServicePageContent = {
  hero: {
    title: "Automatización de procesos",
    subtitle:
      "Antes de automatizar nada, miramos qué tareas se repiten siempre igual en tu negocio y construimos un sistema de automatización de procesos hecho a tu medida, pensado específicamente para tu forma de trabajar.",
    image: {
      src: "/images/bio-system-diagram.png",
      alt: "Diagrama del sistema de automatización",
    },
  },
  intro: [
    {
      kind: "lead",
      text: "Automatizar un proceso es dejar de hacer a mano algo que ya se repite siempre igual.",
    },
    {
      kind: "body",
      text: "Rellenar el mismo documento. Mover un archivo de una carpeta a otra. Avisar a alguien cuando algo cambia. Actualizar la misma información en dos sitios distintos.",
    },
    { kind: "lead", text: "Si se puede describir paso a paso, se puede automatizar." },
    {
      kind: "body",
      text: "Y nosotros nos encargamos de que pase solo, sin que nadie tenga que acordarse de hacerlo.",
    },
    { kind: "body", text: "Así lo hacemos, paso a paso:" },
  ],
  phases: [
    {
      n: "01",
      title: "Diagnóstico",
      body: "Antes de proponer nada, entendemos cómo funciona tu negocio hoy: qué procesos se repiten, dónde se pierde tiempo y qué herramientas ya usas. Como agencia de automatización, no partimos de una solución prefabricada — partimos de tu caso concreto.",
      img: "/images/diagnostico.jpg",
    },
    {
      n: "02",
      title: "Diseño del sistema",
      body: "Con esa información diseñamos el sistema de automatización de procesos que tiene sentido para ti: qué se automatiza primero, con qué herramientas y en qué orden. No son soluciones de automatización genéricas que sirven para cualquiera — está pensado para encajar con cómo ya trabajas tú.",
      img: "/images/diseño_sistemajpg.jpg",
    },
    {
      n: "03",
      title: "Implementación",
      body: "Construimos y conectamos el sistema a tus herramientas actuales — correo, documentos, CRM, lo que ya uséis. Llevamos tiempo montando sistemas de automatización para negocios distintos, así que sabemos qué conexiones son fiables y cuáles acaban dando problemas más adelante. Tu equipo sigue con lo suyo mientras nosotros montamos esto por detrás.",
      img: "/images/implementation.jpg",
    },
    {
      n: "04",
      title: "Seguimiento",
      body: "Una vez en marcha, revisamos que el sistema siga funcionando bien y lo ajustamos si algo cambia en tu negocio. Como empresa de automatizaciones, no desaparecemos después de la entrega — seguimos ahí.",
      img: "/images/servidoresjpg.jpg",
    },
  ],
  postDelivery: {
    title: "Esto no acaba en la entrega",
    subtitle: "Así seguimos después de que el sistema esté funcionando.",
    cards: [
      {
        title: "Monitorización constante",
        body: "Los fallos pueden aparecer — estamos preparados para ellos. Vigilamos el sistema de forma continua para detectarlos a tiempo y resolverlos antes de que se conviertan en un problema mayor.",
        img: "/images/monitoring.jpg",
      },
      {
        title: "Crece si tu negocio crece",
        body: "Si más adelante hay más procesos que automatizar, el sistema se amplía sobre lo que ya existe — no hace falta empezar de cero cada vez.",
        img: "/images/mantenimiento.jpg",
      },
      {
        title: "Sin permanencia forzada",
        body: "No hay contratos eternos ni penalizaciones por dejarlo. Si un día decides que ya no lo necesitas, te vas cuando quieras.",
        img: "/images/crecimientojpg.jpg",
      },
    ],
  },
  faqs: [
    {
      q: "¿Qué tipo de procesos se pueden automatizar en una empresa?",
      a: "Cualquier tarea que se repita siempre igual y se pueda describir paso a paso: rellenar documentos, mover archivos entre carpetas o herramientas, avisar cuando algo cambia de estado, actualizar la misma información en varios sitios. Si lo puedes explicar como una secuencia de pasos, probablemente se puede automatizar.",
    },
    {
      q: "¿Tengo que cambiar las herramientas que ya uso para automatizar un proceso?",
      a: "No. Conectamos el sistema a las herramientas que ya usa tu equipo — correo, documentos, CRM, WhatsApp — en vez de pedirte que migres a algo nuevo. El objetivo es que tu equipo siga trabajando igual, solo que sin la parte repetitiva.",
    },
    {
      q: "¿La automatización de procesos sirve también para tareas que no son 100% repetitivas?",
      a: "Depende. Si la tarea tiene reglas claras aunque varíe un poco cada vez, normalmente sí se puede automatizar una gran parte. Si depende completamente del criterio de una persona en cada caso, esa parte se queda para tu equipo — nosotros solo quitamos lo mecánico.",
    },
    {
      q: "¿Qué diferencia hay entre una automatización de procesos y un agente de IA?",
      a: "Una automatización de procesos sigue una secuencia de pasos fija que definimos de antemano. Un agente de IA toma decisiones dentro de un margen, porque el caso varía más de lo que se puede prever paso a paso. Muchas veces el sistema que montamos usa las dos cosas juntas, según qué parte del proceso lo necesite.",
    },
    {
      q: "¿Puedo automatizar varios procesos a la vez o hay que hacerlo uno por uno?",
      a: "Se puede ir por fases o a la vez, según lo que tenga sentido para tu negocio. En el diagnóstico priorizamos por impacto — normalmente empezamos por el proceso que más tiempo te está quitando ahora mismo.",
    },
    {
      q: "¿Qué pasa si cambio de herramienta o programa después de automatizar un proceso?",
      a: "El sistema se ajusta para seguir funcionando con la nueva herramienta. Por eso el seguimiento después de la entrega no es opcional para nosotros — si algo cambia por tu parte, lo adaptamos.",
    },
    {
      q: "¿La automatización de procesos requiere usar inteligencia artificial?",
      a: "No siempre. Algunas automatizaciones son puramente mecánicas y no necesitan IA para nada — solo la usamos cuando de verdad aporta algo, por ejemplo para leer e interpretar texto que no viene en un formato fijo.",
    },
  ],
  cta: {
    ctaTitle: "Cuéntanos qué te gustaría automatizar",
    contextFieldLabel: "¿Qué te gustaría automatizar?",
  },
};
