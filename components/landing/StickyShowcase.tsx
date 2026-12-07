"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Sun, Plug, Gauge } from "lucide-react";
import Reveal, { RevealStagger, RevealItem } from "@/components/motion/Reveal";
import KineticTitle from "@/components/motion/KineticTitle";

const CARDS = [
  {
    src: "/img/kitapex.jpeg",
    alt: "Kit completo Apex Solar: paneles, inversor híbrido, batería de litio y cableado",
    title: "Equipos de grado comercial",
    description:
      "Paneles de alta eficiencia, inversor híbrido y batería de litio con monitoreo en tiempo real. Cada componente viene etiquetado, certificado y con garantía de fabricante.",
  },
  {
    src: "/img/instalacion.jpeg",
    alt: "Instalación en progreso con equipo Apex Solar en fachada de vivienda",
    title: "Instalación certificada",
    description:
      "Cuadrillas propias con protocolos de seguridad y pruebas de arranque documentadas. Dejamos tu propiedad igual o mejor que como la encontramos.",
  },
  {
    src: "/img/camioneta.jpeg",
    alt: "Unidad de servicios y mantenimiento de Apex Solar",
    title: "Servicio en campo continuo",
    description:
      "Unidades de servicios y mantenimiento cubren tu zona: revisiones periódicas, limpieza de paneles y soporte correctivo sin intermediarios.",
  },
];

export default function StickyShowcase() {
  const reduced = useReducedMotion();
  return (
    <section className="bg-clay-bg py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-center text-sm font-medium tracking-wide text-solar-600 uppercase">
            Nuestro trabajo en campo
          </p>
          <h2 className="mt-2 text-center text-3xl font-bold text-navy-950 sm:text-4xl">
            <KineticTitle
              text="Lo que incluye tu instalación"
              highlight="instalación"
              highlightClassName="text-solar-gradient"
            />
          </h2>
        </Reveal>

        <div className="mt-12">
          {CARDS.map((card, index) => (
            <div
              key={card.title}
              className="sticky mb-8"
              style={{ top: `${88 + index * 24}px` }}
            >
              <motion.article
                className="showcase-card solar-card-lift grid overflow-hidden rounded-[28px] border border-white/70 bg-clay-surface shadow-[18px_18px_50px_rgba(166,150,130,0.24),-18px_-18px_50px_rgba(255,255,255,0.82)] md:grid-cols-2"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <div className="relative min-h-64 md:min-h-80">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center gap-3 p-8">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-solar-gradient font-bold text-navy-950 shadow-[0_8px_18px_-8px_rgba(249,115,22,0.7)]">
                    {index + 1}
                  </span>
                  <h3 className="text-2xl font-bold text-navy-950">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-700">{card.description}</p>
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
  },
  {
    icon: Plug,
    title: "Consumes tu propia energía",
    description:
      "La electricidad generada alimenta directamente tu propiedad. El excedente que no consumes se compensa en tu factura con el esquema de medición neta de tu compañía eléctrica.",
  },
  {
    icon: Gauge,
    title: "Monitoreas y ahorras",
    description:
      "Un sistema de monitoreo muestra la producción en tiempo real. Con cada ciclo de facturación verás la reducción directa en tu recibo, de hasta el 80 %.",
  },
];

export function EduCards() {
  const reduced = useReducedMotion();
  return (
    <section className="bg-clay-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-navy-950">
            <KineticTitle text="¿De qué trata nuestro sistema de paneles solares?" highlight="paneles" />
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-gray-500">
            Tres conceptos simples explican cómo funciona la instalación de principio a fin.
          </p>
        </Reveal>
        <RevealStagger className="mt-10 grid gap-6 md:grid-cols-3">
          {EDU_CARDS.map((card) => (
            <RevealItem key={card.title} as="article">
              <motion.div
                className="clay-card-soft h-full p-6 transition-transform hover:-translate-y-1"
                whileHover={reduced ? {} : { y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <span className="clay-inset inline-flex h-11 w-11 items-center justify-center rounded-2xl">
                  <card.icon className="h-6 w-6 text-solar-600" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy-950">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">{card.description}</p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
