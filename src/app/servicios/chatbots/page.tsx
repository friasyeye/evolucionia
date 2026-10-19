import type { Metadata } from "next";
import { ServicePage } from "@/components/sites/drivanibanez-com-46c7d469/service-page/ServicePage";
import { CHATBOTS_CONTENT } from "@/components/sites/drivanibanez-com-46c7d469/service-page/content/chatbots";

export const metadata: Metadata = {
  title: "Desarrollo de chatbots con IA | Agencia de chatbots",
  description:
    "Chatbots con IA entrenados con la información real de tu negocio: reservan en tu calendario y actualizan tu CRM. Sin respuestas genéricas. ¿Hablamos?",
};

export default function ChatbotsPage() {
  return <ServicePage content={CHATBOTS_CONTENT} />;
}
