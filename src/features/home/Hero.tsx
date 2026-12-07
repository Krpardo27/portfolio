import Heading from "@/shared/components/ui/Heading";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-24 sm:px-8 md:pt-28">
      <div className="grid items-center gap-16 md:grid-cols-[1.1fr_0.9fr] md:gap-12 lg:gap-20">
        {/* Content */}
        <div className="max-w-2xl">
          {/* Availability */}
          <div className="mb-7 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Disponible
            </span>
          </div>

          {/* Name */}
          <div>
            <Heading level={1}>Kevin Pardo</Heading>
          </div>

          {/* Role */}
          <p className="mt-5 text-xl font-medium tracking-tight text-slate-300 sm:text-2xl">
            Full stack
            <span className="text-slate-600"> · </span>
            React & Next.js
          </p>

          {/* Description */}
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Desarrollo interfaces y aplicaciones web con React y Next.js,
            buscando un equilibrio entre una buena experiencia de usuario,
            accesibilidad y código fácil de mantener.
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-blue-400"
            >
              Ver proyectos
              <span
                aria-hidden="true"
                className="text-slate-600 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-blue-400"
              >
                →
              </span>
            </Link>

            <Link
              href="/contact"
              className="text-sm font-medium text-slate-500 transition-colors hover:text-white"
            >
              Contacto
            </Link>

            <a
              href="/CV-Kevin-Pardo.pdf"
              download="CV-Kevin-Pardo.pdf"
              className="text-sm font-medium text-slate-500 transition-colors hover:text-white"
            >
              Descargar CV
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="relative hidden justify-center md:flex md:justify-end">
          <div className="relative">
            {/* Decorative line */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 h-px w-24 bg-blue-500"
            />

            <div
              aria-hidden="true"
              className="absolute -right-5 -top-5 h-24 w-px bg-white/10"
            />

            {/* Image */}
            <div className="relative h-64 w-56 overflow-hidden bg-slate-900 lg:h-72 lg:w-64">
              <Image
                src="/perfil/perfil.webp"
                alt="Retrato de Kevin Pardo"
                title="Kevin Pardo, desarrollador full stack"
                fill
                priority
                className="object-cover grayscale-[15%] transition-all duration-500 hover:grayscale-0"
                sizes="(min-width: 1024px) 256px, 224px"
              />
            </div>

            {/* Image caption */}
            <div className="absolute -bottom-8 right-0 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
              Santiago, Chile
            </div>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="mt-10 origin-left border-t border-white/10 md:mt-14" />
    </section>
  );
}
