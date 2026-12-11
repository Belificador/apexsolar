"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Factory, Home, MapPin, Ruler, Store, Sun, Zap } from "lucide-react";
import type { PropertyType } from "@/lib/leads";
import {
  SOLAR_PROPERTY_LABELS,
  computeSolarQuote,
  formatNumber,
  formatUsd,
  getDefaultProfileId,
  getProfilesForProperty,
  getZone,
  getZones,
} from "@/lib/solar";
import {
  ClayBadge,
  ClayButton,
  ClayCard,
  ClaySectionHeading,
  ClaySelect,
  ClayStat,
} from "@/components/ui/clay";
import SystemVisual from "@/components/solar/SystemVisual";
import ClayShapes from "@/components/motion/ClayShapes";

const PROPERTY_TONES: Record<PropertyType, string> = {
  house: "tone-sun-strong",
  business: "tone-sky-strong",
  industry: "tone-lilac-strong",
};

const PROPERTY_ICONS: Record<PropertyType, typeof Home> = {
  house: Home,
  business: Store,
  industry: Factory,
};

export default function SystemPicker({
  onOpen,
}: {
  onOpen: (profileId: string, zoneId: string) => void;
}) {
  const [propertyType, setPropertyType] = useState<PropertyType>("house");
  const [profileId, setProfileId] = useState(getDefaultProfileId("house"));
  const [zoneId, setZoneId] = useState("caracas");

  const profiles = getProfilesForProperty(propertyType);
  const zone = getZone(zoneId);
  const quote = useMemo(
    () =>
      computeSolarQuote({
        profileId,
        zoneId,
        systemType: "ongrid",
        need: "ahorro",
        mode: "turnkey",
      }),
    [profileId, zoneId],
  );

  function changeProperty(next: PropertyType) {
    setPropertyType(next);
    setProfileId(getDefaultProfileId(next));
  }

  return (
    <section id="sistema" className="relative overflow-hidden bg-clay-bg py-20 sm:py-28">
      <ClayShapes preset="cool" />
      <div className="relative mx-auto max-w-6xl px-4">
        <ClaySectionHeading
          eyebrow="Calcula tu sistema"
          title="Tu propiedad, tu consumo, tu sistema"
          description="Selecciona el tipo de inmueble, la ciudad y un rango de consumo. Te mostramos una configuración de referencia antes de abrir el cotizador."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <ClayCard className="p-5 sm:p-7">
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
                    className={`clay-option wiggle-host flex flex-col items-start gap-3 p-4 text-left ${active ? "text-navy-950" : "text-slate-600"}`}
                  >
                    <span className={`clay-sphere ${PROPERTY_TONES[option]} wiggle grid h-11 w-11 place-items-center ${active ? "" : "opacity-70 saturate-50"}`}>
                      <Icon className="h-5 w-5 text-navy-950" aria-hidden />
                    </span>
                    <span className="text-sm font-bold leading-tight">{SOLAR_PROPERTY_LABELS[option]}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <ClaySelect
                label="Ciudad / Zona"
                value={zoneId}
                onChange={(event) => setZoneId(event.target.value)}
                options={getZones().map((item) => ({
                  value: item.id,
                  label: `${item.ciudad} · ${item.estado}`,
                }))}
              />
              <ClaySelect
                label="Rango de consumo mensual"
                value={profileId}
                onChange={(event) => setProfileId(event.target.value)}
                options={profiles.map((item) => ({
                  value: item.id,
                  label: `${item.nombre} (${formatNumber(item.consumoMensualKwh.min)}–${formatNumber(item.consumoMensualKwh.max)} kWh)`,
                }))}
              />
            </div>

            <div className="clay-inset mt-5 flex items-start gap-3 p-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-solar-600" aria-hidden />
              <p className="text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-navy-950">{quote.profile.nombre}.</span>{" "}
                {quote.profile.descripcion} Referencia para {zone.ciudad}, {zone.estado}.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <ClayStat label="Potencia" value={`${quote.kwp} kWp`} icon={<Zap className="h-3.5 w-3.5" aria-hidden />} />
              <ClayStat label="Paneles" value={quote.paneles} hint="550 W c/u" icon={<Sun className="h-3.5 w-3.5" aria-hidden />} />
              <ClayStat label="Área" value={`${quote.areaM2} m²`} icon={<Ruler className="h-3.5 w-3.5" aria-hidden />} />
            </div>

            <div className="clay tone-mint mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[24px] p-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-save-500">Ahorro mensual estimado</p>
                <p className="font-display mt-1 text-3xl font-extrabold">{formatUsd(quote.ahorroMensualUsd)} <span className="text-sm font-semibold opacity-70">USD</span></p>
              </div>
              <ClayBadge tone="green">Hasta 80 % de tu factura</ClayBadge>
            </div>
          </ClayCard>

          <ClayCard className="relative overflow-hidden p-5 sm:p-7">
            <span aria-hidden className="clay-sphere tone-sun-strong float-a pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 opacity-90" />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <ClayBadge tone="solar">
                  <Sun className="h-3.5 w-3.5" aria-hidden />
                  Perfil recomendado
                </ClayBadge>
                <span className="text-xs font-semibold text-slate-500">{zone.ciudad}, {zone.estado}</span>
              </div>
              <h3 className="mt-4 text-3xl font-extrabold text-navy-950">{quote.profile.nombre}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{quote.profile.descripcion}</p>

              <div className="mt-5">
                <SystemVisual paneles={quote.paneles} kwp={quote.kwp} dark={false} compact />
              </div>

              <dl className="mt-5 space-y-2 text-sm">
                {[
                  ["Consumo de referencia", `${formatNumber(quote.consumoMensualKwh)} kWh / mes`],
                  ["Factura estimada", `${formatUsd(quote.monthlyBillUsd)} USD / mes`],
                  ["Producción de la zona", `${formatNumber(zone.produccionKwhKwpAnio)} kWh/kWp/año`],
                  ["Inversión de referencia", `${formatUsd(quote.totalUsd)} USD`],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3 border-b border-clay-shadow/15 pb-2 last:border-0">
                    <dt className="text-slate-500">{label}</dt>
                    <dd className="text-right font-bold text-navy-950">{value}</dd>
                  </div>
                ))}
              </dl>

              <ClayButton
                onClick={() => onOpen(profileId, zoneId)}
                className="jelly mt-6 w-full"
                size="lg"
              >
                Abrir en el configurador
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ClayButton>
              <p className="mt-2 text-center text-[11px] text-slate-400">
                Valores de referencia. La cotización final se ajusta en el configurador.
              </p>
            </div>
          </ClayCard>
        </div>
      </div>
    </section>
  );
}
