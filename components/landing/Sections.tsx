import { Sun, Plug, Gauge } from "lucide-react";

const CARDS = [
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
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-bold text-navy-950">
          ¿De qué trata nuestro sistema de paneles solares?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-500">
          Tres conceptos simples explican cómo funciona la instalación de principio a fin.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm transition hover:shadow-md"
            >
              <card.icon className="h-8 w-8 text-solar-600" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold text-navy-950">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const steps = [
    "Tu solicitud entra a la cola operativa con fecha, presupuesto y lugar registrados.",
    "El equipo operativo filtra las solicitudes por lugar, presupuesto y fecha deseada para asignar prioridades.",
    "Si tu perfil encaja con los cupos técnicos de tu zona, un asesor te contacta por WhatsApp en menos de 24 horas hábiles.",
    "Se agenda una visita técnica sin costo y recibes una propuesta cerrada antes de cualquier decisión.",
  ];
  return (
    <section className="bg-navy-950 py-16 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-bold">¿Qué pasa tras enviar tu solicitud?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-300">
          Nuestro equipo operativo revisa cada solicitud con filtros de lugar, presupuesto
          y fecha antes de contactarte.
        </p>
        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={index} className="rounded-2xl border border-navy-800 bg-navy-900 p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-solar-500 font-bold text-navy-950">
                {index + 1}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-gray-200">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
