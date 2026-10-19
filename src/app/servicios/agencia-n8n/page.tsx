import type { Metadata } from "next";
import { ServicePage } from "@/components/sites/drivanibanez-com-46c7d469/service-page/ServicePage";
import { AGENCIA_N8N_CONTENT } from "@/components/sites/drivanibanez-com-46c7d469/service-page/content/agencia-n8n";

export const metadata: Metadata = {
  title: "Agencia n8n | Automatización con n8n",
  description:
    "Agencia n8n especializada: flujos conectados a tus herramientas que funcionan aunque no sepas programar. Cuéntanos qué quieres automatizar.",
};

export default function AgenciaN8nPage() {
  return <ServicePage content={AGENCIA_N8N_CONTENT} />;
}
