"use client";

import type { PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  ArrowRight,
  BatteryCharging,
  PiggyBank,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Sun,
  Wallet,
} from "lucide-react";
import AnimatedCounter from "@/components/motion/AnimatedCounter";
import MaskReveal from "@/components/motion/MaskReveal";
import KineticTitle from "@/components/motion/KineticTitle";
import ClaySun from "@/components/motion/ClaySun";
import ClayShapes from "@/components/motion/ClayShapes";
import TiltCard from "@/components/motion/TiltCard";
import Magnetic from "@/components/motion/Magnetic";
import { ClayBadge, ClayLink } from "@/components/ui/clay";

const CLAIMS = [
  { icon: PiggyBank, text: "Hasta 80 % de ahorro", tone: "tone-sun-strong" },
  { icon: BatteryCharging, text: "Respaldo energético", tone: "tone-mint-strong" },
  { icon: ShieldCheck, text: "25 años de garantía", tone: "tone-lilac-strong" },
];

function SavingsGauge() {
  const reduced = useReducedMotion();
  const circumference = 2 * Math.PI * 54;
  const target = 0.8;
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="clay-gauge-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffe066" />
            <stop offset="55%" stopColor="#ffb81c" />
            <stop offset="100%" stopColor="#ff7a45" />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r="54" fill="none" stroke="currentColor" strokeWidth="14" className="text-clay-surface-2" />
        <motion.circle
          cx="64"
          cy="64"
          r="54"
          fill="none"
          stroke="url(#clay-gauge-gradient)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={
            reduced ? { strokeDashoffset: circumference * (1 - target) } : { strokeDashoffset: circumference }
          }
          whileInView={{ strokeDashoffset: circumference * (1 - target) }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeOut", delay: 0.6 }}
          style={{ filter: "drop-shadow(0 2px 4px rgba(245,140,0,0.45))" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display text-xl font-extrabold text-navy-950">
          <AnimatedCounter to={80} suffix="%" />
        </div>
        <p className="text-[9px] font-semibold text-slate-500">ahorro posible</p>
      </div>
    </div>
  );
}

function RotatingStamp() {
  return (
    <div className="relative grid h-28 w-28 place-items-center">
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="stamp-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-navy-950 text-[11.5px] font-extrabold uppercase tracking-[0.18em]">
          <textPath href="#stamp-circle">Visita técnica sin costo • Sin compromiso •</textPath>
        </text>
      </svg>
      <span className="clay-sphere tone-sun-strong grid h-14 w-14 place-items-center">
        <Sun className="h-6 w-6 text-navy-950" aria-hidden />
      </span>
    </div>
  );
}

function useLayer(sx: MotionValue<number>, sy: MotionValue<number>, depth: number) {
  return {
    x: useTransform(sx, (value) => value * depth),
    y: useTransform(sy, (value) => value * depth),
  };
}

export default function Hero() {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const layerBack = useLayer(sx, sy, -14);
  const layerMid = useLayer(sx, sy, 22);
  const layerFront = useLayer(sx, sy, 38);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  const fadeUp = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  });

  const popIn = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -10 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
    transition: { type: "spring" as const, stiffness: 260, damping: 14, delay },
  });

  return (
    <section
      onPointerMove={onPointerMove}
      className="hero-surface relative overflow-hidden bg-clay-bg text-navy-950"
    >
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <ClayShapes preset="hero" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-10 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.div {...fadeUp(0)} className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <ClayBadge tone="solar">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Pre-evaluación gratuita
            </ClayBadge>
            <ClayBadge tone="sky">
              <Wallet className="h-3.5 w-3.5" aria-hidden />
              Cashea: inicial + 3 cuotas sin interés
            </ClayBadge>
          </motion.div>

          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[0.98] sm:text-6xl lg:text-[4.4rem]">
            <KineticTitle text="Reduce tu factura eléctrica hasta un" delay={0.1} />{" "}
            <motion.span {...popIn(0.55)} className="inline-block align-middle">
              <span className="clay-pill tone-sun-strong keep-ink wobble inline-block px-4 py-1 text-navy-950 sm:px-5">
                80 %
              </span>
            </motion.span>{" "}
            <KineticTitle
              text="con energía solar"
              delay={0.4}
              highlight="solar"
              highlightClassName="text-solar-gradient"
            />
          </h1>

          <motion.p
            {...fadeUp(0.5)}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0"
          >
            Diseñamos e instalamos sistemas fotovoltaicos para tu casa, comercio o industria.
            Empieza con una pre-evaluación sin costo y recibe una proyección clara de ahorro,
            respaldo y retorno de inversión.
          </motion.p>

          <motion.div
            {...fadeUp(0.62)}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <Magnetic className="w-full sm:w-auto">
              <ClayLink href="#sistema" variant="primary" size="lg" className="jelly w-full sm:w-auto">
                Calcular mi ahorro
                <ArrowRight className="h-5 w-5" aria-hidden />
              </ClayLink>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <ClayLink href="#proceso" variant="ghost" size="lg" className="jelly w-full sm:w-auto">
                <PlayCircle className="h-5 w-5 text-solar-600" aria-hidden />
                Ver cómo funciona
              </ClayLink>
            </Magnetic>
          </motion.div>

          <motion.ul
            {...fadeUp(0.75)}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            {CLAIMS.map((claim) => (
              <li
                key={claim.text}
                className="clay-pill wiggle-host flex items-center gap-2.5 py-1.5 pl-1.5 pr-4 text-sm font-bold text-slate-700"
              >
                <span className={`clay-sphere ${claim.tone} wiggle grid h-8 w-8 place-items-center`}>
                  <claim.icon className="h-4 w-4 text-navy-950" aria-hidden />
                </span>
                {claim.text}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Scene */}
        <motion.div {...fadeUp(0.3)} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div style={layerBack} className="absolute -right-6 -top-14 z-20 w-36 sm:-right-10 sm:w-48">
            <ClaySun />
          </motion.div>

          <TiltCard className="relative z-10">
            <div className="clay rotate-[2deg] p-3">
              <MaskReveal
                src="/img/instalaciontecho.jpeg"
                alt="Técnicos de Apex Solar instalando paneles solares en un techo"
                className="solar-panel-scan aspect-[4/5] w-full rounded-[24px] sm:aspect-[5/5]"
                priority
                sizes="(max-width: 1024px) 90vw, 520px"
              >
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(23,21,59,0.7)_100%)]" />
                <div className="absolute bottom-4 right-4 hidden max-w-[46%] text-right text-white sm:block">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-solar-300">
                    Instalación real
                  </p>
                  <p className="font-display mt-0.5 text-lg font-bold leading-tight">
                    Estructura, paneles y puesta en marcha
                  </p>
                </div>
              </MaskReveal>
            </div>
          </TiltCard>

          {/* Floating chips */}
          <motion.div style={layerMid} className="absolute -left-4 top-10 z-20 sm:-left-12">
            <motion.div {...popIn(0.9)} className="clay tone-mint keep-ink float-a flex items-center gap-3 rounded-[22px] px-4 py-3">
              <span className="clay-sphere tone-mint-strong grid h-10 w-10 place-items-center">
                <PiggyBank className="h-5 w-5 text-navy-950" aria-hidden />
              </span>
              <span className="text-left">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600">Ahorro</span>
                <span className="font-display block text-lg font-extrabold leading-none text-navy-950">hasta 80 %</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div style={layerFront} className="absolute -right-3 top-[46%] z-20 hidden sm:block sm:-right-10">
            <motion.div {...popIn(1.05)} className="clay tone-sky keep-ink float-b flex items-center gap-2.5 rounded-[22px] px-4 py-3">
              <span className="live-dot" aria-hidden />
              <span className="text-sm font-extrabold text-navy-950">Monitoreo incluido</span>
            </motion.div>
          </motion.div>

          <motion.div style={layerFront} className="absolute -bottom-10 -left-3 z-20 sm:-left-14">
            <motion.div {...popIn(1.2)} className="clay float-c flex items-center gap-3 rounded-[26px] p-3 pr-5">
              <SavingsGauge />
              <p className="max-w-[9rem] text-left text-[11px] font-semibold leading-snug text-slate-600">
                Reducción típica en instalaciones bien dimensionadas.
              </p>
            </motion.div>
          </motion.div>

          <motion.div style={layerMid} className="absolute -left-14 top-[38%] z-20 hidden sm:block">
            <motion.div {...popIn(1.35)} className="clay rounded-full p-1.5">
              <RotatingStamp />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Why pre-evaluation */}
      <div className="relative mx-auto max-w-6xl px-4 pb-16">
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="clay tone-lilac grid gap-5 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-8"
        >
          <span className="clay-sphere tone-sun-strong mx-auto grid h-16 w-16 place-items-center sm:mx-0">
            <Sun className="h-8 w-8 text-navy-950" aria-hidden />
          </span>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-extrabold sm:text-2xl">¿Por qué empezar con una pre-evaluación?</h2>
            <p className="mt-2 text-sm leading-relaxed opacity-80">
              Asignamos los cupos técnicos por zona y semana. La pre-evaluación nos permite revisar
              consumo, presupuesto y fecha antes de agendar una visita con viabilidad real. Si tu
              perfil encaja, recibirás contacto en menos de 24 horas hábiles.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
