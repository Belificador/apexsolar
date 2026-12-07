"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  Sun,
  Wallet,
} from "lucide-react";
import AnimatedCounter from "@/components/motion/AnimatedCounter";
import SolarParticles from "@/components/motion/SolarParticles";
import MaskReveal from "@/components/motion/MaskReveal";
import KineticTitle from "@/components/motion/KineticTitle";
import { ClayBadge, ClayLink } from "@/components/ui/clay";

const CLAIMS = [
  {
    icon: PiggyBank,
    text: "Ahorro de hasta el 80 % en tu recibo",
  },
  {
    icon: BatteryCharging,
    text: "Respaldo energético para tu propiedad",
  },
  {
    icon: ShieldCheck,
    text: "25 años de garantía de rendimiento",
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
          <linearGradient id="clay-gauge-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fcd34d" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r="54" fill="none" stroke="#e9dfd2" strokeWidth="10" />
        <motion.circle
          cx="64"
          cy="64"
          r="54"
          fill="none"
          stroke="url(#clay-gauge-gradient)"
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
        <p className="text-[10px] text-slate-500">ahorro posible</p>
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
    <section className="hero-surface relative overflow-hidden bg-[linear-gradient(180deg,#fffdf9_0%,#fbf7f1_52%,#f4eadc_100%)] text-navy-950">
      <div aria-hidden className="sun-rays opacity-50" />
      <div
        aria-hidden
        className="sun-orb pointer-events-none absolute -top-48 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(252,211,77,0.45),rgba(251,146,60,0.14)_45%,transparent_70%)] blur-2xl"
      />
      <SolarParticles />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div {...fadeUp(0)} className="flex flex-wrap items-center justify-center gap-2">
            <ClayBadge tone="solar">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Pre-evaluación gratuita
            </ClayBadge>
            <ClayBadge>
              <Wallet className="h-3.5 w-3.5" aria-hidden />
              Cashea: inicial + 3 cuotas sin interés
            </ClayBadge>
          </motion.div>

          <h1 className="mt-5 text-4xl font-bold leading-[1.06] sm:text-5xl lg:text-6xl">
            <KineticTitle text="Reduce tu factura eléctrica hasta un" delay={0.1} />{" "}
            <KineticTitle
              text="80 %"
              highlight="80"
              highlightClassName="text-solar-gradient"
              delay={0.25}
            />{" "}
            <KineticTitle text="con energía solar" delay={0.35} />
          </h1>

          <motion.p {...fadeUp(0.42)} className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Diseñamos e instalamos sistemas fotovoltaicos para tu casa, comercio o industria.
            Empieza con una pre-evaluación sin costo y recibe una proyección clara de ahorro,
            respaldo y retorno de inversión.
          </motion.p>

          <motion.ul
            {...fadeUp(0.55)}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-700"
          >
            {CLAIMS.map((claim) => (
              <li key={claim.text} className="flex items-center gap-2">
                <span className="clay-card-soft grid h-7 w-7 place-items-center rounded-full p-1.5">
                  <claim.icon className="h-3.5 w-3.5 text-solar-600" aria-hidden />
                </span>
                {claim.text}
              </li>
            ))}
          </motion.ul>

          <motion.div {...fadeUp(0.68)} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ClayLink href="#sistema" variant="primary" size="lg" className="w-full sm:w-auto">
              Calcular mi ahorro
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ClayLink>
            <ClayLink href="#proceso" variant="ghost" size="lg" className="w-full sm:w-auto">
              Ver cómo funciona
            </ClayLink>
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.82)} className="mx-auto mt-12 max-w-5xl">
          <div className="clay-card p-2 sm:p-3">
            <div className="relative overflow-hidden rounded-[22px]">
              <MaskReveal
                src="/img/instalaciontecho.jpeg"
                alt="Técnicos de Apex Solar instalando paneles solares en un techo"
                className="solar-panel-scan aspect-[16/8] w-full rounded-[22px] border border-white/60"
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
              >
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.02)_0%,rgba(15,23,42,0.12)_62%,rgba(15,23,42,0.62)_100%)]" />
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3">
                  <div className="rounded-2xl bg-navy-950/70 px-3.5 py-2.5 text-white backdrop-blur-md ring-1 ring-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-solar-300">
                      Instalación real
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">Estructura, paneles y puesta en marcha</p>
                  </div>
                  <ClayBadge tone="green" className="bg-save-500/20 text-green-100 ring-1 ring-white/15">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                    Monitoreo incluido
                  </ClayBadge>
                </div>
              </MaskReveal>
            </div>
          </div>
        </motion.div>

        <div className="mx-auto mt-6 grid max-w-5xl gap-5 text-left md:grid-cols-2">
          <motion.div
            {...fadeUp(1.0)}
            className="clay-card-soft flex items-center gap-4 p-5"
          >
            <SavingsGauge />
            <p className="text-xs leading-relaxed text-slate-500">
              Reducción típica del cargo de electricidad en instalaciones bien dimensionadas.
              Solicita tu pre-evaluación y recibe la proyección de ahorro para tu propiedad.
            </p>
          </motion.div>
          <motion.div
            {...fadeUp(1.1)}
            className="clay-card-soft p-5 text-slate-600"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy-950">
              <Sun className="h-4 w-4 text-solar-600" aria-hidden />
              ¿Por qué empezar con una pre-evaluación?
            </h2>
            <p className="mt-2 text-xs leading-relaxed">
              Asignamos los cupos técnicos por zona y semana. La pre-evaluación nos permite revisar
              consumo, presupuesto y fecha antes de agendar una visita con viabilidad real.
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
