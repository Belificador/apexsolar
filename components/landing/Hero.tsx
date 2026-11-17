"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ShieldCheck,
  PiggyBank,
  BatteryCharging,
  ArrowRight,
  Sun,
} from "lucide-react";
import AnimatedCounter from "@/components/motion/AnimatedCounter";
import SolarParticles from "@/components/motion/SolarParticles";
import MaskReveal from "@/components/motion/MaskReveal";
import KineticTitle from "@/components/motion/KineticTitle";
import SolarButton from "@/components/motion/SolarButton";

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
        <defs>
          <linearGradient id="solar-gauge-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fcd34d" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r="54" fill="none" stroke="#fde68a" strokeWidth="10" />
        <motion.circle
          cx="64"
          cy="64"
          r="54"
          fill="none"
          stroke="url(#solar-gauge-gradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={
            reduced ? { strokeDashoffset: circumference * (1 - target) } : { strokeDashoffset: circumference }
          }
          whileInView={{ strokeDashoffset: circumference * (1 - target) }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeOut", delay: 0.4 }}
          style={{ filter: "drop-shadow(0 0 5px rgba(245,158,11,0.45))" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl font-bold text-navy-950">
          <AnimatedCounter to={80} suffix="%" />
        </div>
        <p className="text-[10px] text-gray-500">ahorro posible</p>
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
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#fffef9_0%,#fffaeb_45%,#fef3c7_100%)] text-navy-950">
      <div aria-hidden className="sun-rays opacity-70" />
      <div
        aria-hidden
        className="sun-orb pointer-events-none absolute -top-48 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(252,211,77,0.55),rgba(251,146,60,0.18)_45%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-solar-400/25 via-solar-300/10 to-transparent"
      />
      <SolarParticles />

      <div className="relative mx-auto max-w-5xl px-4 py-16 text-center">
        <motion.span
          {...fadeUp(0)}
          className="mb-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-solar-500/30 bg-white/80 px-4 py-1.5 text-xs font-medium shadow-sm shadow-solar-500/10 backdrop-blur"
        >
          <Sun className="h-3.5 w-3.5 text-solar-400" aria-hidden />
          <span className="text-solar-600">Pre-evaluación gratuita</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-solar-500/70" />
          <span className="text-gray-600">Respuesta del equipo operativo</span>
        </motion.span>

        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          <KineticTitle text="Reduce tu factura eléctrica hasta un" delay={0.15} />{" "}
          <KineticTitle
            text="80 %"
            highlight="80"
            highlightClassName="text-solar-gradient"
            delay={0.3}
          />{" "}
          <KineticTitle text="con energía solar" delay={0.4} />
        </h1>

        <motion.p {...fadeUp(0.45)} className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
          Un sistema de paneles solares convierte la radiación del sol en electricidad
          para tu propiedad: consume lo que genera, exporta el excedente y respalda tu
          operación con 25 años de garantía de rendimiento según fabricante.
        </motion.p>

        <motion.ul
          {...fadeUp(0.6)}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-gray-700"
        >
          {CLAIMS.map((claim) => (
            <li key={claim.text} className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-sm shadow-solar-500/15 ring-1 ring-solar-500/25">
                <claim.icon className="h-3.5 w-3.5 text-solar-600" aria-hidden />
              </span>
              {claim.text}
            </li>
          ))}
        </motion.ul>

        <motion.div {...fadeUp(0.75)}>
          <SolarButton href="#cotizador" size="lg" className="mt-8">
            Iniciar pre-evaluación gratuita
            <ArrowRight className="h-4 w-4" aria-hidden />
          </SolarButton>
        </motion.div>

        <motion.div {...fadeUp(0.9)} className="mx-auto mt-14 max-w-4xl">
          <div className="rounded-3xl bg-white/70 p-1.5 shadow-xl shadow-solar-500/10 ring-1 ring-solar-500/25">
            <MaskReveal
              src="/img/instalaciontecho.jpeg"
              alt="Técnicos de Apex Solar instalando paneles solares en un techo"
              className="aspect-[16/8] w-full rounded-[1.25rem] border border-white shadow-xl"
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>
        </motion.div>

        <div className="mx-auto mt-6 grid max-w-4xl gap-5 text-left md:grid-cols-2">
          <motion.div
            {...fadeUp(1.05)}
            className="solar-card-lift flex items-center gap-4 rounded-2xl border border-solar-500/20 bg-white/90 p-5 shadow-sm shadow-solar-500/5"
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
            className="solar-card-lift rounded-2xl border border-solar-500/20 bg-white/90 p-5 text-gray-700 shadow-sm shadow-solar-500/5"
          >
            <h2 className="flex items-center gap-2 text-sm font-semibold text-navy-950">
              <span className="h-1.5 w-1.5 rounded-full bg-solar-400 shadow-[0_0_8px_2px_rgba(251,191,36,0.5)]" />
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
