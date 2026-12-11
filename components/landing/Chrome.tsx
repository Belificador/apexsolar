import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Sun,
  Wallet,
} from "lucide-react";
import ThemeToggle from "@/components/theme/ThemeToggle";
import ClaySun from "@/components/motion/ClaySun";
import { ClayBadge, ClayLink } from "@/components/ui/clay";

export function UrgencyBanner() {
  return (
    <div className="bg-solar-gradient energy-flow keep-ink px-4 py-2 text-center text-xs font-extrabold text-navy-950 sm:text-sm">
      <Sparkles className="mr-1.5 inline h-4 w-4 align-[-3px]" aria-hidden />
      Cupos técnicos limitados por zona este mes — agenda tu visita sin costo
    </div>
  );
}

const NAV_LINKS = [
  { href: "#sistema", label: "Calcula tu sistema" },
  { href: "#cotizador", label: "Cotizador" },
  { href: "#rastreo", label: "Rastreo en vivo" },
  { href: "#sedes", label: "Sedes y financiamiento" },
];

export function Navbar() {
  return (
    <header className="sticky top-3 z-40 px-3">
      <nav className="clay mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pl-2 pr-2.5 backdrop-blur-xl">
        <Link href="/" className="group flex items-center gap-2.5 font-bold text-navy-950">
          <span className="clay-sphere tone-ink grid h-11 w-11 place-items-center overflow-hidden p-1 transition-transform duration-500 group-hover:rotate-[360deg]">
            <Image
              src="/logo/apexsolar.jpeg"
              alt="Logo de Apex Solar"
              width={44}
              height={44}
              className="h-full w-full rounded-full object-cover"
              priority
            />
          </span>
          <span className="font-display leading-none">
            <span className="whitespace-nowrap text-lg font-extrabold">Apex Solar</span>
            <span className="block whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.18em] text-solar-600">
              Energía que trabaja
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 whitespace-nowrap text-sm font-bold text-slate-600 xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 transition-all hover:-translate-y-0.5 hover:bg-solar-400/25 hover:text-navy-950"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/admin"
            className="rounded-full px-3 py-2 text-xs text-slate-400 transition hover:text-solar-600"
          >
            Demo interna
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ClayLink href="#rastreo" variant="ghost" size="sm" className="hidden sm:inline-flex">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            Rastrear
          </ClayLink>
          <ClayLink href="#cotizador" variant="primary" size="sm" className="jelly">
            <Sun className="h-3.5 w-3.5" aria-hidden />
            Cotizar
          </ClayLink>
        </div>
      </nav>
    </header>
  );
}

