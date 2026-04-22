"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "./ui/button";
import { InvoiceCard } from "./invoice-card";
import { Invoice, InvoiceForm, InvoiceStatus } from "./invoice-form";
import AppSidebar from "./sidebar";
import { Plus } from "lucide-react";
import { StatusFilter } from "./status-filter";
import { EmptyState } from "./empty-state";

export function InvoiceList() {
  const [selectedStatuses, setSelectedStatuses] = useState<InvoiceStatus[]>([]);

  const invoices = useQuery(api.invoices.getInvoices, {
    statuses: selectedStatuses.length ? selectedStatuses : undefined,
  });

  const [showForm, setShowForm] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | undefined>(
    undefined
  );

  const handleCreateNew = () => {
    setSelectedInvoice(undefined);
    setShowForm(true);
  };

  const handleSelectInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedInvoice(undefined);
  };

  if (showForm) {
    return <InvoiceForm invoice={selectedInvoice} onClose={handleCloseForm} />;
  }

  const count = invoices?.length ?? 0;
  const isFiltered = selectedStatuses.length > 0;
  const countLabel =
    count === 0
      ? "No invoices"
      : `There ${count === 1 ? "is" : "are"} ${count} ${
          isFiltered ? "filtered" : "total"
        } ${count === 1 ? "invoice" : "invoices"}`;

  return (
    <section className="flex max-md:flex-col min-h-screen">
      <AppSidebar />
      <div className="flex flex-col px-6 md:px-12 py-8 md:py-16 max-w-182.5 w-full mx-auto">
        <header className="flex w-full justify-between items-center mb-8 md:mb-16">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold text-black dark:text-white">
              Invoices
            </h1>
            <p className="text-brand-6 dark:text-brand-5 mt-1">{countLabel}</p>
          </div>
          <div className="flex gap-4 md:gap-10 items-center">
            <StatusFilter
              value={selectedStatuses}
              onChange={setSelectedStatuses}
            />
            <Button onClick={handleCreateNew}>
              <Plus className="bg-white text-brand-1 rounded-full w-8 h-8 p-2" />
              <span className="md:hidden">New</span>
              <span className="hidden md:inline">New Invoice</span>
            </Button>
          </div>
        </header>

        {invoices === undefined ? null : invoices.length === 0 ? (
          <EmptyState filtered={isFiltered} />
        ) : (
          <div className="flex flex-col gap-4">
            {invoices.map((invoice) => (
              <InvoiceCard
                key={invoice._id}
                invoice={invoice as Invoice}
                onSelect={handleSelectInvoice}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
