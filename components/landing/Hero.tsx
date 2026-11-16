"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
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
    text: "Ahorro de hasta el 80 % en tu recibo de electricidad cada mes.",
  },
  {
    icon: BatteryCharging,
    text: "Respaldo energético para tu casa o negocio durante interrupciones.",
  },
  {
    icon: ShieldCheck,
    text: "25 años de garantía de rendimiento según fabricante.",
  },
];

function SavingsGauge() {
  const reduced = useReducedMotion();
  const circumference = 2 * Math.PI * 54;
  const target = 0.8;
  return (
    <div className="relative mx-auto h-36 w-36 shrink-0">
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
        <div className="text-3xl font-bold text-white">
          <AnimatedCounter to={80} suffix="%" />
        </div>
        <p className="text-xs text-gray-400">ahorro posible</p>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90]);
  const particlesY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 140]);

  const fadeUp = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-navy-950 text-white">
      <motion.div className="absolute inset-0" style={{ y: particlesY }}>
        <SolarParticles />
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-solar-500/10 blur-3xl"
        animate={reduced ? {} : { scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <motion.p
            {...fadeUp(0)}
            className="mb-3 inline-flex rounded-full bg-navy-800 px-3 py-1 text-xs font-medium text-solar-400"
          >
            Pre-evaluación gratuita · Respuesta del equipo operativo
          </motion.p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            <KineticTitle text="Reduce tu factura eléctrica hasta un" delay={0.15} />{" "}
            <KineticTitle text="80 %" highlight="80 %" delay={0.4} className="text-solar-500" />{" "}
            <KineticTitle text="con energía solar" delay={0.5} />
          </h1>
          <motion.p {...fadeUp(0.6)} className="mt-4 text-lg text-gray-300">
            Un sistema de paneles solares convierte la radiación del sol en electricidad
            para tu propiedad: consume lo que genera, exporta el excedente y respalda tu
            operación con 25 años de garantía de rendimiento según fabricante.
          </motion.p>
          <ul className="mt-6 space-y-3 text-gray-200">
            {CLAIMS.map((claim, index) => (
              <motion.li
                key={claim.text}
                {...fadeUp(0.75 + index * 0.12)}
                className="flex items-start gap-3"
              >
                <claim.icon className="mt-0.5 h-5 w-5 shrink-0 text-solar-500" aria-hidden />
                {claim.text}
              </motion.li>
            ))}
          </ul>
          <motion.div {...fadeUp(1.15)}>
            <motion.a
              href="#cotizador"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-solar-500 px-6 py-3 font-semibold text-navy-950 shadow-lg shadow-solar-500/20"
              whileHover={reduced ? {} : { scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Iniciar pre-evaluación gratuita
              <ArrowRight className="h-4 w-4" aria-hidden />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative space-y-6"
        >
          <motion.div style={{ y: imageY }} className="relative">
            <MaskReveal
              src="/img/instalaciontecho.jpeg"
              alt="Técnicos de Apex Solar instalando paneles solares en un techo"
              className="aspect-[4/3] w-full rounded-2xl border border-navy-800 shadow-2xl"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute -bottom-8 -left-4 z-10 flex items-center gap-4 rounded-2xl border border-navy-800 bg-navy-900/95 p-4 shadow-xl backdrop-blur sm:-left-8">
              <SavingsGauge />
              <p className="hidden max-w-[180px] text-xs leading-relaxed text-gray-400 sm:block">
                Reducción típica del cargo de electricidad en instalaciones bien
                dimensionadas.
              </p>
            </div>
          </motion.div>
          <div className="rounded-2xl border border-navy-800 bg-navy-900 p-6 pt-10 text-gray-200 lg:pt-6">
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
        </motion.div>
      </div>
    </section>
  );
}
