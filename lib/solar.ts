import zonasData from "@/data/zonas-ve.json";
import kitsData from "@/data/solar-kits.json";
import type { BudgetRange, PropertyType } from "@/lib/leads";

export type SystemType = "ongrid" | "hibrido" | "offgrid";
export type NeedLevel = "ahorro" | "respaldo" | "independencia";
export type QuoteMode = "components" | "turnkey";

export interface SolarZone {
  id: string;
  ciudad: string;
  estado: string;
  produccionKwhKwpAnio: number;
  factorZona: number;
  tarifaUsdKwh: number;
}

export interface SolarProfile {
  id: string;
  nombre: string;
  descripcion: string;
  tipoPropiedad: PropertyType;
  consumoMensualKwh: { min: number; max: number };
  facturaUsdMes: { min: number; max: number };
}

export interface SystemConfig {
  etiqueta: string;
  descripcion: string;
  factorCosto: number;
  bateriaKwh: number;
  cobertura: number;
  dias: number;
}

export interface QuoteLine {
  key: string;
  label: string;
  amountUsd: number;
}

export interface SolarQuoteInput {
  profileId: string;
  zoneId: string;
  systemType: SystemType;
  need: NeedLevel;
  mode: QuoteMode;
  monthlyBill?: number;
}

export interface SolarQuote {
  profile: SolarProfile;
  zone: SolarZone;
  system: SystemConfig;
  systemType: SystemType;
  need: NeedLevel;
  mode: QuoteMode;
  consumoMensualKwh: number;
  kwp: number;
  paneles: number;
  potenciaPanelW: number;
  areaM2: number;
  bateriaKwh: number;
  monthlyBillUsd: number;
  ahorroMensualUsd: number;
  roiMeses: number | null;
  totalUsd: number;
  inicialUsd: number;
  cuotaUsd: number;
  cuotas: number;
  diasInstalacion: number;
  lines: QuoteLine[];
  aviso: string;
}

export const SOLAR_PROPERTY_LABELS: Record<PropertyType, string> = {
  house: "Casa Residencial",
  business: "Comercio / Oficina",
  industry: "Industria / Bodega",
};

export const SYSTEM_LABELS: Record<SystemType, string> = {
  ongrid: "On-Grid",
  hibrido: "Híbrido con batería",
  offgrid: "Off-Grid / Independencia",
};

export const NEED_LABELS: Record<NeedLevel, string> = {
  ahorro: "Solo Ahorro",
  respaldo: "Respaldo Esencial",
  independencia: "Independencia Total",
};

export const NEED_SYSTEM: Record<NeedLevel, SystemType> = {
  ahorro: "ongrid",
  respaldo: "hibrido",
  independencia: "offgrid",
};

export const NEED_DESCRIPTIONS: Record<NeedLevel, string> = {
  ahorro: "Reduce tu factura sin respaldo. Ideal si la red es estable.",
  respaldo: "Batería para cargas críticas durante interrupciones.",
  independencia: "Máxima autonomía y respaldo completo del sistema.",
};

export const QUOTE_MODE_LABELS: Record<QuoteMode, string> = {
  components: "Por componentes",
  turnkey: "Proyecto llave en mano",
};

const zonas = zonasData.zonas as SolarZone[];
const perfiles = kitsData.perfiles as SolarProfile[];
const sistemas = kitsData.sistemas as Record<SystemType, SystemConfig>;

export const SOLAR_DATA = {
  aviso: kitsData.aviso,
  cashea: kitsData.cashea,
  paneles: kitsData.paneles,
  llaveEnManoPct: kitsData.llaveEnManoPct,
  componentes: kitsData.componentes,
  sistemas,
};

export function getZones(): SolarZone[] {
  return zonas;
}

export function getProfiles(): SolarProfile[] {
  return perfiles;
}

export function getProfilesForProperty(propertyType: PropertyType): SolarProfile[] {
  return perfiles.filter((profile) => profile.tipoPropiedad === propertyType);
}

export function getProfile(profileId: string): SolarProfile {
  return perfiles.find((profile) => profile.id === profileId) ?? perfiles[0];
}

