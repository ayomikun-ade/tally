"use client";

import { Sheet, SheetContent, SheetTitle } from "./ui/sheet";
import { InvoiceForm, type Invoice } from "./invoice-form";

interface InvoiceFormSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invoice?: Invoice;
}

export function InvoiceFormSheet({
  open,
  onOpenChange,
  invoice,
}: InvoiceFormSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        overlayClassName="top-20 md:top-0 md:left-25"
        className="p-0 gap-0 border-none w-full sm:max-w-xl md:max-w-180 top-20 md:top-0 md:left-25 h-[calc(100vh-5rem)] md:h-full md:rounded-r-4xl bg-background overflow-y-auto scrollbar-brand"
      >
        <SheetTitle className="sr-only">
          {invoice ? `Edit invoice #${invoice.invoiceId}` : "New invoice"}
        </SheetTitle>
        <InvoiceForm
          invoice={invoice}
          onClose={() => onOpenChange(false)}
        />
      </SheetContent>
    </Sheet>
  );
}
