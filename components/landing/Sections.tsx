"use client";

import { motion } from "motion/react";
import Reveal, { RevealStagger, RevealItem } from "@/components/motion/Reveal";
import KineticTitle from "@/components/motion/KineticTitle";
import MaskReveal from "@/components/motion/MaskReveal";

const STEPS = [
  "Tu solicitud entra a la cola operativa con fecha, presupuesto y lugar registrados.",
  "El equipo operativo filtra las solicitudes por lugar, presupuesto y fecha deseada para asignar prioridades.",
  "Si tu perfil encaja con los cupos técnicos de tu zona, un asesor te contacta por WhatsApp en menos de 24 horas hábiles.",
  "Se agenda una visita técnica sin costo y recibes una propuesta cerrada antes de cualquier decisión.",
];

export function ProcessSection() {
  return (
    <section id="proceso" className="relative overflow-hidden bg-clay-surface py-16 text-navy-950 sm:py-20">
      <div
        aria-hidden
        className="sun-orb pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(252,211,77,0.5),transparent_70%)] blur-2xl"
      />
      <div aria-hidden className="sun-rays opacity-40" />
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-sm font-medium tracking-wide text-solar-600 uppercase">
              Operación transparente
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              <KineticTitle
                text="¿Qué pasa tras enviar tu solicitud?"
                highlight="solicitud"
                highlightClassName="text-solar-gradient"
              />
            </h2>
            <p className="mt-4 max-w-xl text-gray-600">
              Nuestro equipo operativo revisa cada solicitud con filtros de lugar,
              presupuesto y fecha antes de contactarte.
            </p>
            <MaskReveal
              src="/img/serviciotecnico.jpeg"
              alt="Especialista operativo de Apex Solar gestionando solicitudes de clientes"
              className="mt-8 aspect-[4/3] w-full rounded-[22px] border border-white/70 shadow-xl shadow-clay-shadow/15"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
          <RevealStagger className="space-y-4" stagger={0.15}>
            {STEPS.map((step, index) => (
              <RevealItem key={index}>
                <motion.div
                  className="process-card flex items-start gap-4 rounded-[22px] border border-white/70 bg-clay-surface p-5 shadow-[8px_8px_24px_rgba(166,150,130,0.18),-8px_-8px_24px_rgba(255,255,255,0.8)]"
                  whileHover={{ borderColor: "rgba(245, 158, 11, 0.55)", y: -2 }}
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-solar-gradient font-bold text-navy-950 shadow-[0_8px_18px_-8px_rgba(249,115,22,0.7)]">
                    {index + 1}
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{step}</p>
                </motion.div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
