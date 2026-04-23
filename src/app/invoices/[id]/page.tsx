"use client";

import { useParams } from "next/navigation";
import { useQuery } from "convex/react";
import Link from "next/link";
import { api } from "../../../../convex/_generated/api";
import AppSidebar from "@/components/sidebar";
import { InvoiceDetail } from "@/components/invoice-detail";
import { InvoiceDetailSkeleton } from "@/components/invoice-detail-skeleton";
import type { Invoice } from "@/components/invoice-form";

export default function InvoiceDetailPage() {
  const params = useParams<{ id: string }>();
  const invoice = useQuery(api.invoices.getInvoiceByInvoiceId, {
    invoiceId: params.id,
  });

  return (
    <section className="flex max-md:flex-col min-h-screen">
      <AppSidebar />
      {invoice === undefined ? (
        <InvoiceDetailSkeleton />
      ) : invoice === null ? (
        <main className="flex flex-col items-center justify-center grow gap-4 p-8">
          <h1 className="text-2xl font-bold text-black dark:text-white">
            Invoice not found
          </h1>
          <Link
            href="/invoices"
            className="text-brand-1 font-bold hover:underline"
          >
            Back to invoices
          </Link>
        </main>
      ) : (
        <InvoiceDetail invoice={invoice as Invoice} />
      )}
    </section>
  );
}
