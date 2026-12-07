export const LEADS_STORAGE_KEY = "apex_solar_leads";
export const CORRUPT_QUARANTINE_KEY = "apex_solar_leads.corrupt";
export const SEED_MARKER_KEY = "apex_solar_leads_seeded";
export const DRAFT_STORAGE_KEY = "apex_solar_draft";
export const ADMIN_PIN = "2580";

export const SCHEMA_VERSION = 1;

export type PropertyType = "house" | "business" | "industry";

export type BudgetRange = "under_3000" | "3000_7000" | "7000_15000" | "over_15000";

export type Timeline = "immediate" | "one_to_three_months" | "just_quoting";

export type LeadStatus = "pending_review" | "contacted" | "visit_scheduled" | "discarded";

export type Priority = "ALTA" | "MEDIA" | "BAJA";

export const PROPERTY_LABELS: Record<PropertyType, string> = {
  house: "Casa Residencial",
  business: "Comercio / Oficina",
  industry: "Industria / Bodega",
};

export const BUDGET_LABELS: Record<BudgetRange, string> = {
  under_3000: "Menos de $3,000",
  "3000_7000": "$3,000 – $7,000",
  "7000_15000": "$7,000 – $15,000",
  over_15000: "Más de $15,000",
};

export const TIMELINE_LABELS: Record<Timeline, string> = {
  immediate: "Inmediato (Este mes)",
  one_to_three_months: "1 a 3 meses",
  just_quoting: "Solo cotizando",
};

export const STATUS_LABELS: Record<LeadStatus, string> = {
  pending_review: "Pendiente de Revisión",
  contacted: "Contactado",
  visit_scheduled: "Visita Agendada",
  discarded: "Descartado",
};

export const STATUS_OPTIONS = Object.keys(STATUS_LABELS) as LeadStatus[];

export const BUDGET_REPRESENTATIVE: Record<BudgetRange, number> = {
  under_3000: 2999,
  "3000_7000": 7000,
  "7000_15000": 15000,
  over_15000: 15001,
};

export interface Lead {
  id: string;
  createdAt: string;
  updatedAt: string;
  isDemo: boolean;
  propertyType: PropertyType;
  city: string;
  monthlyBill: number;
  budget: BudgetRange;
  timeline: Timeline;
  fullName: string;
  whatsapp: string;
  email: string;
  status: LeadStatus;
  projectCode?: string;
  systemSummary?: string;
  estimatedUsd?: number;
}

interface LeadsEnvelope {
  schemaVersion: number;
  leads: Lead[];
}

export function computePriority(lead: Pick<Lead, "budget" | "timeline">): Priority {
  const representative = BUDGET_REPRESENTATIVE[lead.budget];
  const isImmediate = lead.timeline === "immediate";
  const isJustQuoting = lead.timeline === "just_quoting";
  if ((isImmediate && representative >= 7000) || representative > 15000) return "ALTA";
  if (isJustQuoting && representative < 3000) return "BAJA";
  return "MEDIA";
}

export function priorityRationale(lead: Pick<Lead, "budget" | "timeline">): string {
  const budget = BUDGET_LABELS[lead.budget];
  const timeline = TIMELINE_LABELS[lead.timeline];
  switch (computePriority(lead)) {
    case "ALTA":
      return `Prioridad ALTA: fecha deseada "${timeline}" con presupuesto ${budget}, o presupuesto superior a $15,000.`;
    case "BAJA":
      return `Prioridad BAJA: el cliente declaró "${timeline}" con presupuesto ${budget}.`;
    default:
      return `Prioridad MEDIA: combinación de "${timeline}" con presupuesto ${budget}.`;
  }
}

function isValidLead(value: unknown): value is Lead {
  if (typeof value !== "object" || value === null) return false;
  const lead = value as Record<string, unknown>;
  return (
    typeof lead.id === "string" &&
    typeof lead.createdAt === "string" &&
    typeof lead.updatedAt === "string" &&
    typeof lead.isDemo === "boolean" &&
    typeof lead.propertyType === "string" &&
    lead.propertyType in PROPERTY_LABELS &&
    typeof lead.city === "string" &&
    typeof lead.monthlyBill === "number" &&
    typeof lead.budget === "string" &&
    lead.budget in BUDGET_LABELS &&
    typeof lead.timeline === "string" &&
    lead.timeline in TIMELINE_LABELS &&
    typeof lead.fullName === "string" &&
    typeof lead.whatsapp === "string" &&
    typeof lead.email === "string" &&
    typeof lead.status === "string" &&
    lead.status in STATUS_LABELS &&
    (lead.projectCode === undefined || typeof lead.projectCode === "string") &&
    (lead.systemSummary === undefined || typeof lead.systemSummary === "string") &&
    (lead.estimatedUsd === undefined || typeof lead.estimatedUsd === "number")
  );
}

