"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  MapPin,
  RefreshCw,
  ScanLine,
  Search,
  Sun,
  Wrench,
} from "lucide-react";
import {
  TRACKING_STAGES,
  advanceTrackingProject,
  findTrackingProject,
  formatTrackingDate,
  getTrackingProjects,
  formatTrackingDay,
  resetTrackingDemo,
  subscribeToTrackingChanges,
  type TrackingProject,
} from "@/lib/tracking";
import {
  ClayBadge,
  ClayButton,
  ClayCard,
  ClaySectionHeading,
} from "@/components/ui/clay";

const DEMO_CODES = [
  { code: "APX-001", label: "Casa López", sub: "Caracas · Residencial" },
  { code: "APX-002", label: "Valcentro C.A.", sub: "Valencia · Comercio" },
  { code: "APX-003", label: "Planta Maracaibo", sub: "Maracaibo · Industria" },
];

export default function TrackingSection() {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("APX-001");
  const [project, setProject] = useState<TrackingProject | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [advancing, setAdvancing] = useState(false);

  const search = useCallback(async (code: string) => {
    const found = await findTrackingProject(code);
    setProject(found);
    setNotFound(!found);
  }, []);

  useEffect(() => {
    let active = true;
    setMounted(true);
    const loadInitial = async () => {
      const projects = await getTrackingProjects();
      const preferred =
        projects.find((item) => !item.isDemo) ??
        projects.find((item) => item.code === "APX-001") ??
        projects[0];
      if (!active) return;
      const code = preferred?.code ?? "APX-001";
      setQuery(code);
      await search(code);
    };
    void loadInitial();
    return () => {
      active = false;
    };
  }, [search]);

  useEffect(() => {
    const handleTrackEvent = (event: Event) => {
      const code = (event as CustomEvent<{ code?: string }>).detail?.code;
      if (!code) return;
      setQuery(code);
      void search(code);
    };
    window.addEventListener("apex:track", handleTrackEvent);
    return () => window.removeEventListener("apex:track", handleTrackEvent);
  }, [search]);

  useEffect(() => {
    if (!mounted) return;
    const refresh = () => {
      if (project) search(project.code);
    };
    return subscribeToTrackingChanges(refresh);
  }, [mounted, project, search]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(query.trim().toUpperCase());
    await search(query);
  }

  async function selectDemo(code: string) {
    setQuery(code);
    await search(code);
  }

  async function advance() {
    if (!project || project.stage >= 4) return;
    setAdvancing(true);
    const updated = await advanceTrackingProject(project.code);
    if (updated) setProject(updated);
    setAdvancing(false);
  }

  async function restoreDemo() {
    await resetTrackingDemo();
    await search("APX-001");
  }

  return (
    <section id="rastreo" className="relative overflow-hidden bg-[#f7f1e8] py-16 sm:py-20">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.18),transparent_68%)] blur-2xl" />
      <div className="relative mx-auto max-w-6xl px-4">
        <ClaySectionHeading
          eyebrow="Rastreo en vivo"
          title="Sigue tu proyecto solar paso a paso"
          description="Consulta el avance por código de proyecto. El modo demo te permite simular la actualización de etapa desde el portafolio."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <ClayCard className="p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-solar-500/15 text-solar-600">
                <ScanLine className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy-950">Buscar proyecto</h3>
                <p className="text-xs text-slate-500">Código de proyecto</p>
              </div>
            </div>

            <form onSubmit={onSubmit} className="mt-5">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-navy-950">
                  Código de proyecto
                </span>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Ej. APX-001"
                    className="clay-input pl-9 font-mono uppercase"
                    aria-label="Código de proyecto"
                  />
                </div>
              </label>
              <ClayButton type="submit" className="mt-3 w-full">
                Rastrear mi proyecto
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ClayButton>
            </form>

            <div className="clay-divider my-5" />
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Demos rápidas
            </p>
            <div className="mt-2 grid gap-2">
              {DEMO_CODES.map((demo) => (
                <button
                  key={demo.code}
                  type="button"
                  onClick={() => selectDemo(demo.code)}
                  className="clay-option flex items-center justify-between gap-3 px-3 py-2.5 text-left"
                >
                  <span>
                    <span className="block font-mono text-xs font-bold text-navy-950">{demo.code}</span>
                    <span className="block text-[11px] text-slate-500">{demo.label} · {demo.sub}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-solar-600" aria-hidden />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={restoreDemo}
              className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-slate-500 underline underline-offset-4 transition hover:text-solar-600"
            >
              <RefreshCw className="h-3 w-3" aria-hidden />
              Restaurar demos
            </button>
          </ClayCard>

          <div>
            {mounted && project ? (
              <ClayCard className="overflow-hidden p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-solar-600">{project.code}</span>
                      <ClayBadge tone="green">
                        <CheckCircle2 className="h-3 w-3" aria-hidden />
                        {TRACKING_STAGES[project.stage].title}
                      </ClayBadge>
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-navy-950">{project.fullName}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      {project.city}
                      <span className="text-slate-300">·</span>
                      {project.systemSummary}
                    </p>
                  </div>
                  <div className="clay-inset px-3 py-2 text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Entrega estimada</p>
                    <p className="mt-0.5 text-sm font-bold text-navy-950">{formatTrackingDay(project.estimatedDelivery)}</p>
                  </div>
                </div>

                <div className="mt-5" aria-live="polite">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    <span>Progreso del proyecto</span>
                    <span>{Math.round(((project.stage + 1) / TRACKING_STAGES.length) * 100)} %</span>
                  </div>
                  <div className="clay-inset mt-2 h-3 overflow-hidden rounded-full p-0.5">
                    <div
                      className="energy-flow h-full rounded-full bg-solar-gradient shadow-[0_0_12px_rgba(245,158,11,0.45)] transition-all duration-500"
                      style={{ width: `${((project.stage + 1) / TRACKING_STAGES.length) * 100}%` }}
                    />
                  </div>
                </div>

                <ol className="mt-6 space-y-1">
                  {TRACKING_STAGES.map((stage) => {
                    const completed = project.stage > stage.stage;
                    const current = project.stage === stage.stage;
                    const log = [...project.logs].reverse().find((entry) => entry.stage === stage.stage);
                    return (
                      <li key={stage.stage} className="relative flex gap-3 pb-5 last:pb-0">
                        {stage.stage < TRACKING_STAGES.length - 1 ? (
                          <span
                            aria-hidden
                            className={`absolute left-[15px] top-8 h-[calc(100%_-_1.25rem)] w-px ${
                              completed ? "bg-solar-500/60" : "bg-clay-shadow/20"
                            }`}
                          />
                        ) : null}
                        <span
                          className={`relative z-10 mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                            completed
                              ? "bg-solar-500 text-navy-950 shadow-[0_0_14px_rgba(245,158,11,0.45)]"
                              : current
                                ? "bg-solar-500/15 text-solar-600 ring-2 ring-solar-500/40"
                                : "bg-clay-surface-2 text-slate-400"
                          }`}
                        >
                          {completed ? (
                            <CheckCircle2 className="h-4 w-4" aria-hidden />
                          ) : current ? (
                            <Sun className="h-4 w-4" aria-hidden />
                          ) : (
                            <Circle className="h-3.5 w-3.5" aria-hidden />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className={`text-sm font-bold ${current || completed ? "text-navy-950" : "text-slate-500"}`}>
                              {stage.stage + 1}. {stage.title}
                            </p>
                            {current ? <ClayBadge tone="solar">Etapa actual</ClayBadge> : null}
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{stage.description}</p>
                          {log ? (
                            <p className="mt-1.5 rounded-xl bg-white/60 px-2.5 py-1.5 text-[11px] leading-relaxed text-slate-600 ring-1 ring-clay-shadow/10">
                              <Clock className="mr-1 inline h-3 w-3 text-solar-600" aria-hidden />
                              {formatTrackingDate(log.at)} — {log.note}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-slate-400">
                    Última actualización: {formatTrackingDate(project.updatedAt)}
                  </p>
                  <ClayButton
                    type="button"
                    onClick={advance}
                    disabled={project.stage >= 4 || advancing}
                    variant="dark"
                  >
                    <Wrench className="h-4 w-4" aria-hidden />
                    {project.stage >= 4
                      ? "Proyecto entregado"
                      : advancing
                        ? "Actualizando…"
                        : "Simular avance de etapa (Modo Demo)"}
                  </ClayButton>
                </div>
              </ClayCard>
            ) : mounted && notFound ? (
              <ClayCard className="p-8 text-center">
                <p className="text-lg font-bold text-navy-950">No encontramos ese proyecto</p>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                  Revisa el código o prueba una de las demos rápidas. Los proyectos nuevos se crean
                  al enviar el configurador.
                </p>
              </ClayCard>
            ) : (
              <ClayCard className="p-8 text-center">
                <p className="text-sm text-slate-500">Cargando seguimiento…</p>
              </ClayCard>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
