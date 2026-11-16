"use client";

import { STATUS_LABELS, STATUS_OPTIONS, type LeadStatus } from "@/lib/leads";

interface StatusSelectProps {
  value: LeadStatus;
  onChange: (status: LeadStatus) => void;
  disabled?: boolean;
  label?: string;
}

export default function StatusSelect({ value, onChange, disabled, label }: StatusSelectProps) {
  return (
    <label className="inline-flex flex-col gap-1">
      {label ? <span className="text-xs text-gray-500">{label}</span> : null}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as LeadStatus)}
        disabled={disabled}
        className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm text-navy-950 focus:border-solar-500 focus:ring-1 focus:ring-solar-500 focus:outline-none disabled:opacity-50"
        aria-label="Estado operativo del lead"
      >
        {STATUS_OPTIONS.map((status) => (
          <option key={status} value={status}>
            {STATUS_LABELS[status]}
          </option>
        ))}
      </select>
    </label>
  );
}
