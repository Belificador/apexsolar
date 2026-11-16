"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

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
  return (
    <section id="preguntas" className="bg-gray-50 py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-center text-3xl font-bold text-navy-950">Preguntas frecuentes</h2>
        <div className="mt-10 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-navy-950">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
                {isOpen ? (
                  <p className="px-6 pb-5 text-sm leading-relaxed text-gray-700">{item.answer}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
