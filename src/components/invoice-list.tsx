"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { toast } from "sonner";
import { api } from "../../convex/_generated/api";
import { Button } from "./ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { InvoiceCard } from "./invoice-card";
import { Invoice, InvoiceForm } from "./invoice-form";
import Link from "next/link";
import AppSidebar from "./sidebar";
import { Plus } from "lucide-react";

export function InvoiceList() {
  const invoices = useQuery(api.invoices.getInvoices, {});
  const deleteInvoice = useMutation(api.invoices.deleteInvoice);

  const [showForm, setShowForm] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | undefined>(
    undefined
  );
  const [invoiceToDelete, setInvoiceToDelete] = useState<Invoice["_id"] | null>(
    null
  );

  const handleCreateNew = () => {
    setSelectedInvoice(undefined);
    setShowForm(true);
  };

  const handleEditInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setShowForm(true);
  };

  const handleDeleteInvoice = (invoiceId: Invoice["_id"]) => {
    setInvoiceToDelete(invoiceId);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedInvoice(undefined);
  };

  if (showForm) {
    return <InvoiceForm invoice={selectedInvoice} onClose={handleCloseForm} />;
  }

  return (
    <section className="flex max-md:flex-col">
      <AppSidebar />
      <div className="flex min-h-screen flex-col items-center p-8 max-w-182.5 w-full mx-auto">
        {/* <header className="flex w-full max-w-3xl items-center justify-between py-4">
          <Link href={"/"}>
            <h2 className="text-3xl">Tally</h2>
          </Link>
        </header> */}
        <main className="flex grow w-full flex-col justify-start py-8">
          <div className="flex w-full justify-between mb-16">
            <div>
              <h1 className="text-4xl font-bold mb-3 text-black dark:text-white">
                Invoices
              </h1>
              <p className="text-brand-6">No Invoices</p>
            </div>
            <div className="flex gap-10 items-center">
              <p>Filter by Status</p>
              <Button onClick={handleCreateNew}>
                <Plus className="bg-white text-brand-1 rounded-full w-8 h-8" />
                Create New Invoice
              </Button>
            </div>
          </div>
          <div className="w-full">
            {invoices?.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400">
                No invoices yet. Create one!
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {invoices?.map((invoice) => (
                  <InvoiceCard
                    key={invoice._id}
                    invoice={invoice}
                    onEdit={() => handleEditInvoice(invoice)}
                    onDelete={() => handleDeleteInvoice(invoice._id)}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      <AlertDialog
        open={!!invoiceToDelete}
        onOpenChange={(open) => !open && setInvoiceToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              invoice.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                if (invoiceToDelete)
                  await deleteInvoice({ invoiceId: invoiceToDelete });
                toast.success("Invoice deleted successfully!");
                setInvoiceToDelete(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
