"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { CalendarCheck, ClipboardList, Clock, Filter, MapPin, MessageCircle, PiggyBank, ShieldCheck } from "lucide-react";
import Reveal, { RevealStagger, RevealItem } from "@/components/motion/Reveal";
import KineticTitle from "@/components/motion/KineticTitle";
import MaskReveal from "@/components/motion/MaskReveal";
import AnimatedCounter from "@/components/motion/AnimatedCounter";
import ClayShapes from "@/components/motion/ClayShapes";
import TiltCard from "@/components/motion/TiltCard";

const STEPS = [
  {
    icon: ClipboardList,
    tone: "tone-sun",
    sphere: "tone-sun-strong",
    text: "Tu solicitud entra a la cola operativa con fecha, presupuesto y lugar registrados.",
  },
  {
    icon: Filter,
    tone: "tone-sky",
    sphere: "tone-sky-strong",
    text: "El equipo operativo filtra las solicitudes por lugar, presupuesto y fecha deseada para asignar prioridades.",
  },
  {
    icon: MessageCircle,
    tone: "tone-mint",
    sphere: "tone-mint-strong",
    text: "Si tu perfil encaja con los cupos técnicos de tu zona, un asesor te contacta por WhatsApp en menos de 24 horas hábiles.",
  },
  {
    icon: CalendarCheck,
    tone: "tone-lilac",
    sphere: "tone-lilac-strong",
    text: "Se agenda una visita técnica sin costo y recibes una propuesta cerrada antes de cualquier decisión.",
  },
];

const STATS = [
  { icon: PiggyBank, to: 80, suffix: " %", label: "de ahorro posible en tu recibo", tone: "tone-sun", sphere: "tone-sun-strong", rotate: "-rotate-2" },
  { icon: ShieldCheck, to: 25, suffix: " años", label: "de garantía de rendimiento", tone: "tone-lilac", sphere: "tone-lilac-strong", rotate: "rotate-1" },
  { icon: Clock, to: 24, prefix: "< ", suffix: " h", label: "para el primer contacto", tone: "tone-mint", sphere: "tone-mint-strong", rotate: "-rotate-1" },
  { icon: MapPin, to: 3, suffix: " sedes", label: "Caracas, Valencia y Maracaibo", tone: "tone-sky", sphere: "tone-sky-strong", rotate: "rotate-2" },
];

export function ImpactStats() {
  const reduced = useReducedMotion();
  return (
    <section className="relative px-4 py-14 sm:py-16">
      <RevealStagger className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4" stagger={0.12}>
        {STATS.map((stat) => (
          <RevealItem key={stat.label}>
            <motion.div
              className={`clay ${stat.tone} wiggle-host ${stat.rotate} h-full p-5 sm:p-6`}
              whileHover={reduced ? undefined : { rotate: 0, scale: 1.04, y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
            >
              <span className={`clay-sphere ${stat.sphere} wiggle grid h-11 w-11 place-items-center`}>
                <stat.icon className="h-5 w-5 text-navy-950" aria-hidden />
              </span>
              <p className="font-display mt-4 text-3xl font-extrabold leading-none sm:text-4xl">
                <AnimatedCounter to={stat.to} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-xs font-semibold leading-snug opacity-75 sm:text-sm">{stat.label}</p>
            </motion.div>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}

function Connector({ progress, index, total }: { progress: MotionValue<number>; index: number; total: number }) {
  const scaleY = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <span aria-hidden className="absolute left-[28px] top-[72px] h-[calc(100%-48px)] w-3">
      <span className="clay-inset absolute inset-0 rounded-full" />
      <motion.span
        style={{ scaleY }}
        className="bg-solar-gradient absolute inset-x-0.5 inset-y-0.5 origin-top rounded-full shadow-[0_0_12px_rgba(255,184,28,0.7)]"
      />
    </span>
  );
}

export function ProcessSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="proceso" className="relative overflow-hidden bg-clay-surface py-20 text-navy-950 sm:py-28">
      <ClayShapes preset="warm" />
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="clay-pill tone-coral keep-ink inline-flex items-center gap-2 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-navy-950">
              <span className="live-dot" aria-hidden />
              Operación transparente
            </p>
            <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl">
              <KineticTitle
                text="¿Qué pasa tras enviar tu solicitud?"
                highlight="solicitud"
                highlightClassName="text-solar-gradient"
              />
            </h2>
            <p className="mt-4 max-w-xl text-slate-600">
              Nuestro equipo operativo revisa cada solicitud con filtros de lugar,
              presupuesto y fecha antes de contactarte.
            </p>
            <TiltCard className="mt-10">
              <div className="clay -rotate-2 p-3">
                <MaskReveal
                  src="/img/serviciotecnico.jpeg"
                  alt="Especialista operativo de Apex Solar gestionando solicitudes de clientes"
                  className="aspect-[4/3] w-full rounded-[24px]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </TiltCard>
          </Reveal>

          <div ref={listRef} className="relative">
            <RevealStagger className="relative space-y-6" stagger={0.15}>
              {STEPS.map((step, index) => (
                <RevealItem key={index}>
                  <div className="wiggle-host relative flex items-start gap-5">
                    {index < STEPS.length - 1 ? (
                      <Connector progress={progress} index={index} total={STEPS.length - 1} />
                    ) : null}
                    <span className={`clay-sphere ${step.sphere} wiggle relative z-10 grid h-[68px] w-[68px] shrink-0 place-items-center`}>
                      <step.icon className="h-6 w-6 text-navy-950" aria-hidden />
                      <span className="clay-sphere tone-ink absolute -right-1 -top-1 grid h-6 w-6 place-items-center text-[11px] font-extrabold text-white">
                        {index + 1}
                      </span>
                    </span>
                    <motion.div
                      className={`clay ${step.tone} flex-1 rounded-[26px] p-5`}
                      whileHover={{ x: 6, rotate: -0.6 }}
                      transition={{ type: "spring", stiffness: 300, damping: 16 }}
                    >
                      <p className="text-sm font-semibold leading-relaxed">{step.text}</p>
                    </motion.div>
                  </div>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </div>
      </div>
    </section>
  );
}