export function Cintillo() {
  const items = [
    {
      icon: Wallet,
      tone: "tone-sun",
      sphere: "tone-sun-strong",
      badge: <ClayBadge tone="solar">Cashea</ClayBadge>,
      title: "Inicial + 3 cuotas sin interés",
      body: "Financiamiento de demostración sujeto a aprobación de Cashea. La inicial y las cuotas se calculan en el configurador.",
    },
    {
      icon: MapPin,
      tone: "tone-sky",
      sphere: "tone-sky-strong",
      badge: <ClayBadge tone="sky">Sedes en Venezuela</ClayBadge>,
      title: "Caracas · Valencia · Maracaibo",
      body: "Lun a Vie 8:00–17:00 · Sáb 8:00–12:00",
      clock: true,
    },
    {
      icon: ShieldCheck,
      tone: "tone-mint",
      sphere: "tone-mint-strong",
      badge: <ClayBadge tone="green">Garantía</ClayBadge>,
      title: "25 años de rendimiento",
      body: "Garantía de rendimiento de paneles según fabricante, más garantía de instalación del equipo técnico Apex Solar.",
    },
  ];
  return (
    <section id="sedes" className="bg-clay-surface px-4 py-16">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className={`clay ${item.tone} wiggle-host solar-card-lift p-6`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`clay-sphere ${item.sphere} wiggle grid h-12 w-12 place-items-center`}>
                <item.icon className="h-5 w-5 text-navy-950" aria-hidden />
              </span>
              {item.badge}
            </div>
            <h3 className="mt-5 text-xl font-extrabold">{item.title}</h3>
            <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed opacity-80">
              {item.clock ? <Clock className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden /> : null}
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 px-4 pb-10 pt-16 text-slate-400">
      <div aria-hidden className="clay-blob tone-sun-strong -right-28 top-24 h-72 w-72 opacity-20" />
      <div aria-hidden className="clay-blob delay-1 tone-lilac-strong -left-28 bottom-10 h-64 w-64 opacity-15" />

      <div className="relative mx-auto max-w-6xl">
        {/* CTA */}
        <div className="clay tone-sun keep-ink relative grid items-center gap-6 overflow-hidden p-8 text-navy-950 sm:p-12 md:grid-cols-[1fr_auto]">
          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold leading-[1.05] sm:text-5xl">
              ¿Listo para que el sol pague tu factura?
            </h2>
            <p className="mt-3 max-w-xl text-sm font-semibold text-slate-700 sm:text-base">
              Configura tu sistema en minutos y recibe tu pre-evaluación sin costo.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ClayLink href="#sistema" variant="dark" size="lg" className="jelly">
                Calcular mi ahorro
                <ArrowRight className="h-5 w-5" aria-hidden />
              </ClayLink>
              <ClayLink href="/formulario" variant="ghost" size="lg" className="jelly">
                Configurador directo
              </ClayLink>
            </div>
          </div>
          <div className="relative hidden w-48 md:block">
            <ClaySun />
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="clay-sphere tone-ink grid h-12 w-12 place-items-center overflow-hidden p-1">
                <Image
                  src="/logo/apexsolar.jpeg"
                  alt="Logo de Apex Solar"
                  width={44}
                  height={44}
                  className="rounded-full"
                />
              </span>
              <div>
                <p className="font-display text-lg font-extrabold text-white">Apex Solar</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-solar-400">Energía que trabaja</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed">
              Sistemas fotovoltaicos residenciales, comerciales e industriales en Venezuela.
              Proyecto de portafolio de SA Studio; contenido y cifras de demostración.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="#" aria-label="Instagram de Apex Solar" className="clay-sphere tone-ink grid h-11 w-11 place-items-center text-slate-300 transition hover:-translate-y-1 hover:text-solar-400">
                <Globe className="h-4 w-4" aria-hidden />
              </a>
              <a href="#" aria-label="Facebook de Apex Solar" className="clay-sphere tone-ink grid h-11 w-11 place-items-center text-slate-300 transition hover:-translate-y-1 hover:text-solar-400">
                <MessageCircle className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-white">Servicios</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>Diseño e ingeniería solar</li>
              <li>Instalación residencial</li>
              <li>Sistemas comerciales</li>
              <li>Respaldo con baterías</li>
              <li>Mantenimiento y monitoreo</li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-white">Enlaces rápidos</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li><a href="#sistema" className="transition hover:text-solar-400">Calcula tu sistema</a></li>
              <li><a href="#cotizador" className="transition hover:text-solar-400">Cotizador</a></li>
              <li><a href="#rastreo" className="transition hover:text-solar-400">Rastreo en vivo</a></li>
              <li><Link href="/formulario" className="transition hover:text-solar-400">Configurador directo</Link></li>
              <li><Link href="/admin" className="transition hover:text-solar-400">Panel operativo</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-white">Contacto</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>Caracas, Distrito Capital</li>
              <li>Valencia, Carabobo</li>
              <li>Maracaibo, Zulia</li>
              <li>Lun a Vie · 8:00–17:00</li>
            </ul>
            <p className="mt-4 rounded-2xl bg-solar-500/10 px-3 py-2 text-[11px] text-solar-300 ring-1 ring-solar-500/25">
              Aceptamos Cashea: inicial + 3 cuotas sin interés (demo).
            </p>
          </div>
        </div>

        <p
          aria-hidden
          className="font-display pointer-events-none mt-14 select-none text-center text-[17vw] font-extrabold leading-[0.8] tracking-tighter text-transparent bg-[linear-gradient(180deg,rgba(255,210,63,0.28)_0%,rgba(255,210,63,0)_85%)] bg-clip-text lg:text-[11rem]"
        >
          APEX SOLAR
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[11px] sm:flex-row">
          <p>© {new Date().getFullYear()} Apex Solar — Contenido ficticio de demostración.</p>
          <p>
            Desarrollado por <span className="font-bold text-solar-400">SA Studio</span> — Arquitectura Web &amp; Sistemas Digitales
          </p>
        </div>
      </div>
    </footer>
  );
}
