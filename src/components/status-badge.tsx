import { cn } from "@/lib/utils";
import type { InvoiceStatus } from "./invoice-form";

const statusStyles: Record<InvoiceStatus, string> = {
  paid: "bg-status-paid/10 text-status-paid",
  pending: "bg-status-pending/10 text-status-pending",
  draft: "bg-status-draft/10 text-status-draft",
};

const labels: Record<InvoiceStatus, string> = {
  paid: "Paid",
  pending: "Pending",
  draft: "Draft",
};

export function StatusBadge({
  status,
  className,
}: {
  status: InvoiceStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 font-bold min-w-26",
        statusStyles[status],
        className
      )}
    >
      <span className="w-2 h-2 rounded-full bg-current" aria-hidden />
      {labels[status]}
    </span>
  );
}
