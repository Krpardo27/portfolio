import { ContactPageContent } from "@/features/contact/components/ContactPageContent";
import type { Metadata } from "next";

const description =
  "Contacta a Kevin Pardo para conversar sobre desarrollo de sitios web, aplicaciones y proyectos digitales.";

export const metadata: Metadata = {
  title: "Contacto",
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Portfolio Kevin Pardo",
    title: "Contacto | Kevin Pardo",
    description,
    url: "/contact",
  },
  twitter: {
    card: "summary",
    title: "Contacto | Kevin Pardo",
    description,
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
