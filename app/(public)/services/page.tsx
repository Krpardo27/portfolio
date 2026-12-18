import { ServicesSection } from "@/features/services/components/ServicesSection";
import type { Metadata } from "next";

const description =
  "Desarrollo landing pages, interfaces frontend y paneles administrativos enfocados en rendimiento, usabilidad y experiencia de usuario.";

export const metadata: Metadata = {
  title: "Servicios de desarrollo web",
  description,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Portfolio Kevin Pardo",
    title: "Servicios de desarrollo web | Kevin Pardo",
    description,
    url: "/services",
  },
  twitter: {
    card: "summary",
    title: "Servicios de desarrollo web | Kevin Pardo",
    description,
  },
};

export default function ServicesPage() {
  return <ServicesSection />;
}