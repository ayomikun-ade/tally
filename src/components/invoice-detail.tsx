"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { toast } from "sonner";
import { api } from "../../convex/_generated/api";
import type { Invoice } from "./invoice-form";
import { InvoiceFormSheet } from "./invoice-form-sheet";
import { StatusBadge } from "./status-badge";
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

function formatDate(isoDate: string) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(amount);
}

function AddressBlock({
  address,
  align = "left",
}: {
  address: Invoice["senderAddress"];
  align?: "left" | "right";
}) {
  return (
    <div
      className={`text-brand-7 dark:text-brand-5 ${
        align === "right" ? "md:text-right" : ""
      }`}
    >
      <p>{address.street}</p>
      <p>{address.city}</p>
      <p>{address.postCode}</p>
      <p>{address.country}</p>
    </div>
  );
}

interface InvoiceDetailProps {
  invoice: Invoice;
}

export function InvoiceDetail({ invoice }: InvoiceDetailProps) {
  const router = useRouter();
  const deleteInvoice = useMutation(api.invoices.deleteInvoice);
  const markAsPaid = useMutation(api.invoices.markAsPaid);

  const [isEditing, setIsEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = async () => {
    try {
      await deleteInvoice({ invoiceId: invoice._id });
      toast.success("Invoice deleted");
      router.push("/invoices");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete invoice");
    }
  };

  const handleMarkAsPaid = async () => {
    try {
      await markAsPaid({ invoiceId: invoice._id });
      toast.success("Invoice marked as paid");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to mark as paid";
      toast.error(message);
    }
  };

  return (
    <main className="flex flex-col px-6 md:px-12 py-8 md:py-16 max-w-182.5 w-full mx-auto pb-32 md:pb-16">
      <Link
        href="/invoices"
        className="inline-flex items-center gap-4 font-bold text-black dark:text-white hover:text-brand-6 dark:hover:text-brand-5 transition-colors mb-8 self-start rounded-md focus-visible:outline-2 focus-visible:outline-brand-1 focus-visible:outline-offset-4"
      >
        <ChevronLeft className="w-2.5 h-3 text-brand-1" strokeWidth={3} />
        Go back
      </Link>

      <section className="bg-white dark:bg-brand-3 rounded-lg p-6 md:p-8 mb-4 flex items-center justify-between gap-6 flex-wrap">
        <div className="flex items-center gap-4 md:gap-5">
          <p className="text-brand-7 dark:text-brand-5">Status</p>
          <StatusBadge status={invoice.status} />
        </div>
        <div className="hidden md:flex items-center gap-2">
          <Button variant="secondary" onClick={() => setIsEditing(true)}>
            Edit
          </Button>
          <Button
            variant="destructive"
            onClick={() => setConfirmDelete(true)}
          >
            Delete
          </Button>
          {invoice.status === "pending" && (
            <Button onClick={handleMarkAsPaid}>Mark as Paid</Button>
          )}
        </div>
      </section>

      <article className="bg-white dark:bg-brand-3 rounded-lg p-6 md:p-12 flex flex-col gap-12">
        <header className="flex flex-col md:flex-row md:justify-between gap-8">
          <div>
            <h2 className="font-bold text-black dark:text-white text-base">
              <span className="text-brand-7">#</span>
              {invoice.invoiceId}
            </h2>
            <p className="text-brand-7 dark:text-brand-5 mt-2">
              {invoice.description}
            </p>
          </div>
          <AddressBlock address={invoice.senderAddress} align="right" />
        </header>

        <section className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-brand-7 dark:text-brand-5">Invoice Date</p>
              <p className="font-bold text-black dark:text-white text-base mt-3">
                {formatDate(invoice.issueDate)}
              </p>
            </div>
            <div>
              <p className="text-brand-7 dark:text-brand-5">Payment Due</p>
              <p className="font-bold text-black dark:text-white text-base mt-3">
                {formatDate(invoice.paymentDue)}
              </p>
            </div>
          </div>
          <div>
            <p className="text-brand-7 dark:text-brand-5">Bill To</p>
            <p className="font-bold text-black dark:text-white text-base mt-3">
              {invoice.clientName}
            </p>
            <div className="mt-2">
              <AddressBlock address={invoice.clientAddress} />
            </div>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="text-brand-7 dark:text-brand-5">Sent to</p>
            <p className="font-bold text-black dark:text-white text-base mt-3 break-all">
              {invoice.clientEmail}
            </p>
          </div>
        </section>

        <section className="bg-brand-11 dark:bg-brand-4 rounded-t-lg">
          <div className="hidden md:grid grid-cols-[1fr_100px_120px_120px] gap-4 p-8 pb-0">
            <p className="text-brand-7 dark:text-brand-5">Item Name</p>
            <p className="text-brand-7 dark:text-brand-5 text-center">QTY.</p>
            <p className="text-brand-7 dark:text-brand-5 text-right">Price</p>
            <p className="text-brand-7 dark:text-brand-5 text-right">Total</p>
          </div>
          <ul className="flex flex-col gap-6 md:gap-8 p-6 md:p-8">
            {invoice.items.map((item, i) => (
              <li
                key={i}
                className="md:grid md:grid-cols-[1fr_100px_120px_120px] md:gap-4 md:items-center flex justify-between"
              >
                <div className="font-bold text-black dark:text-white">
                  <p>{item.name}</p>
                  <p className="md:hidden text-brand-7 dark:text-brand-6 mt-1">
                    {item.quantity} × {formatCurrency(item.price)}
                  </p>
                </div>
                <p className="hidden md:block font-bold text-brand-7 dark:text-brand-5 text-center">
                  {item.quantity}
                </p>
                <p className="hidden md:block font-bold text-brand-7 dark:text-brand-5 text-right">
                  {formatCurrency(item.price)}
                </p>
                <p className="font-bold text-black dark:text-white text-right">
                  {formatCurrency(item.total)}
                </p>
              </li>
            ))}
          </ul>
          <div className="bg-[#373B53] dark:bg-brand-8 rounded-b-lg flex items-center justify-between p-6 md:p-8">
            <p className="text-white">
              <span className="md:hidden">Grand Total</span>
              <span className="hidden md:inline">Amount Due</span>
            </p>
            <p className="font-bold text-white text-xl md:text-2xl">
              {formatCurrency(invoice.total)}
            </p>
          </div>
        </section>
      </article>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-brand-3 p-4 flex flex-wrap justify-center gap-2 shadow-[0_-10px_10px_-10px_rgba(0,0,0,0.10)]">
        <Button variant="secondary" onClick={() => setIsEditing(true)}>
          Edit
        </Button>
        <Button variant="destructive" onClick={() => setConfirmDelete(true)}>
          Delete
        </Button>
        {invoice.status === "pending" && (
          <Button onClick={handleMarkAsPaid}>Mark as Paid</Button>
        )}
      </div>

      <InvoiceFormSheet
        open={isEditing}
        onOpenChange={setIsEditing}
        invoice={invoice}
      />

      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent className="bg-white dark:bg-brand-3 border-none p-8">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-bold text-black dark:text-white">
              Confirm Deletion
            </AlertDialogTitle>
            <AlertDialogDescription className="text-brand-6 dark:text-brand-5">
              Are you sure you want to delete invoice #{invoice.invoiceId}? This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-brand-9 hover:bg-brand-10 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
