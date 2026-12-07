import type { PropertyType } from "@/lib/leads";

export const TRACKING_STORAGE_KEY = "apex_solar_tracking";
export const TRACKING_SCHEMA_VERSION = 1;
export const TRACKING_SEED_MARKER_KEY = "apex_solar_tracking_seeded";

export type TrackingStage = 0 | 1 | 2 | 3 | 4;

export interface TrackingLog {
  at: string;
  stage: TrackingStage;
  note: string;
}

export interface TrackingProject {
  id: string;
  code: string;
  fullName: string;
  city: string;
  propertyType: PropertyType;
  systemSummary: string;
  kwp: number;
  stage: TrackingStage;
  estimatedDelivery: string;
  createdAt: string;
  updatedAt: string;
  isDemo: boolean;
  logs: TrackingLog[];
}

interface TrackingEnvelope {
  schemaVersion: number;
  projects: TrackingProject[];
}

export const TRACKING_STAGES: {
  stage: TrackingStage;
  title: string;
  description: string;
}[] = [
  {
    stage: 0,
    title: "Recepción y Pre-evaluación",
    description: "Recibimos tu solicitud y validamos el perfil energético de la propiedad.",
  },
  {
    stage: 1,
    title: "Visita Técnica y Medición",
    description: "El equipo mide el área disponible, revisa el tablero y confirma el alcance.",
  },
  {
    stage: 2,
    title: "Ingeniería y Diseño del Sistema",
    description: "Dimensionamos paneles, inversor, protecciones y estructura.",
  },
  {
    stage: 3,
    title: "Instalación y Montaje",
    description: "Montaje de estructura, paneles, cableado y puesta en marcha.",
  },
  {
    stage: 4,
    title: "Inspección, Encendido y Entrega",
    description: "Pruebas finales, monitoreo y entrega documentada del sistema.",
  },
];

function isoDaysFromNow(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
}

function makeLog(stage: TrackingStage, note: string, daysAgo = 0): TrackingLog {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return { at: date.toISOString(), stage, note };
}

export const DEMO_PROJECTS: TrackingProject[] = [
  {
    id: "20000000-0000-4000-8000-000000000001",
    code: "APX-001",
    fullName: "María Fernanda López",
    city: "Caracas",
    propertyType: "house",
    systemSummary: "Híbrido con batería · 4.8 kWp · 9 paneles",
    kwp: 4.8,
    stage: 2,
    estimatedDelivery: isoDaysFromNow(9),
    createdAt: isoDaysFromNow(-18),
    updatedAt: isoDaysFromNow(-1),
    isDemo: true,
    logs: [
      makeLog(0, "Solicitud recibida. Perfil residencial validado.", 18),
      makeLog(1, "Visita técnica completada. Techo viable y tablero revisado.", 12),
      makeLog(2, "Diseño aprobado por ingeniería. Se inicia coordinación de instalación.", 1),
    ],
  },
  {
    id: "20000000-0000-4000-8000-000000000002",
    code: "APX-002",
    fullName: "Inversiones Valcentro C.A.",
    city: "Valencia",
    propertyType: "business",
    systemSummary: "On-Grid · 12.4 kWp · 23 paneles",
    kwp: 12.4,
    stage: 1,
    estimatedDelivery: isoDaysFromNow(16),
    createdAt: isoDaysFromNow(-9),
    updatedAt: isoDaysFromNow(-2),
    isDemo: true,
    logs: [
      makeLog(0, "Pre-evaluación comercial registrada. Consumo validado.", 9),
      makeLog(1, "Visita técnica agendada para levantamiento de cargas.", 2),
    ],
  },
  {
    id: "20000000-0000-4000-8000-000000000003",
    code: "APX-003",
    fullName: "Planta Maracaibo Solar",
    city: "Maracaibo",
    propertyType: "industry",
    systemSummary: "Off-Grid · 28.6 kWp · 52 paneles · batería 18 kWh",
    kwp: 28.6,
    stage: 4,
    estimatedDelivery: isoDaysFromNow(1),
    createdAt: isoDaysFromNow(-42),
    updatedAt: isoDaysFromNow(-1),
    isDemo: true,
    logs: [
      makeLog(0, "Recepción de solicitud industrial y documentación.", 42),
      makeLog(1, "Medición en sitio completada. Área de techo confirmada.", 34),
      makeLog(2, "Ingeniería y diseño aprobados. Estructura y protecciones definidas.", 25),
      makeLog(3, "Instalación y montaje finalizados. Pruebas de producción realizadas.", 7),
      makeLog(4, "Inspección final aprobada. Sistema encendido y listo para entrega.", 1),
    ],
  },
];

function isValidProject(value: unknown): value is TrackingProject {
  if (typeof value !== "object" || value === null) return false;
  const project = value as Record<string, unknown>;
  return (
    typeof project.id === "string" &&
    typeof project.code === "string" &&
    typeof project.fullName === "string" &&
    typeof project.city === "string" &&
    typeof project.propertyType === "string" &&
    typeof project.systemSummary === "string" &&
    typeof project.kwp === "number" &&
    typeof project.stage === "number" &&
    project.stage >= 0 &&
    project.stage <= 4 &&
    typeof project.estimatedDelivery === "string" &&
    typeof project.createdAt === "string" &&
    typeof project.updatedAt === "string" &&
    typeof project.isDemo === "boolean" &&
    Array.isArray(project.logs)
  );
}

