import type { Invoice } from "./invoice-form";
import { Button } from "./ui/button";

interface InvoiceCardProps {
  invoice: Invoice;
  onEdit: (invoice: Invoice) => void;
  onDelete: (invoiceId: Invoice["_id"]) => void;
}

export function InvoiceCard({ invoice, onEdit, onDelete }: InvoiceCardProps) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-white dark:bg-brand-3 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
      <div className="grow text-black dark:text-white">
        <p className="text-brand-6 font-bold">#{invoice.invoiceId}</p>
        <h2 className="text-xl font-semibold">{invoice.clientName}</h2>
        <p className="text-brand-6">Due: {invoice.paymentDue}</p>
        <p className="text-brand-6">Total: £{invoice.total.toFixed(2)}</p>
        <p
          className={`font-bold ${
            invoice.status === "paid"
              ? "text-green-500"
              : invoice.status === "pending"
                ? "text-orange-500"
                : "text-gray-500"
          }`}
        >
          Status: {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
        </p>
      </div>
      <div className="mt-4 md:mt-0 flex space-x-2">
        <Button variant="secondary" onClick={() => onEdit(invoice)}>
          Edit
        </Button>
        <Button variant="destructive" onClick={() => onDelete(invoice._id)}>
          Delete
        </Button>
      </div>
    </div>
  );
}
