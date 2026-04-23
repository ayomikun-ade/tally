import { Skeleton } from "./ui/skeleton";

export function InvoiceDetailSkeleton() {
  return (
    <main
      aria-hidden
      className="flex flex-col px-6 md:px-12 py-8 md:py-16 max-w-182.5 w-full mx-auto pb-32 md:pb-16"
    >
      <Skeleton className="h-5 w-20 mb-8" />

      <section className="bg-white dark:bg-brand-3 rounded-lg p-6 md:p-8 mb-4 flex items-center justify-between gap-6 flex-wrap">
        <div className="flex items-center gap-4 md:gap-5">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-10 w-26" />
        </div>
        <div className="hidden md:flex items-center gap-2">
          <Skeleton className="h-12 w-20" />
          <Skeleton className="h-12 w-20" />
          <Skeleton className="h-12 w-32" />
        </div>
      </section>

      <article className="bg-white dark:bg-brand-3 rounded-lg p-6 md:p-12 flex flex-col gap-12">
        <header className="flex flex-col md:flex-row md:justify-between gap-8">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-4 w-40" />
          </div>
          <div className="flex flex-col gap-2 md:items-end">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-28" />
          </div>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-5 w-28" />
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-5 w-28" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-3 w-40" />
            <Skeleton className="h-3 w-24" />
          </div>
          <div className="col-span-2 md:col-span-1 flex flex-col gap-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-5 w-48" />
          </div>
        </section>

        <section className="bg-brand-11 dark:bg-brand-4 rounded-lg p-6 md:p-8 flex flex-col gap-6">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-12 w-full mt-4" />
        </section>
      </article>
    </main>
  );
}
