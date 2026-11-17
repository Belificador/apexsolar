"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Download,
  RotateCcw,
  ArrowLeft,
  MessageSquareText,
  Loader2,
  Link2,
  Check,
} from "lucide-react";
import type { Lead } from "@/lib/leads";
import { STATUS_LABELS, exportLeadsJson } from "@/lib/leads";
import { buildDirectFormUrl } from "@/lib/scripts";
import KpiCards from "@/components/admin/KpiCards";

interface AdminHeaderProps {
  leads: Lead[];
  syncing: boolean;
  onResetDemo: () => void;
}

export default function AdminHeader({ leads, syncing, onResetDemo }: AdminHeaderProps) {
  const [linkCopied, setLinkCopied] = useState(false);

  function downloadExport() {
    const blob = new Blob([exportLeadsJson(leads)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `apex_solar_leads_${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function copyFormLink() {
    const formUrl = buildDirectFormUrl(window.location.origin);
    try {
      await navigator.clipboard.writeText(formUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      window.prompt("Copia el enlace directo del formulario:", formUrl);
    }
  }

  return (
    <header className="border-b border-navy-800/40 bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Panel de Personal Operativo</h1>
            <p className="mt-1 text-sm text-gray-400">
              Gestión de leads de Apex Solar — revisa, filtra y contacta por lugar,
              presupuesto y fecha.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyFormLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy-800 px-3 py-2 text-sm text-gray-200 transition hover:bg-navy-900"
            >
              {linkCopied ? (
                <>
                  <Check className="h-4 w-4 text-green-500" aria-hidden />
                  Enlace copiado
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4" aria-hidden />
                  Copiar enlace del formulario
                </>
              )}
            </button>
            <button
              type="button"
              onClick={downloadExport}
              disabled={leads.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy-800 px-3 py-2 text-sm text-gray-200 transition hover:bg-navy-900 disabled:opacity-40"
            >
              <Download className="h-4 w-4" aria-hidden />
              Exportar JSON
            </button>
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy-800 px-3 py-2 text-sm text-gray-200 transition hover:bg-navy-900"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Restablecer Datos Demo
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-solar-500 px-3 py-2 text-sm font-semibold text-navy-950 transition hover:bg-solar-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Volver a la Landing Pública
            </Link>
          </div>
        </div>
        <div className="mt-6">
          <KpiCards leads={leads} />
        </div>
        {syncing ? (
          <p className="mt-3 flex items-center gap-2 text-xs text-gray-400">
            <Loader2 className="h-3 w-3 animate-spin" aria-hidden />
            Sincronizando cambios de localStorage…
          </p>
        ) : (
          <p className="mt-3 flex items-center gap-2 text-xs text-gray-500">
            <MessageSquareText className="h-3 w-4" aria-hidden />
            Los cambios de estado y los leads nuevos de este navegador aparecen al instante.
          </p>
        )}
      </div>
    </header>
  );
}

export function EmptyState({ onLoadDemo }: { onLoadDemo: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
      <p className="text-lg font-semibold text-navy-950">No hay leads registrados</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        El panel está vacío porque se eliminaron todos los registros. Puedes cargar datos
        de demostración o registrar leads desde la landing pública.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onLoadDemo}
          className="inline-flex items-center gap-1.5 rounded-lg bg-solar-500 px-4 py-2 text-sm font-semibold text-navy-950 transition hover:bg-solar-400"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Cargar datos de demostración
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          Ir a la landing pública
        </Link>
      </div>
    </div>
  );
}

export function StatusLegend() {
  return (
    <p className="text-xs text-gray-500">
      Estados disponibles: {Object.values(STATUS_LABELS).join(" · ")}
    </p>
  );
}