export function getZone(zoneId: string): SolarZone {
  return zonas.find((zone) => zone.id === zoneId) ?? zonas[0];
}

export function getDefaultProfileId(propertyType: PropertyType = "house"): string {
  return getProfilesForProperty(propertyType)[0]?.id ?? perfiles[0].id;
}

function midpoint(range: { min: number; max: number }): number {
  return (range.min + range.max) / 2;
}

function round(value: number, decimals = 0): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function computeSolarQuote(input: SolarQuoteInput): SolarQuote {
  const profile = getProfile(input.profileId);
  const zone = getZone(input.zoneId);
  const system = sistemas[input.systemType] ?? sistemas.ongrid;
  const consumoMensualKwh = midpoint(profile.consumoMensualKwh);
  const produccionMensualKwp = (zone.produccionKwhKwpAnio / 12) * zone.factorZona;
  const kwp = Math.max(1, round(consumoMensualKwh / produccionMensualKwp, 1));
  const potenciaPanelW = kitsData.paneles.potenciaW;
  const paneles = Math.ceil((kwp * 1000) / potenciaPanelW);
  const areaM2 = round(paneles * kitsData.paneles.areaM2, 1);
  const bateriaKwh = system.bateriaKwh
    ? Math.max(system.bateriaKwh, Math.ceil(kwp * (input.systemType === "offgrid" ? 0.5 : 0.2)))
    : 0;

  const components = kitsData.componentes;
  const lines: QuoteLine[] = [
    {
      key: "paneles",
      label: `Paneles (${paneles} × ${potenciaPanelW} W)`,
      amountUsd: round(paneles * components.panelUsd),
    },
    {
      key: "inversor",
      label: `Inversor (${kwp} kWp)`,
      amountUsd: round(kwp * components.inversorUsdKwp),
    },
    {
      key: "estructura",
      label: "Estructura y montaje",
      amountUsd: round(paneles * components.estructuraUsdPanel),
    },
    {
      key: "instalacion",
      label: "Instalación y mano de obra",
      amountUsd: round(kwp * components.instalacionUsdKwp),
    },
    {
      key: "protecciones",
      label: "Protecciones eléctricas y cableado",
      amountUsd: round(components.proteccionesUsd),
    },
  ];

  if (bateriaKwh > 0) {
    lines.push({
      key: "bateria",
      label: `Banco de baterías (${bateriaKwh} kWh)`,
      amountUsd: round(bateriaKwh * components.bateriaUsdKwh),
    });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.amountUsd, 0);
  const integration = round(subtotal * (system.factorCosto - 1));
  if (integration > 0) {
    lines.push({
      key: "integracion",
      label: "Integración y configuración del sistema",
      amountUsd: integration,
    });
  }

  const turnkey = input.mode === "turnkey" ? round(subtotal * kitsData.llaveEnManoPct) : 0;
  if (turnkey > 0) {
    lines.push({
      key: "llave-en-mano",
      label: "Gestión integral llave en mano",
      amountUsd: turnkey,
    });
  }

  const totalUsd = round(lines.reduce((sum, line) => sum + line.amountUsd, 0));
  const monthlyBillUsd = Math.max(
    0,
    input.monthlyBill ?? round(midpoint(profile.facturaUsdMes)),
  );
  const ahorroMensualUsd = round(monthlyBillUsd * system.cobertura);
  const roiMeses = ahorroMensualUsd > 0 ? round(totalUsd / ahorroMensualUsd) : null;
  const inicialUsd = round(totalUsd * kitsData.cashea.inicialPct);
  const cuotaUsd = round((totalUsd - inicialUsd) / kitsData.cashea.cuotas);
  const diasInstalacion = system.dias + Math.ceil(kwp / 12);

  return {
    profile,
    zone,
    system,
    systemType: input.systemType,
    need: input.need,
    mode: input.mode,
    consumoMensualKwh: round(consumoMensualKwh),
    kwp,
    paneles,
    potenciaPanelW,
    areaM2,
    bateriaKwh,
    monthlyBillUsd,
    ahorroMensualUsd,
    roiMeses,
    totalUsd,
    inicialUsd,
    cuotaUsd,
    cuotas: kitsData.cashea.cuotas,
    diasInstalacion,
    lines,
    aviso: kitsData.aviso,
  };
}

