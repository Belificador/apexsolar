import { ShieldCheck, PiggyBank, BatteryCharging, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-navy-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-3 inline-flex rounded-full bg-navy-800 px-3 py-1 text-xs font-medium text-solar-400">
            Pre-evaluación gratuita · Respuesta del equipo operativo
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Reduce tu factura eléctrica hasta un{" "}
            <span className="text-solar-500">80 %</span> con energía solar
          </h1>
          <p className="mt-4 text-lg text-gray-300">
            Un sistema de paneles solares convierte la radiación del sol en electricidad
            para tu propiedad: consume lo que genera, exporta el excedente y respalda tu
            operación con 25 años de garantía de rendimiento según fabricante.
          </p>
          <ul className="mt-6 space-y-3 text-gray-200">
            <li className="flex items-start gap-3">
              <PiggyBank className="mt-0.5 h-5 w-5 shrink-0 text-solar-500" aria-hidden />
              Ahorro de hasta el 80 % en tu recibo de electricidad cada mes.
            </li>
            <li className="flex items-start gap-3">
              <BatteryCharging className="mt-0.5 h-5 w-5 shrink-0 text-solar-500" aria-hidden />
              Respaldo energético para tu casa o negocio durante interrupciones.
            </li>
            <li className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-solar-500" aria-hidden />
              25 años de garantía de rendimiento según fabricante.
            </li>
          </ul>
          <a
            href="#cotizador"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-solar-500 px-6 py-3 font-semibold text-navy-950 transition hover:bg-solar-400"
          >
            Iniciar pre-evaluación gratuita
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
        <div className="rounded-2xl border border-navy-800 bg-navy-900 p-6 text-gray-200">
          <h2 className="text-lg font-semibold text-white">
            ¿Por qué es obligatoria la pre-evaluación?
          </h2>
          <p className="mt-3 text-sm leading-relaxed">
            Por el volumen de solicitudes recibidas, nuestro equipo operativo asigna
            los cupos técnicos por zona y semana. La pre-evaluación nos permite filtrar
            cada solicitud por lugar, presupuesto y fecha deseada antes de contactarte,
            de modo que solo agendamos visitas donde existe viabilidad técnica real.
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Al completar los 4 pasos, tu solicitud entra a la cola del equipo con una
            prioridad calculada automáticamente. Si tu perfil encaja, recibirás contacto
            en menos de 24 horas hábiles.
          </p>
        </div>
      </div>
    </section>
  );
}
