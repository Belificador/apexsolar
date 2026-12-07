import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import SolarConfigurator from "@/components/solar/SolarConfigurator";
import ThemeToggle from "@/components/theme/ThemeToggle";

export const metadata: Metadata = {
  title: "Configurador solar directo — Apex Solar",
  description:
    "Configurador directo de sistemas solares Apex Solar. Ajusta el perfil, la necesidad y el financiamiento, y envía tu solicitud en minutos.",
};

export default function FormularioPage() {
  return (
    <div className="flex min-h-screen flex-col bg-clay-bg">
      <header className="border-b border-clay-shadow/15 bg-clay-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link href="/" className="flex items-center gap-3 font-semibold text-navy-950">
            <Image
              src="/logo/apexsolar.jpeg"
              alt="Apex Solar"
              width={44}
              height={44}
              className="rounded-xl object-cover ring-1 ring-solar-500/25"
              priority
            />
            <span className="text-sm leading-tight">
              Apex Solar
              <span className="block text-[11px] font-normal text-slate-500">
                Configurador directo
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-slate-600 transition hover:bg-solar-500/10 hover:text-solar-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Ir a la página principal
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-4xl px-4 pt-6">
        <p className="flex items-start justify-center gap-2 rounded-2xl bg-clay-surface px-4 py-3 text-center text-xs text-slate-600 ring-1 ring-clay-shadow/15">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-solar-600" aria-hidden />
          Ruta directa del equipo operativo de Apex Solar. Configura tu sistema, revisa el
          desglose y registra tu solicitud sin crear una cuenta.
        </p>
      </div>

      <main className="flex-1">
        <SolarConfigurator />
      </main>

      <footer className="border-t border-clay-shadow/15 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Apex Solar · Energía que trabaja para ti
      </footer>
    </div>
  );
}
