"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  CalendarDays,
  Home,
  MapPin,
  Send,
  User,
  AlertTriangle,
} from "lucide-react";
import {
  BUDGET_LABELS,
  PROPERTY_LABELS,
  TIMELINE_LABELS,
  clearQuoteDraft,
  computePriority,
  encodeLeadForHandoff,
  formatMoney,
  loadQuoteDraft,
  saveLead,
  saveQuoteDraft,
  type BudgetRange,
  type Lead,
  type PropertyType,
  type Timeline,
} from "@/lib/leads";
import PriorityBadge from "@/components/PriorityBadge";

const BUDGET_OPTIONS = Object.keys(BUDGET_LABELS) as BudgetRange[];
const TIMELINE_OPTIONS = Object.keys(TIMELINE_LABELS) as Timeline[];
const PROPERTY_OPTIONS = Object.keys(PROPERTY_LABELS) as PropertyType[];

const STEPS = [
  { title: "Lugar y Propiedad", icon: Home },
  { title: "Consumo y Presupuesto", icon: ClipboardList },
  { title: "Fecha Deseada", icon: CalendarDays },
  { title: "Contacto y Envío", icon: User },
];

const WHATSAPP_MIN_DIGITS = 8;
const WHATSAPP_MAX_DIGITS = 15;
const WHATSAPP_PATTERN = /^[+\d][\d\s()-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  propertyType: PropertyType;
  city: string;
  monthlyBill: number;
  budget: BudgetRange;
  timeline: Timeline;
  fullName: string;
  whatsapp: string;
  email: string;
}

const EMPTY_FORM: FormState = {
  propertyType: "house",
  city: "",
  monthlyBill: 250,
  budget: "3000_7000",
  timeline: "one_to_three_months",
  fullName: "",
  whatsapp: "",
  email: "",
};

