"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Reveal from "@/components/motion/Reveal";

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
      "Una instalación residencial típica se completa en 1 a 3 días de trabajo en sitio. Los paneles cuentan con garantía de rendimiento de 25 años según fabricante, además de garantía de instalación por nuestra equipo técnico.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();
  return (
    <section id="preguntas" className="bg-[#f7f1e8] py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-navy-950">Preguntas frecuentes</h2>
          <span
            aria-hidden
            className="mx-auto mt-3 block h-1 w-20 rounded-full bg-solar-gradient"
          />
        </Reveal>
        <Reveal className="clay-card mt-10 divide-y divide-clay-shadow/15 overflow-hidden" delay={0.15}>
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="option-tap flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition hover:bg-solar-500/5"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-navy-950">{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 text-gray-500"
                  >
                    <ChevronDown className="h-5 w-5" aria-hidden />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="answer"
                      initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-gray-700">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
