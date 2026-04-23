"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "./ui/button";
import { InvoiceCard } from "./invoice-card";
import { Invoice, InvoiceStatus } from "./invoice-form";
import { InvoiceFormSheet } from "./invoice-form-sheet";
import AppSidebar from "./sidebar";
import { Plus } from "lucide-react";
import { StatusFilter } from "./status-filter";
import { EmptyState } from "./empty-state";
import { InvoiceListSkeleton } from "./invoice-list-skeleton";

export function InvoiceList() {
  const [selectedStatuses, setSelectedStatuses] = useState<InvoiceStatus[]>([]);

  const invoices = useQuery(api.invoices.getInvoices, {
    statuses: selectedStatuses.length ? selectedStatuses : undefined,
  });

  const [showForm, setShowForm] = useState(false);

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
      <main className="flex flex-col px-6 md:px-12 py-8 md:py-16 max-w-182.5 w-full mx-auto">
        <header className="flex w-full justify-between items-center gap-4 mb-8 md:mb-16">
          <div className="min-w-0">
            <h1 className="text-2xl md:text-4xl font-bold text-black dark:text-white">
              Invoices
            </h1>
            <p className="text-brand-6 dark:text-brand-5 mt-1 truncate">{countLabel}</p>
          </div>
          <div className="flex gap-4 md:gap-10 items-center shrink-0">
            <StatusFilter
              value={selectedStatuses}
              onChange={setSelectedStatuses}
            />
            <Button
              onClick={() => setShowForm(true)}
              className="gap-4 pl-2! pr-4! md:pr-5!"
            >
              <Plus
                className="bg-white text-brand-1 rounded-full size-8 p-1.5"
                strokeWidth={3}
              />
              <span className="md:hidden">New</span>
              <span className="hidden md:inline">New Invoice</span>
            </Button>
          </div>
        </header>

        {invoices === undefined ? (
          <InvoiceListSkeleton />
        ) : invoices.length === 0 ? (
          <EmptyState filtered={isFiltered} />
        ) : (
          <ul className="flex flex-col gap-4 list-none">
            {invoices.map((invoice) => (
              <li key={invoice._id}>
                <InvoiceCard invoice={invoice as Invoice} />
              </li>
            ))}
          </ul>
        )}
      </main>
      <InvoiceFormSheet open={showForm} onOpenChange={setShowForm} />
    </section>
  );
}
