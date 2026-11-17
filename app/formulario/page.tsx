import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import QuoteForm from "@/components/landing/QuoteForm";

export const metadata: Metadata = {
  title: "Pre-evaluación gratuita — Apex Solar",
  description:
    "Formulario directo de pre-evaluación de 4 pasos para paneles solares Apex Solar. Sin costo y sin compromiso. Respuesta del equipo operativo en menos de 24 horas hábiles.",
};

export default function FormularioPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fffdf7]">
      <header className="border-b border-solar-500/20 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link href="/" className="flex items-center gap-3 font-semibold">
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
              <span className="block text-[11px] font-normal text-gray-500">
                Pre-evaluación gratuita
              </span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-gray-500 transition hover:bg-solar-500/10 hover:text-solar-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Ir a la página principal
          </Link>
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl px-4 pt-6">
        <p className="flex items-start justify-center gap-2 rounded-xl bg-white px-4 py-3 text-center text-xs text-gray-600 shadow-sm shadow-solar-500/5 ring-1 ring-solar-500/20">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-solar-600" aria-hidden />
          Ruta directa del equipo operativo de Apex Solar. Son 4 pasos, sin costo y sin
          compromiso; no necesitas crear una cuenta.
        </p>
      </div>

      <main className="flex-1">
        <QuoteForm />
      </main>

      <footer className="border-t border-solar-500/15 bg-white/60 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Apex Solar · Energía que trabaja para ti
      </footer>
    </div>
  );
}
