"use client";

import { useState } from "react";
import { HelpCircle, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Reveal, { RevealItem, RevealStagger } from "@/components/motion/Reveal";
import ClayShapes from "@/components/motion/ClayShapes";
import ClaySun from "@/components/motion/ClaySun";

const FAQ_ITEMS = [
  {
    question: "¿La pre-evaluación tiene algún costo?",
    answer:
      "No. La pre-evaluación y la visita técnica son gratuitas y sin compromiso. Solo decides si firmas cuando recibas la propuesta cerrada con la proyección de ahorro.",
  },
  {
    question: "¿Cuánto puedo ahorrar realmente en mi factura?",
    answer:
      "Depende de tu consumo y del tamaño del sistema instalado. En instalaciones residenciales y comerciales bien dimensionadas, la reducción típica llega hasta el 80 % del cargo de electricidad.",
  },
  {
    question: "¿Qué pasa si el sol no sale o hay un apagón?",
    answer:
      "De día, tu propiedad sigue conectada a la red eléctrica y consume de ella cuando la producción no alcanza. Con la opción de respaldo energético (baterías), tus cargas esenciales siguen alimentadas durante interrupciones.",
  },
  {
    question: "¿Cuánto tarda la instalación y qué garantía tiene?",
    answer:
      "Una instalación residencial típica se completa en 1 a 3 días de trabajo en sitio. Los paneles cuentan con garantía de rendimiento de 25 años según fabricante, además de garantía de instalación por nuestro equipo técnico.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();
  return (
    <section id="preguntas" className="relative overflow-hidden bg-clay-bg py-20 sm:py-28">
      <ClayShapes preset="corner" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="text-center lg:text-left">
          <p className="clay-pill tone-mint keep-ink inline-flex items-center gap-2 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-navy-950">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden />
            Resolvemos tus dudas
          </p>
          <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] text-navy-950 sm:text-5xl">
            Preguntas <span className="text-solar-gradient">frecuentes</span>
          </h2>
          <p className="mt-4 text-slate-600">
            Lo que más nos preguntan antes de dar el salto a la energía solar.
          </p>
          <div className="float-b mx-auto mt-10 hidden w-44 lg:mx-0 lg:block">
            <ClaySun />
          </div>
        </Reveal>

        <RevealStagger className="space-y-4" stagger={0.1}>
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <RevealItem key={item.question}>
                <div
                  className={`clay ${isOpen ? "tone-sun" : "tone-cream"} overflow-hidden rounded-[28px] transition-[background] duration-300`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="option-tap flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base font-bold sm:text-lg">{item.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 135 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className={`clay-sphere ${isOpen ? "tone-ink" : "tone-sun-strong"} grid h-10 w-10 shrink-0 place-items-center`}
                    >
                      <Plus className={`h-5 w-5 ${isOpen ? "text-white" : "text-navy-950"}`} aria-hidden />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="answer"
                        initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed opacity-85">{item.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
