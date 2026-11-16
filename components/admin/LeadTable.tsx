"use client";

import type { Lead, LeadStatus } from "@/lib/leads";
import {
  BUDGET_LABELS,
  STATUS_LABELS,
  TIMELINE_LABELS,
  computePriority,
  formatDateTime,
} from "@/lib/leads";
import PriorityBadge from "@/components/PriorityBadge";
import StatusSelect from "@/components/StatusSelect";

interface LeadTableProps {
  leads: Lead[];
  onStatusChange: (id: string, status: LeadStatus) => void;
  onOpen: (lead: Lead) => void;
}

function MobileCard({ lead, onStatusChange, onOpen }: Omit<LeadTableProps, "leads"> & { lead: Lead }) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-navy-950">{lead.fullName}</p>
          <p className="text-sm text-gray-500">{lead.whatsapp}</p>
          <p className="text-sm text-gray-500">{lead.city}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <PriorityBadge priority={computePriority(lead)} />
          {lead.isDemo ? <DemoBadge /> : null}
        </div>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-gray-500">
        <div>
          <dt className="font-medium text-gray-700">Presupuesto</dt>
          <dd>{BUDGET_LABELS[lead.budget]}</dd>
        </div>
        <div>
          <dt className="font-medium text-gray-700">Fecha deseada</dt>
          <dd>{TIMELINE_LABELS[lead.timeline]}</dd>
        </div>
      </dl>
      <div className="mt-3 flex items-center justify-between gap-2">
        <StatusSelect
          value={lead.status}
          onChange={(status) => onStatusChange(lead.id, status)}
        />
        <ManageButton onClick={() => onOpen(lead)} />
      </div>
    </article>
  );
}

function DemoBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-gray-200 px-2 py-0.5 text-[10px] font-bold tracking-wide text-gray-600">
      DEMO
    </span>
  );
}

function ManageButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-lg border border-navy-800 px-3 py-1.5 text-sm font-medium text-navy-950 transition hover:bg-gray-50"
    >
      Gestionar / Guiones
    </button>
  );
}

export default function LeadTable({ leads, onStatusChange, onOpen }: LeadTableProps) {
  if (leads.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">
        Ningún lead coincide con los filtros aplicados. Ajusta los criterios de búsqueda.
      </div>
    );
  }
  return (
    <>
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50 text-left text-xs font-semibold tracking-wide text-gray-500 uppercase">
            <tr>
              <th scope="col" className="px-4 py-3">Cliente</th>
              <th scope="col" className="px-4 py-3">Lugar</th>
              <th scope="col" className="px-4 py-3">Presupuesto</th>
              <th scope="col" className="px-4 py-3">Fecha Deseada</th>
              <th scope="col" className="px-4 py-3">Prioridad</th>
              <th scope="col" className="px-4 py-3">Estado Operativo</th>
              <th scope="col" className="px-4 py-3">
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div>
                      <p className="font-medium text-navy-950">{lead.fullName}</p>
                      <p className="text-xs text-gray-500">{lead.whatsapp}</p>
                    </div>
                    {lead.isDemo ? <DemoBadge /> : null}
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-700">{lead.city}</td>
                <td className="px-4 py-3 whitespace-nowrap text-gray-700">
                  {BUDGET_LABELS[lead.budget]}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-gray-700">
                  {TIMELINE_LABELS[lead.timeline]}
                </td>
                <td className="px-4 py-3">
                  <PriorityBadge priority={computePriority(lead)} />
                </td>
                <td className="px-4 py-3">
                  <StatusSelect
                    value={lead.status}
                    onChange={(status) => onStatusChange(lead.id, status)}
                  />
                </td>
                <td className="px-4 py-3 text-right">
                  <ManageButton onClick={() => onOpen(lead)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-4 md:hidden">
        {leads.map((lead) => (
          <MobileCard key={lead.id} lead={lead} onStatusChange={onStatusChange} onOpen={onOpen} />
        ))}
      </div>
      <p className="text-xs text-gray-400">
        Mostrando {leads.length} lead{leads.length === 1 ? "" : "s"} · Los presupuestos y
        fechas se muestran según sus etiquetas originales ({STATUS_LABELS.pending_review} es
        el estado inicial).
      </p>
    </>
  );
}

export function LeadMeta({ lead }: { lead: Lead }) {
  return (
    <p className="text-xs text-gray-400">
      Registrado: {formatDateTime(lead.createdAt)} · Última actualización:{" "}
      {formatDateTime(lead.updatedAt)}
    </p>
  );
}
