import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { WhatsappFloatButton } from "@/components/site/shared/WhatsappFloatButton";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://evolucionia.com"),
  openGraph: { type: "website", locale: "es_ES", siteName: "Evolución IA" },
  title: "Automatización para estudios de arquitectura | Evolución IA",
  description:
    "Partner tecnológico para estudios de arquitectura y construcción. Automatizamos tareas y conectamos tus herramientas con sistemas a medida.",
  icons: {
    icon: "/seo/favicon.png",
    apple: "/seo/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <WhatsappFloatButton />
      </body>
    </html>
  );
}
