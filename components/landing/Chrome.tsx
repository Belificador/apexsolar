import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Globe,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Sun,
  Wallet,
} from "lucide-react";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { ClayBadge, ClayLink } from "@/components/ui/clay";

export function UrgencyBanner() {
  return (
    <div className="bg-solar-gradient energy-flow px-4 py-2 text-center text-xs font-semibold text-navy-950 sm:text-sm">
      Cupos técnicos limitados por zona este mes — agenda tu visita sin costo
    </div>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-clay-shadow/15 bg-clay-bg/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-navy-950">
          <span className="clay-card-soft grid h-11 w-11 place-items-center overflow-hidden p-0.5">
            <Image
              src="/logo/apexsolar.jpeg"
              alt="Logo de Apex Solar"
              width={44}
              height={44}
              className="h-full w-full rounded-[18px] object-cover"
              priority
            />
          </span>
          <span className="leading-tight">
            Apex Solar
            <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-solar-600">
              Energía que trabaja
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 text-sm font-medium text-slate-600 lg:flex">
          <a href="#sistema" className="transition-colors hover:text-solar-600">Calcula tu Sistema</a>
          <a href="#cotizador" className="transition-colors hover:text-solar-600">Cotizador</a>
          <a href="#rastreo" className="transition-colors hover:text-solar-600">Rastreo en Vivo</a>
          <a href="#sedes" className="transition-colors hover:text-solar-600">Sedes y Financiamiento</a>
          <Link href="/admin" className="text-xs text-slate-400 transition-colors hover:text-solar-600">
            Demo interna
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ClayLink href="#rastreo" variant="ghost" size="sm" className="hidden sm:inline-flex">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            Rastrear mi Proyecto
          </ClayLink>
          <ClayLink href="#cotizador" variant="primary" size="sm">
            <Sun className="h-3.5 w-3.5" aria-hidden />
            Cotizar
          </ClayLink>
        </div>
      </nav>
    </header>
  );
}

export function Cintillo() {
  return (
    <section id="sedes" className="bg-clay-bg px-4 py-12">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
        <div className="clay-card-soft p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-solar-500/15 text-solar-600">
              <Wallet className="h-4 w-4" aria-hidden />
            </span>
            <ClayBadge tone="solar">Cashea</ClayBadge>
          </div>
          <h3 className="mt-3 font-bold text-navy-950">Inicial + 3 cuotas sin interés</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Financiamiento de demostración sujeto a aprobación de Cashea. La inicial y las cuotas
            se calculan en el configurador.
          </p>
        </div>

        <div className="clay-card-soft p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-solar-500/15 text-solar-600">
              <MapPin className="h-4 w-4" aria-hidden />
            </span>
            <ClayBadge>Sedes en Venezuela</ClayBadge>
          </div>
          <h3 className="mt-3 font-bold text-navy-950">Caracas · Valencia · Maracaibo</h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            Lun a Vie 8:00–17:00 · Sáb 8:00–12:00
          </p>
        </div>

        <div className="clay-card-soft p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-solar-500/15 text-solar-600">
              <ShieldCheck className="h-4 w-4" aria-hidden />
            </span>
            <ClayBadge tone="green">Garantía</ClayBadge>
          </div>
          <h3 className="mt-3 font-bold text-navy-950">25 años de rendimiento</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Garantía de rendimiento de paneles según fabricante, más garantía de instalación del
            equipo técnico Apex Solar.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 px-4 py-12 text-slate-400">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.14),transparent_68%)] blur-2xl" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo/apexsolar.jpeg"
                alt="Logo de Apex Solar"
                width={44}
                height={44}
                className="rounded-xl ring-1 ring-solar-500/25"
              />
              <div>
                <p className="font-bold text-white">Apex Solar</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-solar-400">Energía que trabaja</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed">
              Sistemas fotovoltaicos residenciales, comerciales e industriales en Venezuela.
              Proyecto de portafolio de SA Studio; contenido y cifras de demostración.
            </p>
            <div className="mt-4 flex gap-2">
              <a href="#" aria-label="Instagram de Apex Solar" className="clay-dark-inset grid h-9 w-9 place-items-center text-slate-300 transition hover:text-solar-400">
                <Globe className="h-4 w-4" aria-hidden />
              </a>
              <a href="#" aria-label="Facebook de Apex Solar" className="clay-dark-inset grid h-9 w-9 place-items-center text-slate-300 transition hover:text-solar-400">
                <MessageCircle className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-white">Servicios</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>Diseño e ingeniería solar</li>
              <li>Instalación residencial</li>
              <li>Sistemas comerciales</li>
              <li>Respaldo con baterías</li>
              <li>Mantenimiento y monitoreo</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-white">Enlaces rápidos</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li><a href="#sistema" className="transition hover:text-solar-400">Calcula tu Sistema</a></li>
              <li><a href="#cotizador" className="transition hover:text-solar-400">Cotizador</a></li>
              <li><a href="#rastreo" className="transition hover:text-solar-400">Rastreo en Vivo</a></li>
              <li><Link href="/formulario" className="transition hover:text-solar-400">Configurador directo</Link></li>
              <li><Link href="/admin" className="transition hover:text-solar-400">Panel operativo</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-white">Contacto</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>Caracas, Distrito Capital</li>
              <li>Valencia, Carabobo</li>
              <li>Maracaibo, Zulia</li>
              <li>Lun a Vie · 8:00–17:00</li>
            </ul>
            <p className="mt-3 rounded-xl bg-solar-500/10 px-3 py-2 text-[11px] text-solar-300 ring-1 ring-solar-500/20">
              Aceptamos Cashea: inicial + 3 cuotas sin interés (demo).
            </p>
          </div>
        </div>

        <div className="clay-divider my-6 opacity-20" />
        <div className="flex flex-col items-center justify-between gap-2 text-[11px] sm:flex-row">
          <p>© {new Date().getFullYear()} Apex Solar — Contenido ficticio de demostración.</p>
          <p>
            Desarrollado por <span className="font-bold text-solar-400">SA Studio</span> — Arquitectura Web &amp; Sistemas Digitales
          </p>
        </div>
      </div>
    </footer>
  );
}