export default function QuoteForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [attempted, setAttempted] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);
  const [storageError, setStorageError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();

  useEffect(() => {
    const draft = loadQuoteDraft();
    if (!draft) return;
    setForm({
      propertyType: draft.propertyType,
      city: draft.city,
      monthlyBill: draft.monthlyBill,
      budget: draft.budget,
      timeline: draft.timeline,
      fullName: draft.fullName,
      whatsapp: draft.whatsapp,
      email: draft.email,
    });
    setStep(Math.min(draft.step, STEPS.length - 1));
  }, []);

  const update = (patch: Partial<FormState>) => setForm((prev) => ({ ...prev, ...patch }));

  useEffect(() => {
    if (submittedLead) return;
    saveQuoteDraft({ ...form, step });
  }, [form, step, submittedLead]);

  const cityValid = form.city.trim().length >= 2;
  const whatsappDigits = form.whatsapp.replace(/\D/g, "");
  const whatsappValid =
    WHATSAPP_PATTERN.test(form.whatsapp.trim()) &&
    whatsappDigits.length >= WHATSAPP_MIN_DIGITS &&
    whatsappDigits.length <= WHATSAPP_MAX_DIGITS;
  const fullNameValid = form.fullName.trim().length >= 3;
  const emailValid = EMAIL_PATTERN.test(form.email.trim());

  const stepValid = [
    cityValid,
    true,
    true,
    fullNameValid && whatsappValid && emailValid,
  ][step];

  function goTo(nextStep: number) {
    setAttempted(false);
    if (nextStep !== step) setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  }

  function next() {
    if (!stepValid) {
      setAttempted(true);
      return;
    }
    goTo(step + 1);
  }

  async function handleSubmit() {
    if (!stepValid) {
      setAttempted(true);
      return;
    }
    setSubmitting(true);
    const result = await saveLead({
      propertyType: form.propertyType,
      city: form.city.trim(),
      monthlyBill: form.monthlyBill,
      budget: form.budget,
      timeline: form.timeline,
      fullName: form.fullName.trim(),
      whatsapp: form.whatsapp.trim(),
      email: form.email.trim(),
    });
    setSubmitting(false);
    if (!result.ok) {
      setStorageError(true);
      return;
    }
    clearQuoteDraft();
    setSubmittedLead(result.lead);
  }

  if (submittedLead) {
    const handoffUrl = `/admin#lead=${encodeLeadForHandoff(submittedLead)}`;
    return (
      <section id="cotizador" className="bg-gray-50 py-16">
        <div className="mx-auto max-w-2xl px-4">
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="rounded-2xl border border-green-200 bg-white p-8 text-center shadow-sm"
          >
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" aria-hidden />
            <h2 className="mt-4 text-2xl font-bold text-navy-950">
              Solicitud registrada correctamente
            </h2>
            <p className="mt-2 text-gray-700">
              Gracias, {submittedLead.fullName}. Tu pre-evaluación para{" "}
              {submittedLead.city} quedó en estado{" "}
              <span className="font-semibold">Pendiente de Revisión</span> con prioridad{" "}
              <PriorityBadge priority={computePriority(submittedLead)} />
            </p>
            <Link
              href={handoffUrl}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-solar-500 px-6 py-3 font-semibold text-navy-950 transition hover:bg-solar-400"
            >
              Ver este registro en el Panel /admin
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmittedLead(null);
                setForm(EMPTY_FORM);
                setStorageError(false);
                goTo(0);
              }}
              className="mt-4 block w-full text-sm text-gray-500 underline hover:text-gray-700"
            >
              Registrar otra solicitud
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="cotizador" className="bg-gray-50 py-16">
      <div className="mx-auto max-w-2xl px-4">
        <h2 className="text-center text-3xl font-bold text-navy-950">
          Pre-evaluación de 4 pasos
        </h2>
        <p className="mt-2 text-center text-gray-500">
          Completa los 4 pasos y tu solicitud entrará a la cola operativa de Apex Solar.
        </p>

        <ol className="mt-8 grid grid-cols-4 gap-2" aria-label="Pasos del cotizador">
          {STEPS.map((item, index) => (
            <li
              key={item.title}
              className={`rounded-lg border px-2 py-2 text-center text-xs font-medium transition-colors ${
                index === step
                  ? "border-solar-500 bg-solar-500/10 text-navy-950"
                  : index < step
                    ? "border-green-300 bg-green-50 text-green-700"
                    : "border-gray-200 bg-white text-gray-500"
              }`}
            >
              <motion.span
                className="mx-auto block"
                initial={false}
                animate={index === step ? { scale: 1.15 } : { scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
              >
                <item.icon className="mx-auto h-4 w-4" aria-hidden />
              </motion.span>
              <span className="mt-1 hidden sm:block">{item.title}</span>
              <span className="sm:hidden">Paso {index + 1}</span>
            </li>
          ))}
        </ol>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-gray-200">
          <motion.div
            className="h-full bg-solar-500"
            initial={false}
            animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>

        <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={reduced ? { opacity: 0 } : { opacity: 0, x: direction * 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, x: direction * -32 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
          {step === 0 ? (
            <fieldset>
              <legend className="text-lg font-semibold text-navy-950">
                Paso 1 — Lugar y Propiedad
              </legend>
              <p className="mt-1 text-sm text-gray-500">
                ¿Qué tipo de inmueble quieres evaluar y en qué ciudad se encuentra?
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {PROPERTY_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => update({ propertyType: option })}
                    aria-pressed={form.propertyType === option}
                    className={`rounded-xl border px-3 py-4 text-sm font-medium transition ${
                      form.propertyType === option
                        ? "border-solar-500 bg-solar-500/10 text-navy-950"
                        : "border-gray-200 text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    {PROPERTY_LABELS[option]}
                  </button>
                ))}
              </div>
              <label className="mt-5 block">
                <span className="text-sm font-medium text-navy-950">
                  Ciudad / Zona <span className="text-red-600">*</span>
                </span>
                <span className="relative mt-1 block">
                  <MapPin
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                    aria-hidden
                  />
                  <input
                    type="text"
                    value={form.city}
                    onChange={(event) => update({ city: event.target.value })}
                    placeholder="Ej. Querétaro"
                    className={`w-full rounded-lg border px-9 py-2.5 text-sm focus:ring-1 focus:ring-solar-500 focus:outline-none ${
                      attempted && !cityValid ? "border-red-400" : "border-gray-300"
                    }`}
                  />
                </span>
                {attempted && !cityValid ? (
                  <span className="mt-1 block text-xs text-red-600">
                    Ingresa la ciudad o zona de la propiedad.
                  </span>
                ) : null}
              </label>
            </fieldset>
          ) : null}

          {step === 1 ? (
            <fieldset>
              <legend className="text-lg font-semibold text-navy-950">
                Paso 2 — Consumo y Presupuesto
              </legend>
              <p className="mt-1 text-sm text-gray-500">
                Referencia de tu factura mensual de luz y el presupuesto estimado de inversión.
              </p>
              <label className="mt-5 block">
                <span className="flex items-center justify-between text-sm font-medium text-navy-950">
                  Factura mensual de luz
                  <span className="font-bold text-solar-600">
                    {form.monthlyBill >= 1000 ? formatMoney(1000) + "+" : formatMoney(form.monthlyBill)} USD
                  </span>
                </span>
                <input
                  type="range"
                  min={50}
                  max={1000}
                  step={10}
                  value={form.monthlyBill}
                  onChange={(event) => update({ monthlyBill: Number(event.target.value) })}
                  className="mt-3 w-full accent-solar-500"
                  aria-label="Factura mensual de luz en dólares"
                />
                <span className="mt-1 flex justify-between text-xs text-gray-500">
                  <span>$50</span>
                  <span>$1,000 o más</span>
                </span>
              </label>
              <fieldset className="mt-6">
                <legend className="text-sm font-medium text-navy-950">
                  Presupuesto estimado <span className="text-red-600">*</span>
                </legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {BUDGET_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => update({ budget: option })}
                      aria-pressed={form.budget === option}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                        form.budget === option
                          ? "border-solar-500 bg-solar-500/10 text-navy-950"
                          : "border-gray-200 text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {BUDGET_LABELS[option]}
                    </button>
                  ))}
                </div>
              </fieldset>
            </fieldset>
          ) : null}

          {step === 2 ? (
            <fieldset>
              <legend className="text-lg font-semibold text-navy-950">
                Paso 3 — Fecha Deseada
              </legend>
              <p className="mt-1 text-sm text-gray-500">
                ¿Cuándo planeas instalar el sistema? Esto define la prioridad de tu solicitud.
              </p>
              <div className="mt-5 grid gap-3">
                {TIMELINE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => update({ timeline: option })}
                    aria-pressed={form.timeline === option}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition ${
                      form.timeline === option
                        ? "border-solar-500 bg-solar-500/10 text-navy-950"
                        : "border-gray-200 text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    {TIMELINE_LABELS[option]}
                    {option === "immediate" ? (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                        Prioridad alta
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          {step === 3 ? (
            <fieldset>
              <legend className="text-lg font-semibold text-navy-950">
                Paso 4 — Contacto y Envío
              </legend>
              <p className="mt-1 text-sm text-gray-500">
                Datos para que el equipo operativo pueda contactarte por WhatsApp o correo.
              </p>
              <div className="mt-5 grid gap-4">
                <label className="block">
                  <span className="text-sm font-medium text-navy-950">
                    Nombre Completo <span className="text-red-600">*</span>
                  </span>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(event) => update({ fullName: event.target.value })}
                    placeholder="Ej. María Fernanda López"
                    className={`mt-1 w-full rounded-lg border px-3 py-2.5 text-sm focus:ring-1 focus:ring-solar-500 focus:outline-none ${
                      attempted && !fullNameValid ? "border-red-400" : "border-gray-300"
                    }`}
                  />
                  {attempted && !fullNameValid ? (
                    <span className="mt-1 block text-xs text-red-600">
                      Ingresa tu nombre completo.
                    </span>
                  ) : null}
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-navy-950">
                    WhatsApp <span className="text-red-600">*</span>
                  </span>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(event) => update({ whatsapp: event.target.value })}
                    placeholder="+52 55 1234 5678"
                    className={`mt-1 w-full rounded-lg border px-3 py-2.5 text-sm focus:ring-1 focus:ring-solar-500 focus:outline-none ${
                      attempted && !whatsappValid ? "border-red-400" : "border-gray-300"
                    }`}
                  />
                  {attempted && !whatsappValid ? (
                    <span className="mt-1 block text-xs text-red-600">
                      Ingresa un número válido con código de país (8 a 15 dígitos).
                    </span>
                  ) : null}
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-navy-950">
                    Correo <span className="text-red-600">*</span>
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => update({ email: event.target.value })}
                    placeholder="nombre@correo.com"
                    className={`mt-1 w-full rounded-lg border px-3 py-2.5 text-sm focus:ring-1 focus:ring-solar-500 focus:outline-none ${
                      attempted && !emailValid ? "border-red-400" : "border-gray-300"
                    }`}
                  />
                  {attempted && !emailValid ? (
                    <span className="mt-1 block text-xs text-red-600">
                      Ingresa un correo electrónico válido.
                    </span>
                  ) : null}
                </label>
                <p className="rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-500">
                  Revisa el resumen: {PROPERTY_LABELS[form.propertyType]} en {form.city || "—"},
                  factura {formatMoney(form.monthlyBill)} USD, presupuesto{" "}
                  {BUDGET_LABELS[form.budget]}, fecha {TIMELINE_LABELS[form.timeline]}.
                </p>
              </div>
            </fieldset>
          ) : null}
            </motion.div>
          </AnimatePresence>

          {storageError ? (
            <p
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              No pudimos guardar tu solicitud: el almacenamiento del navegador no está
              disponible. Verifica que no estés en modo privado y vuelve a enviar el paso 4.
            </p>
          ) : null}

          <div className="mt-8 flex items-center justify-between">
            <motion.button
              type="button"
              onClick={() => goTo(Math.max(step - 1, 0))}
              disabled={step === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-40"
              whileHover={step === 0 || reduced ? {} : { x: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Atrás
            </motion.button>
            {step < STEPS.length - 1 ? (
              <motion.button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-900"
                whileHover={reduced ? {} : { scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                Continuar
                <ArrowRight className="h-4 w-4" aria-hidden />
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-solar-500 px-6 py-2.5 text-sm font-semibold text-navy-950 transition hover:bg-solar-400 disabled:opacity-50"
                whileHover={reduced ? {} : { scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Send className="h-4 w-4" aria-hidden />
                {submitting ? "Enviando…" : "Enviar solicitud"}
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
