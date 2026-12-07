"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, Copy, Check, MessageCircle, ShieldQuestion, Link2, Send } from "lucide-react";
import type { Lead } from "@/lib/leads";
import {
  BUDGET_LABELS,
  PROPERTY_LABELS,
  STATUS_LABELS,
  TIMELINE_LABELS,
  computePriority,
  formatMoney,
  priorityRationale,
} from "@/lib/leads";
import {
  WHATSAPP_SCRIPTS,
  buildWhatsappDeepLink,
  buildDirectFormUrl,
  buildFormInviteDeepLink,
} from "@/lib/scripts";
import PriorityBadge from "@/components/PriorityBadge";
import StatusSelect from "@/components/StatusSelect";
import { LeadMeta } from "@/components/admin/LeadTable";

interface LeadDrawerProps {
  lead: Lead;
  onClose: () => void;
  onStatusChange: (id: string, status: Lead["status"]) => void;
}

function ScriptCard({ lead, script }: { lead: Lead; script: (typeof WHATSAPP_SCRIPTS)[number] }) {
  const [copied, setCopied] = useState(false);
  const text = script.body(lead);
  const deepLink = buildWhatsappDeepLink(lead, script);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copia el guion manualmente:", text);
    }
  }

  return (
    <div className="clay-card-soft p-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-navy-950">{script.title}</h4>
        <a
          href={deepLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-green-500"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden />
          Enviar por WhatsApp
        </a>
      </div>
      <p className="mt-2 text-xs leading-relaxed whitespace-pre-line text-gray-700">{text}</p>
      <button
        type="button"
        onClick={copy}
        className="clay-btn px-2.5 py-1.5 text-xs"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-green-600" aria-hidden />
            Copiado
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden />
            Copiar guion
          </>
        )}
      </button>
    </div>
  );
}

function DirectFormCard({ lead }: { lead: Lead }) {
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const formUrl = origin ? buildDirectFormUrl(origin) : "";

  async function copy() {
    if (!formUrl) return;
    try {
      await navigator.clipboard.writeText(formUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copia el enlace del configurador:", formUrl);
    }
  }

  return (
    <section className="clay-card-soft ring-1 ring-solar-500/20 p-4">
      <h4 className="flex items-center gap-1.5 text-sm font-semibold text-navy-950">
        <Link2 className="h-4 w-4 text-solar-600" aria-hidden />
        Ruta directa al configurador
      </h4>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
        Envía este enlace si el cliente prefiere no navegar la página principal: abre
        el configurador solar de inmediato.
      </p>
      <div className="mt-3 flex gap-2">
        <input
          readOnly
          value={formUrl}
          onFocus={(event) => event.currentTarget.select()}
          aria-label="Enlace directo al configurador solar"
          className="clay-input min-w-0 flex-1 px-2.5 py-1.5 text-xs"
        />
        <button
          type="button"
          onClick={copy}
          disabled={!formUrl}
          className="clay-btn-dark shrink-0 px-2.5 py-1.5 text-xs disabled:opacity-50"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-green-600" aria-hidden />
              Copiado
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden />
              Copiar enlace
            </>
          )}
        </button>
      </div>
      <a
        href={origin ? buildFormInviteDeepLink(lead, origin) : undefined}
        aria-disabled={!origin}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-500 aria-disabled:pointer-events-none aria-disabled:opacity-50"
      >
        <Send className="h-3.5 w-3.5" aria-hidden />
        Enviar configurador por WhatsApp a {lead.fullName.split(" ")[0]}
      </a>
    </section>
  );
}

