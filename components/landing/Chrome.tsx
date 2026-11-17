import Image from "next/image";
import Link from "next/link";
import { Sun } from "lucide-react";
import SolarButton from "@/components/motion/SolarButton";

export function UrgencyBanner() {
  return (
    <div className="bg-solar-gradient energy-flow px-4 py-2 text-center text-sm font-medium text-navy-950">
      Alta demanda de instalaciones este mes — Cupos técnicos limitados por zona
    </div>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-solar-500/20 bg-[#fffdf7]/85 text-navy-950 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-semibold">
          <Image
            src="/logo/apexsolar.jpeg"
            alt="Logo de Apex Solar"
            width={40}
            height={40}
            className="rounded-lg ring-1 ring-solar-500/20"
            priority
          />
          Apex Solar
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <a href="#preguntas" className="hidden sm:inline text-gray-600 transition-colors hover:text-solar-600">
            Preguntas frecuentes
          </a>
          <Link href="/admin" className="hidden text-xs text-gray-500 hover:text-solar-600 md:inline">
            Demo interna (/admin)
          </Link>
          <SolarButton href="#cotizador" size="sm">
            <Sun className="h-4 w-4" aria-hidden />
            Cotizar
          </SolarButton>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-solar-500/20 bg-[#fffdf7] text-gray-600">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-10 text-sm sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/logo/apexsolar.jpeg"
            alt="Logo de Apex Solar"
            width={48}
            height={48}
            className="rounded-lg ring-1 ring-solar-500/20"
          />
          <div>
            <p className="font-semibold text-navy-950">Apex Solar</p>
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} — Contenido ficticio de demostración.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/admin" className="text-xs text-gray-500 hover:text-solar-600">
            Acceso Personal Operativo (/admin)
          </Link>
          <span>
            Desarrollado por <span className="font-semibold text-solar-600">SA Studio</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
