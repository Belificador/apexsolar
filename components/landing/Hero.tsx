"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ShieldCheck,
  PiggyBank,
  BatteryCharging,
  ArrowRight,
} from "lucide-react";
import AnimatedCounter from "@/components/motion/AnimatedCounter";
import SolarParticles from "@/components/motion/SolarParticles";
import MaskReveal from "@/components/motion/MaskReveal";
import KineticTitle from "@/components/motion/KineticTitle";

const CLAIMS = [
  {
    icon: PiggyBank,
    text: "Ahorro de hasta el 80 % en tu recibo cada mes",
  },
  {
    icon: BatteryCharging,
    text: "Respaldo energético para tu propiedad",
  },
  {
    icon: ShieldCheck,
    text: "25 años de garantía según fabricante",
  },
];

function SavingsGauge() {
  const reduced = useReducedMotion();
  const circumference = 2 * Math.PI * 54;
  const target = 0.8;
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
        <circle cx="64" cy="64" r="54" fill="none" stroke="#1e293b" strokeWidth="10" />
        <motion.circle
          cx="64"
          cy="64"
          r="54"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={
            reduced ? { strokeDashoffset: circumference * (1 - target) } : { strokeDashoffset: circumference }
          }
          whileInView={{ strokeDashoffset: circumference * (1 - target) }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeOut", delay: 0.4 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl font-bold text-white">
          <AnimatedCounter to={80} suffix="%" />
        </div>
        <p className="text-[10px] text-gray-400">ahorro posible</p>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  });

  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <SolarParticles />
      <motion.div
        aria-hidden
        className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-solar-500/10 blur-3xl"
        animate={reduced ? {} : { scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-5xl px-4 py-16 text-center">
        <motion.span
          {...fadeUp(0)}
          className="mb-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-navy-800 px-4 py-1.5 text-xs font-medium"
        >
          <span className="text-solar-400">Pre-evaluación gratuita</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-solar-500/70" />
          <span className="text-gray-300">Respuesta del equipo operativo</span>
        </motion.span>

        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          <KineticTitle text="Reduce tu factura eléctrica hasta un" delay={0.15} />{" "}
          <KineticTitle text="80 %" highlight="80 %" delay={0.3} className="text-solar-500" />{" "}
          <KineticTitle text="con energía solar" delay={0.4} />
        </h1>

        <motion.p {...fadeUp(0.45)} className="mx-auto mt-5 max-w-2xl text-lg text-gray-300">
          Un sistema de paneles solares convierte la radiación del sol en electricidad
          para tu propiedad: consume lo que genera, exporta el excedente y respalda tu
          operación con 25 años de garantía de rendimiento según fabricante.
        </motion.p>

        <motion.ul
          {...fadeUp(0.6)}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-gray-200"
        >
          {CLAIMS.map((claim) => (
            <li key={claim.text} className="flex items-center gap-2">
              <claim.icon className="h-4 w-4 shrink-0 text-solar-500" aria-hidden />
              {claim.text}
            </li>
          ))}
        </motion.ul>

        <motion.div {...fadeUp(0.75)}>
          <motion.a
            href="#cotizador"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-solar-500 px-7 py-3.5 font-semibold text-navy-950 shadow-lg shadow-solar-500/20"
            whileHover={reduced ? {} : { scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            Iniciar pre-evaluación gratuita
            <ArrowRight className="h-4 w-4" aria-hidden />
          </motion.a>
        </motion.div>

        <motion.div
          {...fadeUp(0.9)}
          className="mx-auto mt-14 max-w-4xl"
        >
          <MaskReveal
            src="/img/instalaciontecho.jpeg"
            alt="Técnicos de Apex Solar instalando paneles solares en un techo"
            className="aspect-[16/8] w-full rounded-3xl border border-navy-800 shadow-2xl"
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </motion.div>

        <div className="mx-auto mt-6 grid max-w-4xl gap-5 text-left md:grid-cols-2">
          <motion.div
            {...fadeUp(1.05)}
            className="flex items-center gap-4 rounded-2xl border border-navy-800 bg-navy-900 p-5"
          >
            <SavingsGauge />
            <p className="text-xs leading-relaxed text-gray-400">
              Reducción típica del cargo de electricidad en instalaciones bien
              dimensionadas. Solicita tu pre-evaluación y recibe la proyección de
              ahorro exacta para tu propiedad.
            </p>
          </motion.div>
          <motion.div
            {...fadeUp(1.15)}
            className="rounded-2xl border border-navy-800 bg-navy-900 p-5 text-gray-200"
          >
            <h2 className="text-sm font-semibold text-white">
              ¿Por qué es obligatoria la pre-evaluación?
            </h2>
            <p className="mt-2 text-xs leading-relaxed">
              Por el volumen de solicitudes, asignamos los cupos técnicos por zona y
              semana. La pre-evaluación nos permite filtrar por lugar, presupuesto y
              fecha antes de contactarte, de modo que solo agendamos visitas con
              viabilidad técnica real.
            </p>
            <p className="mt-2 text-xs leading-relaxed">
              Si tu perfil encaja, recibirás contacto en menos de 24 horas hábiles.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