export function deriveBudgetRange(totalUsd: number): BudgetRange {
  if (totalUsd <= 3000) return "under_3000";
  if (totalUsd <= 7000) return "3000_7000";
  if (totalUsd <= 15000) return "7000_15000";
  return "over_15000";
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("es-VE", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(amount: number, decimals = 0): string {
  return new Intl.NumberFormat("es-VE", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(amount);
}

export function buildQuoteWhatsappLink(
  quote: SolarQuote,
  contact: { fullName: string; whatsapp: string; email: string },
): string {
  const text = [
    "Hola Apex Solar, quiero agendar una visita técnica.",
    `Nombre: ${contact.fullName || "—"}`,
    `WhatsApp: ${contact.whatsapp || "—"}`,
    `Correo: ${contact.email || "—"}`,
    `Ciudad: ${quote.zone.ciudad}, ${quote.zone.estado}`,
    `Sistema: ${SYSTEM_LABELS[quote.systemType]} · ${quote.kwp} kWp · ${quote.paneles} paneles`,
    `Necesidad: ${NEED_LABELS[quote.need]}`,
    `Inversión estimada: ${formatUsd(quote.totalUsd)} USD`,
    `Cashea: inicial ${formatUsd(quote.inicialUsd)} + ${quote.cuotas} cuotas de ${formatUsd(quote.cuotaUsd)}`,
    `Ahorro mensual estimado: ${formatUsd(quote.ahorroMensualUsd)} USD`,
    "",
    "Cotización de demostración, sujeta a visita técnica.",
  ].join("\n");
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export interface SolarDataIssue {
  path: string;
  message: string;
}

export function validateSolarData(): SolarDataIssue[] {
  const issues: SolarDataIssue[] = [];
  if (!Array.isArray(zonas) || zonas.length === 0) {
    issues.push({ path: "zonas", message: "Debe existir al menos una zona." });
  }
  for (const zone of zonas) {
    if (!zone.id || !zone.ciudad) {
      issues.push({ path: `zonas.${zone.id ?? "?"}`, message: "Falta id o ciudad." });
    }
    if (!Number.isFinite(zone.produccionKwhKwpAnio) || zone.produccionKwhKwpAnio <= 0) {
      issues.push({
        path: `zonas.${zone.id}.produccionKwhKwpAnio`,
        message: "La producción anual debe ser mayor que cero.",
      });
    }
  }
  if (!Array.isArray(perfiles) || perfiles.length === 0) {
    issues.push({ path: "perfiles", message: "Debe existir al menos un perfil." });
  }
  for (const profile of perfiles) {
    const range = profile.consumoMensualKwh;
    if (!range || range.min <= 0 || range.max <= range.min) {
      issues.push({
        path: `perfiles.${profile.id}.consumoMensualKwh`,
        message: "El rango de consumo no es válido.",
      });
    }
    if (!getProfilesForProperty(profile.tipoPropiedad).some((item) => item.id === profile.id)) {
      issues.push({
        path: `perfiles.${profile.id}.tipoPropiedad`,
        message: "Tipo de propiedad inválido.",
      });
    }
  }
  for (const [key, system] of Object.entries(sistemas)) {
    if (!Number.isFinite(system.factorCosto) || system.factorCosto <= 0) {
      issues.push({ path: `sistemas.${key}.factorCosto`, message: "Factor inválido." });
    }
    if (!Number.isFinite(system.cobertura) || system.cobertura <= 0) {
      issues.push({ path: `sistemas.${key}.cobertura`, message: "Cobertura inválida." });
    }
  }
  return issues;
}

if (process.env.NODE_ENV !== "production") {
  const issues = validateSolarData();
  if (issues.length > 0) {
    console.warn("[apex-solar] Datos solares con observaciones:", issues);
  }
}
