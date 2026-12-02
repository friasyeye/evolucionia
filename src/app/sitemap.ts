import type { MetadataRoute } from "next";

const BASE_URL = "https://evolucionia.com";

const STATIC_PATHS = [
  "",
  "/agencia-ia",
  "/servicios",
  "/servicios/automatizacion-de-procesos",
  "/servicios/chatbots",
  "/servicios/agentes-de-ia",
  "/servicios/consultoria-de-ia",
  "/servicios/agencia-n8n",
  "/casos",
  "/casos/mao-studio",
  "/casos/renovamarin",
  "/casos/obras-insignia",
  "/casos/eko-tour",
  "/casos/decor-revestimientos",
  "/contacto",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_PATHS.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
  }));
}
