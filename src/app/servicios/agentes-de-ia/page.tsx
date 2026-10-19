import type { Metadata } from "next";
import { ServicePage } from "@/components/sites/drivanibanez-com-46c7d469/service-page/ServicePage";
import { AGENTES_IA_CONTENT } from "@/components/sites/drivanibanez-com-46c7d469/service-page/content/agentes-ia";

export const metadata: Metadata = {
  title: "Desarrollo de agentes de IA | Agencia de agentes de IA",
  description:
    "Agentes de IA que evalúan cada caso y actúan por su cuenta, conectados a tus herramientas y con supervisión humana en lo importante. ¿Lo vemos?",
};

export default function AgentesDeIaPage() {
  return <ServicePage content={AGENTES_IA_CONTENT} />;
}
