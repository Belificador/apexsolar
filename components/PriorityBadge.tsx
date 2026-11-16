import type { Priority } from "@/lib/leads";

const PRIORITY_STYLES: Record<Priority, string> = {
  ALTA: "bg-amber-100 text-amber-800 ring-1 ring-amber-300",
  MEDIA: "bg-blue-100 text-blue-800 ring-1 ring-blue-300",
  BAJA: "bg-gray-100 text-gray-600 ring-1 ring-gray-300",
};

export default function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${PRIORITY_STYLES[priority]}`}
    >
      {priority}
    </span>
  );
}