function readEnvelope(): TrackingEnvelope {
  try {
    const raw = window.localStorage.getItem(TRACKING_STORAGE_KEY);
    if (!raw) return { schemaVersion: TRACKING_SCHEMA_VERSION, projects: [] };
    const parsed = JSON.parse(raw) as Partial<TrackingEnvelope>;
    if (parsed.schemaVersion !== TRACKING_SCHEMA_VERSION || !Array.isArray(parsed.projects)) {
      window.localStorage.removeItem(TRACKING_STORAGE_KEY);
      return { schemaVersion: TRACKING_SCHEMA_VERSION, projects: [] };
    }
    return {
      schemaVersion: TRACKING_SCHEMA_VERSION,
      projects: parsed.projects.filter((project) => {
        if (isValidProject(project)) return true;
        console.warn("[apex-solar] Proyecto de tracking inválido descartado:", project);
        return false;
      }),
    };
  } catch (error) {
    console.warn("[apex-solar] Datos de tracking corruptos:", error);
    try {
      window.localStorage.removeItem(TRACKING_STORAGE_KEY);
    } catch {
      // storage inaccesible
    }
    return { schemaVersion: TRACKING_SCHEMA_VERSION, projects: [] };
  }
}

function writeEnvelope(envelope: TrackingEnvelope): boolean {
  try {
    window.localStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(envelope));
    window.localStorage.setItem(TRACKING_SEED_MARKER_KEY, "1");
    return true;
  } catch (error) {
    console.warn("[apex-solar] No se pudo escribir tracking en localStorage:", error);
    return false;
  }
}

function emitChange() {
  window.dispatchEvent(new StorageEvent("storage", { key: TRACKING_STORAGE_KEY }));
}

function ensureSeeded(): void {
  if (window.localStorage.getItem(TRACKING_SEED_MARKER_KEY)) return;
  const envelope = readEnvelope();
  if (envelope.projects.length === 0) {
    writeEnvelope({ schemaVersion: TRACKING_SCHEMA_VERSION, projects: [...DEMO_PROJECTS] });
  } else {
    window.localStorage.setItem(TRACKING_SEED_MARKER_KEY, "1");
  }
}

export async function getTrackingProjects(): Promise<TrackingProject[]> {
  ensureSeeded();
  return readEnvelope().projects;
}

export async function findTrackingProject(code: string): Promise<TrackingProject | null> {
  ensureSeeded();
  const normalized = code.trim().toUpperCase();
  return (
    readEnvelope().projects.find(
      (project) =>
        project.code.toUpperCase() === normalized ||
        project.id.toUpperCase() === normalized,
    ) ?? null
  );
}

export async function createTrackingProject(input: {
  fullName: string;
  city: string;
  propertyType: PropertyType;
  systemSummary: string;
  kwp: number;
  estimatedDelivery?: string;
}): Promise<TrackingProject | null> {
  ensureSeeded();
  const envelope = readEnvelope();
  const now = new Date();
  const code = `APX-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
  const project: TrackingProject = {
    id: crypto.randomUUID(),
    code,
    fullName: input.fullName.trim() || "Proyecto Apex Solar",
    city: input.city,
    propertyType: input.propertyType,
    systemSummary: input.systemSummary,
    kwp: input.kwp,
    stage: 0,
    estimatedDelivery: input.estimatedDelivery ?? isoDaysFromNow(14),
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    isDemo: false,
    logs: [
      {
        at: now.toISOString(),
        stage: 0,
        note: "Solicitud recibida desde el configurador. Proyecto creado para seguimiento.",
      },
    ],
  };
  if (!writeEnvelope({ schemaVersion: TRACKING_SCHEMA_VERSION, projects: [project, ...envelope.projects] })) {
    return null;
  }
  emitChange();
  return project;
}

export async function advanceTrackingProject(code: string): Promise<TrackingProject | null> {
  const envelope = readEnvelope();
  const project = envelope.projects.find(
    (item) => item.code.toUpperCase() === code.trim().toUpperCase(),
  );
  if (!project || project.stage >= 4) return null;

  const nextStage = (project.stage + 1) as TrackingStage;
  const now = new Date().toISOString();
  const stageInfo = TRACKING_STAGES[nextStage];
  const updated: TrackingProject = {
    ...project,
    stage: nextStage,
    updatedAt: now,
    estimatedDelivery:
      nextStage >= 4 ? now : project.estimatedDelivery,
    logs: [
      ...project.logs,
      {
        at: now,
        stage: nextStage,
        note: `Avance de etapa: ${stageInfo.title}. ${stageInfo.description}`,
      },
    ],
  };
  const projects = envelope.projects.map((item) =>
    item.code === project.code ? updated : item,
  );
  if (!writeEnvelope({ schemaVersion: TRACKING_SCHEMA_VERSION, projects })) return null;
  emitChange();
  return updated;
}

export async function resetTrackingDemo(): Promise<boolean> {
  const envelope = readEnvelope();
  const kept = envelope.projects.filter((project) => !project.isDemo);
  if (!writeEnvelope({ schemaVersion: TRACKING_SCHEMA_VERSION, projects: [...DEMO_PROJECTS, ...kept] })) {
    return false;
  }
  emitChange();
  return true;
}

export function subscribeToTrackingChanges(callback: () => void): () => void {
  const handler = (event: StorageEvent) => {
    if (event.key === null || event.key === TRACKING_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handler);
  window.addEventListener("focus", callback);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("focus", callback);
  };
}

export function formatTrackingDate(iso: string): string {
  return new Intl.DateTimeFormat("es-VE", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export function formatTrackingDay(iso: string): string {
  return new Intl.DateTimeFormat("es-VE", {
    dateStyle: "long",
  }).format(new Date(iso));
}
