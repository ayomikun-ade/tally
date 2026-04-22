import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Invoice } from "./invoice-form";
import { StatusBadge } from "./status-badge";

function formatDueDate(isoDate: string) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return `Due ${date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(amount);
}

interface InvoiceCardProps {
  invoice: Invoice;
}

export function InvoiceCard({ invoice }: InvoiceCardProps) {
  return (
    <Link
      href={`/invoices/${invoice.invoiceId}`}
      className="block w-full bg-white dark:bg-brand-3 rounded-lg shadow-[0_10px_10px_-10px_rgba(72,84,159,0.10)] hover:border-brand-1 border border-transparent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-brand-1 focus-visible:outline-offset-2 focus-visible:rounded-lg"
    >
      <div className="hidden md:grid grid-cols-[auto_1fr_1fr_1fr_auto_auto] items-center gap-8 p-6">
        <p className="font-bold text-black dark:text-white">
          <span className="text-brand-7">#</span>
          {invoice.invoiceId}
        </p>
        <p className="text-brand-7 dark:text-brand-5">
          {formatDueDate(invoice.paymentDue)}
        </p>
        <p className="text-brand-6 dark:text-brand-5 truncate min-w-0">
          {invoice.clientName}
        </p>
        <p className="font-bold text-black dark:text-white text-right">
          {formatCurrency(invoice.total)}
        </p>
        <StatusBadge status={invoice.status} />
        <ChevronRight className="w-2.5 h-3 text-brand-1" />
      </div>

      <div className="md:hidden grid grid-cols-2 gap-y-6 p-6">
        <p className="font-bold text-black dark:text-white">
          <span className="text-brand-7">#</span>
          {invoice.invoiceId}
        </p>
        <p className="text-brand-6 dark:text-brand-5 text-right truncate min-w-0">
          {invoice.clientName}
        </p>
        <div className="flex flex-col gap-2">
          <p className="text-brand-7 dark:text-brand-5">
            {formatDueDate(invoice.paymentDue)}
          </p>
          <p className="font-bold text-black dark:text-white text-lg">
            {formatCurrency(invoice.total)}
          </p>
        </div>
        <div className="flex items-center justify-end">
          <StatusBadge status={invoice.status} />
        </div>
      </div>
    </Link>
  );
}
