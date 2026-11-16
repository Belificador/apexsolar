import { Inbox, Flame, DollarSign, PhoneCall } from "lucide-react";
import type { Lead, Priority } from "@/lib/leads";
import { BUDGET_REPRESENTATIVE, computePriority, formatMoney } from "@/lib/leads";

interface KpiCardsProps {
  leads: Lead[];
}

export default function KpiCards({ leads }: KpiCardsProps) {
  const total = leads.length;
  const alta = leads.filter((lead) => computePriority(lead) === ("ALTA" as Priority)).length;
  const pipeline = leads
    .filter((lead) => lead.status !== "discarded")
    .reduce((sum, lead) => sum + BUDGET_REPRESENTATIVE[lead.budget], 0);
  const pending = leads.filter((lead) => lead.status === "pending_review").length;

  const cards = [
    {
      icon: Inbox,
      label: "Total de Solicitudes",
      value: String(total),
      hint: "Todos los leads registrados en este navegador.",
    },
    {
      icon: Flame,
      label: "Leads Prioridad Alta",
      value: String(alta),
      hint: "Fecha inmediata con presupuesto ≥ $7,000, o presupuesto > $15,000.",
    },
    {
      icon: DollarSign,
      label: "Presupuesto Total en Pipeline (USD)",
      value: formatMoney(pipeline),
      hint: "Suma de los límites superiores de presupuesto, excluyendo leads Descartados.",
    },
    {
      icon: PhoneCall,
      label: "Pendientes por Contactar",
      value: String(pending),
      hint: "Leads con estado exactamente 'Pendiente de Revisión'.",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
          title={card.hint}
        >
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <card.icon className="h-4 w-4 text-solar-600" aria-hidden />
            {card.label}
          </div>
          <p className="mt-2 text-2xl font-bold text-navy-950">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
