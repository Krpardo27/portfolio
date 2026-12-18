import Projects from "@/features/projects/components/Projects";
import { getProjects } from "@/features/projects/data/projects";
import { AnimatedSectionHeader } from "@/shared/components/ui/AnimatedSectionHeader";
import type { Metadata } from "next";

const description =
  "Explora proyectos de desarrollo web de Kevin Pardo, desde landing pages e interfaces hasta aplicaciones fullstack.";

export const metadata: Metadata = {
  title: "Proyectos",
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Portfolio Kevin Pardo",
    title: "Proyectos | Kevin Pardo",
    description,
    url: "/projects",
  },
  twitter: {
    card: "summary",
    title: "Proyectos | Kevin Pardo",
    description,
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-28 sm:px-8 md:pb-28 md:pt-32">
      <AnimatedSectionHeader level={1} eyebrow="Portfolio" title="Proyectos" description="Una selección de proyectos en los que he trabajado, desde interfaces web hasta aplicaciones y herramientas digitales." />

      <div className="mt-20 border-t border-white/10 pt-12 md:mt-24 md:pt-16">
        <Projects projects={projects} />
      </div>
    </section>
  );
}