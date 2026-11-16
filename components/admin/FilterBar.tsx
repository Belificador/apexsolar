"use client";

import { Search } from "lucide-react";
import {
  BUDGET_LABELS,
  STATUS_LABELS,
  TIMELINE_LABELS,
  type BudgetRange,
  type Lead,
  type LeadStatus,
  type Timeline,
} from "@/lib/leads";

export interface Filters {
  city: string;
  budget: BudgetRange | "all";
  timeline: Timeline | "all";
  status: LeadStatus | "all";
}

export const DEFAULT_FILTERS: Filters = {
  city: "",
  budget: "all",
  timeline: "all",
  status: "all",
};

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  cities: string[];
}

const selectClass =
  "rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-navy-950 focus:border-solar-500 focus:ring-1 focus:ring-solar-500 focus:outline-none";

export default function FilterBar({ filters, onChange, cities }: FilterBarProps) {
  const update = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  return (
    <div className="grid gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-4">
      <label className="relative block">
        <span className="mb-1 block text-xs font-medium text-gray-500">
          Lugar / Ciudad
        </span>
        <Search
          className="pointer-events-none absolute bottom-2.5 left-3 h-4 w-4 text-gray-400"
          aria-hidden
        />
        <input
          type="search"
          list="admin-cities"
          value={filters.city}
          onChange={(event) => update({ city: event.target.value })}
          placeholder="Buscar ciudad…"
          className={selectClass + " w-full pl-9"}
          aria-label="Filtrar por ciudad"
        />
        <datalist id="admin-cities">
          {cities.map((city) => (
            <option key={city} value={city} />
          ))}
        </datalist>
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-gray-500">Presupuesto</span>
        <select
          value={filters.budget}
          onChange={(event) =>
            update({ budget: event.target.value as Filters["budget"] })
          }
          className={selectClass + " w-full"}
          aria-label="Filtrar por presupuesto"
        >
          <option value="all">Todos</option>
          <option value="over_15000">{BUDGET_LABELS.over_15000}</option>
          <option value="7000_15000">{BUDGET_LABELS["7000_15000"]}</option>
          <option value="3000_7000">{BUDGET_LABELS["3000_7000"]}</option>
          <option value="under_3000">{BUDGET_LABELS.under_3000}</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-gray-500">Fecha Estimada</span>
        <select
          value={filters.timeline}
          onChange={(event) =>
            update({ timeline: event.target.value as Filters["timeline"] })
          }
          className={selectClass + " w-full"}
          aria-label="Filtrar por fecha deseada"
        >
          <option value="all">Todas</option>
          {(Object.keys(TIMELINE_LABELS) as Timeline[]).map((timeline) => (
            <option key={timeline} value={timeline}>
              {TIMELINE_LABELS[timeline]}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-gray-500">Estado Operativo</span>
        <select
          value={filters.status}
          onChange={(event) =>
            update({ status: event.target.value as Filters["status"] })
          }
          className={selectClass + " w-full"}
          aria-label="Filtrar por estado operativo"
        >
          <option value="all">Todos</option>
          {(Object.keys(STATUS_LABELS) as LeadStatus[]).map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export function applyFilters(leads: Lead[], filters: Filters): Lead[] {
  return leads.filter((lead) => {
    if (filters.city && !lead.city.toLowerCase().includes(filters.city.toLowerCase())) {
      return false;
    }
    if (filters.budget !== "all" && lead.budget !== filters.budget) return false;
    if (filters.timeline !== "all" && lead.timeline !== filters.timeline) return false;
    if (filters.status !== "all" && lead.status !== filters.status) return false;
    return true;
  });
}
