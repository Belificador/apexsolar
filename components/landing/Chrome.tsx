import Image from "next/image";
import Link from "next/link";

export function UrgencyBanner() {
  return (
    <div className="bg-solar-500 px-4 py-2 text-center text-sm font-medium text-navy-950">
      Alta demanda de instalaciones este mes — Cupos técnicos limitados por zona
    </div>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy-800/40 bg-navy-950 text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-semibold">
          <Image
            src="/logo/apexsolar.jpeg"
            alt="Logo de Apex Solar"
            width={40}
            height={40}
            className="rounded-lg ring-1 ring-navy-800"
            priority
          />
          Apex Solar
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <a href="#cotizador" className="hidden sm:inline text-gray-200 hover:text-solar-400">
            Cotizar
          </a>
          <a href="#preguntas" className="hidden sm:inline text-gray-200 hover:text-solar-400">
            Preguntas frecuentes
          </a>
          <Link href="/admin" className="text-xs text-gray-400 hover:text-solar-400">
            Demo interna (/admin)
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-950 text-gray-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-10 text-sm sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/logo/apexsolar.jpeg"
            alt="Logo de Apex Solar"
            width={48}
            height={48}
            className="rounded-lg ring-1 ring-navy-800"
          />
          <div>
            <p className="font-semibold text-white">Apex Solar</p>
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} — Contenido ficticio de demostración.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/admin" className="text-xs text-gray-400 hover:text-solar-400">
            Acceso Personal Operativo (/admin)
          </Link>
          <span>
            Desarrollado por <span className="font-semibold text-solar-400">SA Studio</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