export default function LeadDrawer({ lead, onClose, onStatusChange }: LeadDrawerProps) {
  const details = [
    { label: "Tipo de inmueble", value: PROPERTY_LABELS[lead.propertyType] },
    { label: "Ciudad / Zona", value: lead.city },
    { label: "Factura mensual estimada", value: lead.monthlyBill >= 1000 ? "$1,000 o más USD" : formatMoney(lead.monthlyBill) + " USD" },
    { label: "Presupuesto estimado", value: BUDGET_LABELS[lead.budget] },
    { label: "Fecha deseada", value: TIMELINE_LABELS[lead.timeline] },
    { label: "Estado operativo", value: STATUS_LABELS[lead.status] },
    { label: "Correo", value: lead.email },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy-950/60"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalles de ${lead.fullName}`}
      onClick={onClose}
    >
      <aside
        className="h-full w-full max-w-lg overflow-y-auto bg-clay-bg shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 flex items-start justify-between gap-3 border-b border-clay-shadow/15 bg-clay-surface px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-navy-950">{lead.fullName}</h3>
              {lead.isDemo ? (
                <span className="inline-flex items-center rounded-full bg-gray-200 px-2 py-0.5 text-[10px] font-bold tracking-wide text-gray-600">
                  DEMO
                </span>
              ) : null}
              <PriorityBadge priority={computePriority(lead)} />
            </div>
            <p className="text-sm text-gray-500">WhatsApp: {lead.whatsapp}</p>
            <LeadMeta lead={lead} />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-solar-500/10"
            aria-label="Cerrar panel de detalles"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="space-y-5 px-5 py-5">
          <section>
            <h4 className="text-sm font-semibold text-navy-950">Detalles del prospecto</h4>
            <dl className="clay-inset mt-2 divide-y divide-clay-shadow/15">
              {details.map((detail) => (
                <div key={detail.label} className="flex justify-between gap-3 px-4 py-2.5 text-sm">
                  <dt className="text-gray-500">{detail.label}</dt>
                  <dd className="text-right font-medium text-navy-950">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {lead.systemSummary || lead.projectCode || typeof lead.estimatedUsd === "number" ? (
            <section className="clay-card-soft p-4">
              <h4 className="text-sm font-semibold text-navy-950">Proyecto solar configurado</h4>
              <dl className="mt-2 space-y-2 text-xs">
                {lead.projectCode ? (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">Código de rastreo</dt>
                    <dd className="font-mono font-bold text-solar-600">{lead.projectCode}</dd>
                  </div>
                ) : null}
                {lead.systemSummary ? (
                  <div>
                    <dt className="text-slate-500">Sistema</dt>
                    <dd className="mt-0.5 font-medium leading-relaxed text-navy-950">{lead.systemSummary}</dd>
                  </div>
                ) : null}
                {typeof lead.estimatedUsd === "number" ? (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">Inversión estimada</dt>
                    <dd className="font-bold text-navy-950">{formatMoney(lead.estimatedUsd)} USD</dd>
                  </div>
                ) : null}
              </dl>
              {lead.projectCode ? (
                <Link
                  href="/#rastreo"
                  className="mt-3 inline-flex text-xs font-semibold text-solar-600 underline underline-offset-4"
                >
                  Abrir Rastreo en Vivo
                </Link>
              ) : null}
            </section>
          ) : null}

          <section>
            <h4 className="flex items-center gap-1.5 text-sm font-semibold text-navy-950">
              <ShieldQuestion className="h-4 w-4 text-solar-600" aria-hidden />
              Reglas locales de prioridad
            </h4>
            <p className="clay-inset mt-2 px-3 py-2 text-xs leading-relaxed text-slate-600">
              {priorityRationale(lead)}
            </p>
          </section>

          <section>
            <h4 className="text-sm font-semibold text-navy-950">Estado operativo</h4>
            <div className="mt-2">
              <StatusSelect
                value={lead.status}
                onChange={(status) => onStatusChange(lead.id, status)}
                label="Cambiar estado del lead"
              />
            </div>
          </section>

          <section>
            <DirectFormCard lead={lead} />
          </section>

          <section>
            <h4 className="text-sm font-semibold text-navy-950">
              Guiones de WhatsApp para {lead.fullName} ({lead.city})
            </h4>
            <div className="mt-3 space-y-3">
              {WHATSAPP_SCRIPTS.map((script) => (
                <ScriptCard key={script.id} lead={lead} script={script} />
              ))}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