function readEnvelope(): LeadsEnvelope {
  try {
    const raw = window.localStorage.getItem(LEADS_STORAGE_KEY);
    if (!raw) return { schemaVersion: SCHEMA_VERSION, leads: [] };
    const parsed = JSON.parse(raw) as Partial<LeadsEnvelope>;
    if (parsed.schemaVersion !== SCHEMA_VERSION || !Array.isArray(parsed.leads)) {
      window.localStorage.setItem(CORRUPT_QUARANTINE_KEY, raw);
      window.localStorage.removeItem(LEADS_STORAGE_KEY);
      return { schemaVersion: SCHEMA_VERSION, leads: [] };
    }
    const valid = parsed.leads.filter((lead) => {
      if (isValidLead(lead)) return true;
      console.warn("[apex-solar] Registro inválido descartado al leer:", lead);
      return false;
    });
    return { schemaVersion: SCHEMA_VERSION, leads: valid };
  } catch (error) {
    console.warn("[apex-solar] Datos corruptos en localStorage:", error);
    try {
      const raw = window.localStorage.getItem(LEADS_STORAGE_KEY);
      if (raw) window.localStorage.setItem(CORRUPT_QUARANTINE_KEY, raw);
      window.localStorage.removeItem(LEADS_STORAGE_KEY);
    } catch {
      // storage inaccesible; continuar con lista vacía
    }
    return { schemaVersion: SCHEMA_VERSION, leads: [] };
  }
}

function writeEnvelope(envelope: LeadsEnvelope): boolean {
  try {
    window.localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(envelope));
    window.localStorage.setItem(SEED_MARKER_KEY, "1");
    return true;
  } catch (error) {
    console.warn("[apex-solar] No se pudo escribir en localStorage:", error);
    return false;
  }
}

function emitChange() {
  window.dispatchEvent(new StorageEvent("storage", { key: LEADS_STORAGE_KEY }));
}

export const DEMO_LEADS: Lead[] = [
  {
    id: "10000000-0000-4000-8000-000000000001",
    createdAt: "2026-11-03T09:15:00.000Z",
    updatedAt: "2026-11-03T09:15:00.000Z",
    isDemo: true,
    propertyType: "house",
    city: "Caracas",
    monthlyBill: 320,
    budget: "7000_15000",
    timeline: "immediate",
    fullName: "María Fernanda López",
    whatsapp: "+58 412 123 4567",
    email: "mf.lopez@correo.com",
    status: "pending_review",
    projectCode: "APX-001",
    systemSummary: "Híbrido con batería · 4.8 kWp · 9 paneles",
    estimatedUsd: 11800,
  },
  {
    id: "10000000-0000-4000-8000-000000000002",
    createdAt: "2026-11-05T14:40:00.000Z",
    updatedAt: "2026-11-06T10:05:00.000Z",
    isDemo: true,
    propertyType: "business",
    city: "Valencia",
    monthlyBill: 780,
    budget: "over_15000",
    timeline: "one_to_three_months",
    fullName: "Inversiones Valcentro C.A.",
    whatsapp: "+58 424 987 6543",
    email: "jorge.ramirez@negocio.com.ve",
    status: "contacted",
    projectCode: "APX-002",
    systemSummary: "On-Grid · 12.4 kWp · 23 paneles",
    estimatedUsd: 19600,
  },
  {
    id: "10000000-0000-4000-8000-000000000003",
    createdAt: "2026-11-08T11:20:00.000Z",
    updatedAt: "2026-11-08T11:20:00.000Z",
    isDemo: true,
    propertyType: "industry",
    city: "Maracaibo",
    monthlyBill: 950,
    budget: "over_15000",
    timeline: "immediate",
    fullName: "Planta Maracaibo Solar",
    whatsapp: "+58 414 554 3322",
    email: "operaciones@plantamaracaibo.com.ve",
    status: "visit_scheduled",
    projectCode: "APX-003",
    systemSummary: "Off-Grid · 28.6 kWp · 52 paneles · batería 18 kWh",
    estimatedUsd: 42800,
  },
  {
    id: "10000000-0000-4000-8000-000000000004",
    createdAt: "2026-11-12T16:55:00.000Z",
    updatedAt: "2026-11-12T16:55:00.000Z",
    isDemo: true,
    propertyType: "house",
    city: "Barquisimeto",
    monthlyBill: 120,
    budget: "under_3000",
    timeline: "just_quoting",
    fullName: "Luis Herrera",
    whatsapp: "+58 416 221 0099",
    email: "luis.herrera@correo.com",
    status: "pending_review",
  },
  {
    id: "10000000-0000-4000-8000-000000000005",
    createdAt: "2026-11-14T08:30:00.000Z",
    updatedAt: "2026-11-14T08:30:00.000Z",
    isDemo: true,
    propertyType: "business",
    city: "Mérida",
    monthlyBill: 450,
    budget: "3000_7000",
    timeline: "one_to_three_months",
    fullName: "Carmen Ruiz",
    whatsapp: "+58 414 778 6655",
    email: "carmen.ruiz@tienda.com.ve",
    status: "pending_review",
  },
];

