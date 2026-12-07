"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Factory,
  Gauge,
  Home,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Store,
  Sun,
  Wallet,
  Zap,
} from "lucide-react";
import {
  TIMELINE_LABELS,
  encodeLeadForHandoff,
  saveLead,
  type Lead,
  type PropertyType,
  type Timeline,
} from "@/lib/leads";
import {
  NEED_DESCRIPTIONS,
  NEED_LABELS,
  NEED_SYSTEM,
  QUOTE_MODE_LABELS,
  SOLAR_PROPERTY_LABELS,
  SYSTEM_LABELS,
  buildQuoteWhatsappLink,
  computeSolarQuote,
  deriveBudgetRange,
  formatNumber,
  formatUsd,
  getDefaultProfileId,
  getProfile,
  getProfilesForProperty,
  getZone,
  getZones,
  type NeedLevel,
  type QuoteMode,
  type SolarQuote,
  type SystemType,
} from "@/lib/solar";
import { createTrackingProject, type TrackingProject } from "@/lib/tracking";
import { ClayBadge, ClayButton, ClayInput, ClayLink, ClaySelect, ClayStat } from "@/components/ui/clay";
import SystemVisual from "@/components/solar/SystemVisual";

const PROPERTY_ICONS: Record<PropertyType, typeof Home> = {
  house: Home,
  business: Store,
  industry: Factory,
};

const NEED_ICONS: Record<NeedLevel, typeof Zap> = {
  ahorro: Zap,
  respaldo: BatteryCharging,
  independencia: ShieldCheck,
};

