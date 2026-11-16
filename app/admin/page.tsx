"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Lead, LeadStatus } from "@/lib/leads";
import {
  decodeLeadFromHandoff,
  getLeads,
  importHandoffLead,
  resetDemo,
  subscribeToLeadChanges,
  updateStatus,
} from "@/lib/leads";
import PinGate from "@/components/admin/PinGate";
import AdminHeader, { EmptyState } from "@/components/admin/AdminHeader";
import FilterBar, { applyFilters, DEFAULT_FILTERS, type Filters } from "@/components/admin/FilterBar";
import LeadTable from "@/components/admin/LeadTable";
import LeadDrawer from "@/components/admin/LeadDrawer";

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [handoffNotice, setHandoffNotice] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    if (new URLSearchParams(window.location.search).get("demo") === "1") {
      setUnlocked(true);
    } else if (window.sessionStorage.getItem("apex_admin_unlocked") === "1") {
      setUnlocked(true);
    }
  }, []);

  const refresh = useCallback(async () => {
    setSyncing(true);
    const current = await getLeads();
    setLeads(current);
    setSyncing(false);
  }, []);

  useEffect(() => {
    if (!mounted || !unlocked) return;
    const hash = window.location.hash;
    if (hash.startsWith("#lead=")) {
      const lead = decodeLeadFromHandoff(hash.slice("#lead=".length));
      if (lead) {
        if (importHandoffLead(lead)) {
          setHandoffNotice(
            `Lead de ${lead.fullName} importado desde la landing de otro navegador.`,
          );
        } else {
          setHandoffNotice(`El lead de ${lead.fullName} ya estaba registrado en el panel.`);
        }
        window.history.replaceState(null, "", "/admin");
      } else {
        setHandoffNotice("El enlace de traspaso no contenía un registro válido.");
      }
    }
    refresh();
    const unsubscribe = subscribeToLeadChanges(refresh);
    return unsubscribe;
  }, [mounted, unlocked, refresh]);

  function unlock() {
    window.sessionStorage.setItem("apex_admin_unlocked", "1");
    setUnlocked(true);
  }

  async function handleStatusChange(id: string, status: LeadStatus) {
    const success = await updateStatus(id, status);
    if (success) {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === id
            ? { ...lead, status, updatedAt: new Date().toISOString() }
            : lead,
        ),
      );
      setSelectedLead((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
    } else {
      window.alert("No se pudo actualizar el estado: el almacenamiento del navegador no está disponible.");
    }
  }

  async function handleResetDemo() {
    setResetConfirmOpen(false);
    const success = await resetDemo();
    if (success) {
      await refresh();
    } else {
      window.alert("No se pudo restablecer los datos demo: el almacenamiento del navegador no está disponible.");
    }
  }

  const filteredLeads = useMemo(() => applyFilters(leads, filters), [leads, filters]);
  const cities = useMemo(
    () => Array.from(new Set(leads.map((lead) => lead.city))).sort(),
    [leads],
  );

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-solar-500 border-t-transparent" />
      </div>
    );
  }

  if (!unlocked) {
    return <PinGate onUnlock={unlock} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader
        leads={leads}
        syncing={syncing}
        onResetDemo={() => setResetConfirmOpen(true)}
      />
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8">
        {handoffNotice ? (
          <p
            role="status"
            className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
          >
            {handoffNotice}
          </p>
        ) : null}
        <FilterBar filters={filters} onChange={setFilters} cities={cities} />
        {leads.length === 0 ? (
          <EmptyState onLoadDemo={handleResetDemo} />
        ) : (
          <LeadTable
            leads={filteredLeads}
            onStatusChange={handleStatusChange}
            onOpen={(lead) => setSelectedLead(lead)}
          />
        )}
      </main>
      {selectedLead ? (
        <LeadDrawer
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onStatusChange={handleStatusChange}
        />
      ) : null}
      {resetConfirmOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirmar restablecimiento de datos demo"
          onClick={() => setResetConfirmOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-navy-950">Restablecer Datos Demo</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">
              Se restaurarán los 5 leads de demostración. Los leads marcados como{" "}
              <span className="font-semibold">DEMO</span> se eliminarán; los leads reales
              capturados desde la landing pública <span className="font-semibold">se conservan</span>.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleResetDemo}
                className="rounded-lg bg-solar-500 px-4 py-2 text-sm font-semibold text-navy-950 transition hover:bg-solar-400"
              >
                Restablecer
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