function ensureSeeded(): void {
  if (window.localStorage.getItem(SEED_MARKER_KEY)) return;
  const envelope = readEnvelope();
  if (envelope.leads.length === 0) {
    writeEnvelope({ schemaVersion: SCHEMA_VERSION, leads: [...DEMO_LEADS] });
  } else {
    window.localStorage.setItem(SEED_MARKER_KEY, "1");
  }
}

export async function getLeads(): Promise<Lead[]> {
  ensureSeeded();
  return readEnvelope().leads;
}

export async function saveLead(
  input: Omit<Lead, "id" | "createdAt" | "updatedAt" | "isDemo" | "status">,
): Promise<{ ok: true; lead: Lead } | { ok: false; error: "storage_unavailable" }> {
  const envelope = readEnvelope();
  const now = new Date().toISOString();
  const lead: Lead = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    isDemo: false,
    status: "pending_review",
  };
  if (!writeEnvelope({ schemaVersion: SCHEMA_VERSION, leads: [lead, ...envelope.leads] })) {
    return { ok: false, error: "storage_unavailable" };
  }
  emitChange();
  return { ok: true, lead };
}

export async function updateStatus(id: string, status: LeadStatus): Promise<boolean> {
  const envelope = readEnvelope();
  const now = new Date().toISOString();
  const leads = envelope.leads.map((lead) =>
    lead.id === id ? { ...lead, status, updatedAt: now } : lead,
  );
  if (!writeEnvelope({ schemaVersion: SCHEMA_VERSION, leads })) return false;
  emitChange();
  return true;
}

export async function resetDemo(): Promise<boolean> {
  const envelope = readEnvelope();
  const kept = envelope.leads.filter((lead) => !lead.isDemo);
  if (!writeEnvelope({ schemaVersion: SCHEMA_VERSION, leads: [...DEMO_LEADS, ...kept] })) {
    return false;
  }
  emitChange();
  return true;
}

export async function clearAllLeads(): Promise<boolean> {
  if (!writeEnvelope({ schemaVersion: SCHEMA_VERSION, leads: [] })) return false;
  emitChange();
  return true;
}

export function subscribeToLeadChanges(callback: () => void): () => void {
  const handler = (event: StorageEvent) => {
    if (event.key === null || event.key === LEADS_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handler);
  window.addEventListener("focus", callback);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("focus", callback);
  };
}

export function encodeLeadForHandoff(lead: Lead): string {
  const json = JSON.stringify(lead);
  const base64 = btoa(encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_, p1: string) =>
    String.fromCharCode(parseInt(p1, 16)),
  ));
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeLeadFromHandoff(encoded: string): Lead | null {
  try {
    const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
    const json = decodeURIComponent(
      binary
        .split("")
        .map((char) => "%" + char.charCodeAt(0).toString(16).padStart(2, "0"))
        .join(""),
    );
    const lead = JSON.parse(json) as unknown;
    return isValidLead(lead) ? lead : null;
  } catch {
    return null;
  }
}

export function importHandoffLead(lead: Lead): boolean {
  const envelope = readEnvelope();
  if (envelope.leads.some((existing) => existing.id === lead.id)) return false;
  const now = new Date().toISOString();
  const imported: Lead = { ...lead, updatedAt: now };
  return writeEnvelope({ schemaVersion: SCHEMA_VERSION, leads: [imported, ...envelope.leads] });
}

export function exportLeadsJson(leads: Lead[]): string {
  return JSON.stringify(
    { schemaVersion: SCHEMA_VERSION, exportedAt: new Date().toISOString(), leads },
    null,
    2,
  );
}

export interface QuoteDraft {
  savedAt: string;
  propertyType: PropertyType;
  city: string;
  monthlyBill: number;
  budget: BudgetRange;
  timeline: Timeline;
  fullName: string;
  whatsapp: string;
  email: string;
  step: number;
}

export function saveQuoteDraft(draft: Omit<QuoteDraft, "savedAt">): void {
  try {
    window.localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({ ...draft, savedAt: new Date().toISOString() } satisfies QuoteDraft),
    );
  } catch {
    // borrador best-effort; nunca bloquea el flujo
  }
}

export function loadQuoteDraft(): QuoteDraft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const draft = JSON.parse(raw) as QuoteDraft;
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - new Date(draft.savedAt).getTime() > sevenDaysMs) {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      return null;
    }
    return draft;
  } catch {
    return null;
  }
}

export function clearQuoteDraft(): void {
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // ignorar
  }
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("es-VE", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat("es-VE", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}
