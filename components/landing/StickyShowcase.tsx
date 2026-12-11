"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { BadgeCheck, Gauge, HardHat, Plug, Sun, Truck } from "lucide-react";
import Reveal, { RevealStagger, RevealItem } from "@/components/motion/Reveal";
import KineticTitle from "@/components/motion/KineticTitle";
import ClayShapes from "@/components/motion/ClayShapes";
import TiltCard from "@/components/motion/TiltCard";

const CARDS = [
  {
    src: "/img/kitapex.jpeg",
    alt: "Kit completo Apex Solar: paneles, inversor híbrido, batería de litio y cableado",
    title: "Equipos de grado comercial",
    description:
      "Paneles de alta eficiencia, inversor híbrido y batería de litio con monitoreo en tiempo real. Cada componente viene etiquetado, certificado y con garantía de fabricante.",
    icon: BadgeCheck,
    tone: "tone-sun",
    sphere: "tone-sun-strong",
    tilt: "md:-rotate-1",
  },
  {
    src: "/img/instalacion.jpeg",
    alt: "Instalación en progreso con equipo Apex Solar en fachada de vivienda",
    title: "Instalación certificada",
    description:
      "Cuadrillas propias con protocolos de seguridad y pruebas de arranque documentadas. Dejamos tu propiedad igual o mejor que como la encontramos.",
    icon: HardHat,
    tone: "tone-sky",
    sphere: "tone-sky-strong",
    tilt: "md:rotate-1",
  },
  {
    src: "/img/camioneta.jpeg",
    alt: "Unidad de servicios y mantenimiento de Apex Solar",
    title: "Servicio en campo continuo",
    description:
      "Unidades de servicios y mantenimiento cubren tu zona: revisiones periódicas, limpieza de paneles y soporte correctivo sin intermediarios.",
    icon: Truck,
    tone: "tone-mint",
    sphere: "tone-mint-strong",
    tilt: "md:-rotate-1",
  },
];

export default function StickyShowcase() {
  const reduced = useReducedMotion();
  return (
    <section className="relative bg-clay-bg py-20 sm:py-28">
      <div className="relative mx-auto max-w-6xl px-4">
        <Reveal className="text-center">
          <p className="clay-pill tone-sky keep-ink inline-flex items-center gap-2 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-navy-950">
            <span className="live-dot" aria-hidden />
            Nuestro trabajo en campo
          </p>
          <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] text-navy-950 sm:text-5xl">
            <KineticTitle
              text="Lo que incluye tu instalación"
              highlight="instalación"
              highlightClassName="text-solar-gradient"
            />
          </h2>
        </Reveal>

        <div className="mt-14">
          {CARDS.map((card, index) => (
            <div key={card.title} className="sticky mb-10" style={{ top: `${104 + index * 26}px` }}>
              <motion.article
                className={`showcase-card clay ${card.tone} ${card.tilt} grid gap-3 overflow-hidden p-3 md:grid-cols-2`}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 80, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
              >
                <div className="relative min-h-64 overflow-hidden rounded-[24px] md:min-h-80">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="wiggle-host flex flex-col justify-center gap-4 p-5 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className={`clay-sphere ${card.sphere} wiggle grid h-14 w-14 place-items-center`}>
                      <card.icon className="h-6 w-6 text-navy-950" aria-hidden />
                    </span>
                    <span className="font-display text-5xl font-extrabold opacity-20">0{index + 1}</span>
                  </div>
                  <h3 className="text-3xl font-extrabold leading-tight">{card.title}</h3>
                  <p className="text-sm leading-relaxed opacity-80 sm:text-base">{card.description}</p>
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const EDU_CARDS = [
  {
    icon: Sun,
    title: "Captamos la energía del sol",
    description:
      "Los paneles fotovoltaicos instalados en tu techo convierten la luz solar en electricidad durante el día, sin ruido, sin combustible y sin emisiones.",
    tone: "tone-sun",
    sphere: "tone-sun-strong",
  },
  {
    icon: Plug,
    title: "Consumes tu propia energía",
    description:
      "La electricidad generada alimenta directamente tu propiedad. El excedente que no consumes se compensa en tu factura con el esquema de medición neta de tu compañía eléctrica.",
    tone: "tone-coral",
    sphere: "tone-coral-strong",
  },
  {
    icon: Gauge,
    title: "Monitoreas y ahorras",
    description:
      "Un sistema de monitoreo muestra la producción en tiempo real. Con cada ciclo de facturación verás la reducción directa en tu recibo, de hasta el 80 %.",
    tone: "tone-lilac",
    sphere: "tone-lilac-strong",
  },
];

export function EduCards() {
  return (
    <section className="relative overflow-hidden bg-clay-surface py-20 sm:py-28">
      <ClayShapes preset="cool" />
      <div className="relative mx-auto max-w-6xl px-4">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-4xl font-extrabold leading-[1.05] text-navy-950 sm:text-5xl">
            <KineticTitle
              text="¿De qué trata nuestro sistema de paneles solares?"
              highlight="paneles"
              highlightClassName="text-solar-gradient"
            />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">
            Tres conceptos simples explican cómo funciona la instalación de principio a fin.
          </p>
        </Reveal>
        <RevealStagger className="mt-14 grid gap-7 md:grid-cols-3">
          {EDU_CARDS.map((card, index) => (
            <RevealItem key={card.title} as="article" className="h-full">
              <TiltCard className="h-full" max={10}>
                <div className={`clay ${card.tone} wiggle-host relative h-full p-7`}>
                  <span className="font-display absolute right-6 top-5 text-6xl font-extrabold opacity-15">
                    {index + 1}
                  </span>
                  <span className={`clay-sphere ${card.sphere} wiggle grid h-16 w-16 place-items-center`}>
                    <card.icon className="h-7 w-7 text-navy-950" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-2xl font-extrabold leading-tight">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-80">{card.description}</p>
                </div>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