export default function SolarConfigurator({
  initialProfileId,
  initialZoneId,
}: {
  initialProfileId?: string;
  initialZoneId?: string;
}) {
  const [propertyType, setPropertyType] = useState<PropertyType>("house");
  const [profileId, setProfileId] = useState(initialProfileId ?? getDefaultProfileId("house"));
  const [zoneId, setZoneId] = useState(initialZoneId ?? "caracas");
  const [systemType, setSystemType] = useState<SystemType>("ongrid");
  const [need, setNeed] = useState<NeedLevel>("ahorro");
  const [mode, setMode] = useState<QuoteMode>("turnkey");
  const [monthlyBill, setMonthlyBill] = useState("");
  const [timeline, setTimeline] = useState<Timeline>("one_to_three_months");
  const [contact, setContact] = useState({ fullName: "", whatsapp: "", email: "" });
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [submitted, setSubmitted] = useState<{
    lead: Lead;
    project: TrackingProject | null;
    quote: SolarQuote;
  } | null>(null);

  useEffect(() => {
    if (!initialProfileId) return;
    const profile = getProfile(initialProfileId);
    setProfileId(profile.id);
    setPropertyType(profile.tipoPropiedad);
  }, [initialProfileId]);

  useEffect(() => {
    if (initialZoneId) setZoneId(initialZoneId);
  }, [initialZoneId]);

  const profiles = getProfilesForProperty(propertyType);
  const billValue = monthlyBill.trim() === "" ? undefined : Number(monthlyBill);
  const quote = useMemo(
    () =>
      computeSolarQuote({
        profileId,
        zoneId,
        systemType,
        need,
        mode,
        monthlyBill: Number.isFinite(billValue) ? billValue : undefined,
      }),
    [profileId, zoneId, systemType, need, mode, billValue],
  );

  const zone = getZone(zoneId);
  const nameValid = contact.fullName.trim().length >= 3;
  const digits = contact.whatsapp.replace(/\D/g, "");
  const whatsappValid =
    /^[+\d][\d\s()-]+$/.test(contact.whatsapp.trim()) &&
    digits.length >= 8 &&
    digits.length <= 15;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim());
  const contactValid = nameValid && whatsappValid && emailValid;

  function changeProperty(next: PropertyType) {
    setPropertyType(next);
    setProfileId(getDefaultProfileId(next));
  }

  function selectNeed(next: NeedLevel) {
    setNeed(next);
    setSystemType(NEED_SYSTEM[next]);
  }

  function selectSystem(next: SystemType) {
    setSystemType(next);
    const matchingNeed = (Object.keys(NEED_SYSTEM) as NeedLevel[]).find(
      (key) => NEED_SYSTEM[key] === next,
    );
    if (matchingNeed) setNeed(matchingNeed);
  }

  function updateContact(patch: Partial<typeof contact>) {
    setContact((current) => ({ ...current, ...patch }));
  }

  async function handleSubmit() {
    if (!contactValid) {
      setAttempted(true);
      return;
    }

    setSubmitting(true);
    setStorageError(false);
    const whatsappLink = buildQuoteWhatsappLink(quote, contact);
    const whatsappWindow = window.open("", "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;
    const systemSummary = `${SYSTEM_LABELS[quote.systemType]} · ${quote.kwp} kWp · ${quote.paneles} paneles${
      quote.bateriaKwh > 0 ? ` · batería ${quote.bateriaKwh} kWh` : ""
    }`;
    const project = await createTrackingProject({
      fullName: contact.fullName,
      city: zone.ciudad,
      propertyType,
      systemSummary,
      kwp: quote.kwp,
    });
    const result = await saveLead({
      propertyType,
      city: zone.ciudad,
      monthlyBill: quote.monthlyBillUsd,
      budget: deriveBudgetRange(quote.totalUsd),
      timeline,
      fullName: contact.fullName.trim(),
      whatsapp: contact.whatsapp.trim(),
      email: contact.email.trim(),
      projectCode: project?.code,
      systemSummary,
      estimatedUsd: quote.totalUsd,
    });
    setSubmitting(false);

    if (!result.ok) {
      whatsappWindow?.close();
      setStorageError(true);
      return;
    }
    if (whatsappWindow) {
      whatsappWindow.location.href = whatsappLink;
    } else {
      window.open(whatsappLink, "_blank", "noopener,noreferrer");
    }
    setSubmitted({ lead: result.lead, project, quote });
  }

  function reset() {
    setSubmitted(null);
    setAttempted(false);
    setContact({ fullName: "", whatsapp: "", email: "" });
    setMonthlyBill("");
    setStorageError(false);
  }

  if (submitted) {
    const handoffUrl = `/admin#lead=${encodeLeadForHandoff(submitted.lead)}`;
    return (
      <section id="cotizador" className="relative overflow-hidden bg-navy-950 py-16 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(245,158,11,0.16),transparent_58%)]" />
        <div className="relative mx-auto max-w-3xl px-4">
          <div className="clay-dark p-6 sm:p-10">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-save-500/15 text-save-500 ring-1 ring-save-500/30">
              <CheckCircle2 className="h-9 w-9" aria-hidden />
            </div>
            <h2 className="mt-5 text-center text-3xl font-bold text-white">Solicitud registrada</h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-sm leading-relaxed text-slate-400">
              Gracias, {submitted.lead.fullName}. Tu proyecto quedó en la cola operativa y ya tiene
              un código de seguimiento.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="clay-dark-inset p-4">
                <p className="text-[11px] font-bold uppercase tracking-wide text-solar-400">Código de proyecto</p>
                <p className="mt-1 text-2xl font-bold text-white">{submitted.project?.code ?? "APX-DEMO"}</p>
                <p className="mt-1 text-xs text-slate-500">Úsalo en la sección Rastreo en Vivo.</p>
              </div>
              <div className="clay-dark-inset p-4">
                <p className="text-[11px] font-bold uppercase tracking-wide text-solar-400">Sistema</p>
                <p className="mt-1 text-lg font-bold text-white">{submitted.quote.kwp} kWp</p>
                <p className="mt-1 text-xs text-slate-500">
                  {SYSTEM_LABELS[submitted.quote.systemType]} · {submitted.quote.paneles} paneles
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-solar-500/10 p-4 ring-1 ring-solar-500/25">
              <dl className="grid gap-2 text-sm sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-400">Inversión estimada</dt>
                  <dd className="font-bold text-white">{formatUsd(submitted.quote.totalUsd)}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-400">Cashea</dt>
                  <dd className="font-bold text-white">
                    {formatUsd(submitted.quote.inicialUsd)} + {submitted.quote.cuotas} cuotas
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-400">Ahorro mensual</dt>
                  <dd className="font-bold text-save-500">{formatUsd(submitted.quote.ahorroMensualUsd)}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-400">Instalación</dt>
                  <dd className="font-bold text-white">{submitted.quote.diasInstalacion} días aprox.</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <ClayLink href={handoffUrl} variant="primary" size="md" className="text-center">
                Ver el lead en /admin
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ClayLink>
              <ClayLink
                href="/#rastreo"
                variant="dark"
                size="md"
                className="text-center"
                onClick={() => {
                  if (submitted.project?.code) {
                    window.dispatchEvent(
                      new CustomEvent("apex:track", {
                        detail: { code: submitted.project.code },
                      }),
                    );
                  }
                }}
              >
                Rastrear mi proyecto
              </ClayLink>
              <ClayLink
                href={buildQuoteWhatsappLink(submitted.quote, contact)}
                variant="ghost"
                size="md"
                className="text-center"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Enviar por WhatsApp
              </ClayLink>
              <button
                type="button"
                onClick={reset}
                className="rounded-xl px-4 py-2 text-sm text-slate-400 underline underline-offset-4 transition hover:text-white"
              >
                Cotizar otro sistema
              </button>
            </div>
            <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-500">
              {submitted.quote.aviso}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="cotizador" className="relative overflow-hidden bg-navy-950 py-16 sm:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(245,158,11,0.16),transparent_52%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(30,58,138,0.28),transparent_68%)] blur-2xl" />
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-solar-400">Configurador / Cotizador</p>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Diseña tu sistema solar en tiempo real
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Ajusta el perfil, el nivel de necesidad y el modo de cotización. Todo se calcula en tu
            navegador con datos de referencia; la propuesta final se confirma en visita técnica.
          </p>
        </div>

        <div className="clay-dark mt-8 p-4 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {(Object.keys(SOLAR_PROPERTY_LABELS) as PropertyType[]).map((option) => {
              const Icon = PROPERTY_ICONS[option];
              const active = propertyType === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => changeProperty(option)}
                  className={`clay-option-dark flex items-center gap-3 p-3.5 text-left ${active ? "text-white" : "text-slate-400"}`}
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${active ? "bg-solar-500/20 text-solar-300" : "bg-white/[0.04] text-slate-500"}`}>
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-sm font-bold leading-tight">{SOLAR_PROPERTY_LABELS[option]}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <ClaySelect
              dark
              label="Ciudad / Zona"
              value={zoneId}
              onChange={(event) => setZoneId(event.target.value)}
              options={getZones().map((item) => ({
                value: item.id,
                label: `${item.ciudad} · ${item.estado}`,
              }))}
            />
            <ClaySelect
              dark
              label="Perfil de consumo"
              value={profileId}
              onChange={(event) => setProfileId(event.target.value)}
              options={profiles.map((item) => ({
                value: item.id,
                label: `${item.nombre} (${formatNumber(item.consumoMensualKwh.min)}–${formatNumber(item.consumoMensualKwh.max)} kWh)`,
              }))}
            />
            <ClayInput
              dark
              label="Factura mensual (USD, opcional)"
              type="number"
              min={0}
              inputMode="decimal"
              value={monthlyBill}
              onChange={(event) => setMonthlyBill(event.target.value)}
              placeholder={`${formatUsd(quote.monthlyBillUsd)} aprox.`}
              hint="Si la dejas vacía usamos el promedio del perfil."
            />
            <div className="flex flex-col justify-end">
              <span className="mb-1.5 block text-sm font-semibold text-slate-200">Cobertura estimada</span>
              <div className="clay-dark-inset flex items-center justify-between px-4 py-3">
                <span className="text-sm text-slate-400">Ahorro</span>
                <span className="text-lg font-bold text-save-500">{formatUsd(quote.ahorroMensualUsd)}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="clay-dark-inset p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-solar-400">Tu configuración</p>
                  <p className="mt-1 text-xl font-bold text-white">{quote.profile.nombre}</p>
                </div>
                <ClayBadge tone="dark">
                  <MapPin className="h-3 w-3" aria-hidden />
                  {zone.ciudad}
                </ClayBadge>
              </div>

              <div className="mt-4">
                <SystemVisual paneles={quote.paneles} kwp={quote.kwp} dark compact />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <ClayStat dark label="kWp" value={quote.kwp} icon={<Zap className="h-3.5 w-3.5" aria-hidden />} />
                <ClayStat dark label="Paneles" value={quote.paneles} icon={<Sun className="h-3.5 w-3.5" aria-hidden />} />
                <ClayStat dark label="Área" value={`${quote.areaM2} m²`} icon={<Ruler className="h-3.5 w-3.5" aria-hidden />} />
                <ClayStat dark label="Batería" value={quote.bateriaKwh > 0 ? `${quote.bateriaKwh} kWh` : "No"} icon={<BatteryCharging className="h-3.5 w-3.5" aria-hidden />} />
              </div>

              <div className="mt-4 rounded-2xl bg-white/[0.04] p-3.5 ring-1 ring-white/10">
                <p className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <Gauge className="h-4 w-4 text-solar-400" aria-hidden />
                  Producción de referencia
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {formatNumber(zone.produccionKwhKwpAnio)} kWh/kWp al año en {zone.ciudad}. Consumo del perfil:{" "}
                  {formatNumber(quote.consumoMensualKwh)} kWh/mes.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="clay-dark-inset p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-solar-400">Nivel de necesidad</p>
                    <p className="mt-1 text-sm text-slate-400">Define el respaldo y los equipos.</p>
                  </div>
                  <Sparkles className="h-5 w-5 text-solar-400" aria-hidden />
                </div>
                <div className="mt-3 grid gap-2">
                  {(Object.keys(NEED_LABELS) as NeedLevel[]).map((option) => {
                    const Icon = NEED_ICONS[option];
                    const active = need === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => selectNeed(option)}
                        className={`clay-option-dark flex items-start gap-3 p-3 text-left ${active ? "text-white" : "text-slate-400"}`}
                      >
                        <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl ${active ? "bg-solar-500/20 text-solar-300" : "bg-white/[0.04] text-slate-500"}`}>
                          <Icon className="h-4 w-4" aria-hidden />
                        </span>
                        <span>
                          <span className="block text-sm font-bold">{NEED_LABELS[option]}</span>
                          <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500">
                            {NEED_DESCRIPTIONS[option]}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="clay-dark-inset p-4 sm:p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-solar-400">Tipo de sistema</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {(Object.keys(SYSTEM_LABELS) as SystemType[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={systemType === option}
                      onClick={() => selectSystem(option)}
                      className={`clay-option-dark px-3 py-2 text-xs font-bold ${systemType === option ? "text-white" : "text-slate-400"}`}
                    >
                      {SYSTEM_LABELS[option]}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{quote.system.descripcion}</p>
              </div>

              <div className="clay-dark-inset p-4 sm:p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-solar-400">Modo de cotización</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(Object.keys(QUOTE_MODE_LABELS) as QuoteMode[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={mode === option}
                      onClick={() => setMode(option)}
                      className={`clay-option-dark px-3 py-2 text-xs font-bold ${mode === option ? "text-white" : "text-slate-400"}`}
                    >
                      {QUOTE_MODE_LABELS[option]}
                    </button>
                  ))}
                </div>
                <div className="mt-3 divide-y divide-white/5">
                  {quote.lines.map((line) => (
                    <div key={line.key} className="flex items-center justify-between gap-3 py-2 text-xs">
                      <span className="text-slate-400">{line.label}</span>
                      <span className="font-semibold text-slate-200">{formatUsd(line.amountUsd)}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-3 py-3">
                    <span className="text-sm font-bold text-white">Total estimado</span>
                    <span className="text-xl font-bold text-solar-300">{formatUsd(quote.totalUsd)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="clay-dark-inset p-4 sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-solar-400">Desglose financiero</p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <ClayStat dark label="Total USD" value={formatUsd(quote.totalUsd)} icon={<Wallet className="h-3.5 w-3.5" aria-hidden />} />
                <ClayStat dark label="Inicial Cashea" value={formatUsd(quote.inicialUsd)} icon={<ClipboardList className="h-3.5 w-3.5" aria-hidden />} />
                <ClayStat dark label={`${quote.cuotas} cuotas`} value={formatUsd(quote.cuotaUsd)} icon={<CalendarDays className="h-3.5 w-3.5" aria-hidden />} />
                <ClayStat dark label="Retorno" value={quote.roiMeses ? `${quote.roiMeses} meses` : "—"} icon={<Gauge className="h-3.5 w-3.5" aria-hidden />} />
              </div>
              <div className="mt-3 rounded-xl bg-save-500/10 p-3 text-xs leading-relaxed text-save-500 ring-1 ring-save-500/20">
                <p className="font-bold">Ahorro estimado: {formatUsd(quote.ahorroMensualUsd)} / mes</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Instalación estimada en {quote.diasInstalacion} días. Cashea: inicial + {quote.cuotas} cuotas sin interés (supuesto demo).
                </p>
              </div>
              <p className="mt-3 text-[10px] leading-relaxed text-slate-500">{quote.aviso}</p>
            </div>

            <div className="clay-dark-inset p-4 sm:p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-solar-400">Agendar visita y enviar cotización</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Registramos el lead y creamos un proyecto de seguimiento. El botón abre WhatsApp con el resumen.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <ClayInput
                  dark
                  label="Nombre completo"
                  required
                  value={contact.fullName}
                  onChange={(event) => updateContact({ fullName: event.target.value })}
                  placeholder="Ej. María Fernanda López"
                  error={attempted && !nameValid ? "Ingresa tu nombre completo." : undefined}
                />
                <ClayInput
                  dark
                  label="WhatsApp"
                  required
                  type="tel"
                  value={contact.whatsapp}
                  onChange={(event) => updateContact({ whatsapp: event.target.value })}
                  placeholder="+58 412 123 4567"
                  error={attempted && !whatsappValid ? "Número inválido (8 a 15 dígitos)." : undefined}
                />
                <ClayInput
                  dark
                  label="Correo"
                  required
                  type="email"
                  value={contact.email}
                  onChange={(event) => updateContact({ email: event.target.value })}
                  placeholder="nombre@correo.com"
                  error={attempted && !emailValid ? "Correo inválido." : undefined}
                />
                <ClaySelect
                  dark
                  label="Fecha deseada"
                  value={timeline}
                  onChange={(event) => setTimeline(event.target.value as Timeline)}
                  options={(Object.keys(TIMELINE_LABELS) as Timeline[]).map((option) => ({
                    value: option,
                    label: TIMELINE_LABELS[option],
                  }))}
                />
              </div>

              {storageError ? (
                <p role="alert" className="mt-3 flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2.5 text-xs text-red-300">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  No pudimos guardar el registro en este navegador. Verifica que no estés en modo privado.
                </p>
              ) : null}

              <ClayButton
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="mt-4 w-full"
                size="lg"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {submitting ? "Registrando…" : "Agendar visita y enviar por WhatsApp"}
              </ClayButton>
              <p className="mt-2 text-center text-[10px] text-slate-500">
                Al enviar aceptas que este es un proyecto de demostración de SA Studio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
