import { Skeleton } from "./ui/skeleton";

export function InvoiceListSkeleton() {
  return (
    <ul className="flex flex-col gap-4 list-none" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <li
          key={i}
          className="bg-white dark:bg-brand-3 rounded-lg shadow-[0_10px_10px_-10px_rgba(72,84,159,0.10)]"
        >
          <div className="hidden md:grid grid-cols-[auto_1fr_1fr_1fr_auto_auto] items-center gap-8 p-6">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20 justify-self-end" />
            <Skeleton className="h-10 w-26" />
            <Skeleton className="h-3 w-2.5" />
          </div>

          <div className="md:hidden grid grid-cols-2 gap-y-6 p-6">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-24 justify-self-end" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-5 w-20" />
            </div>
            <div className="flex items-center justify-end">
              <Skeleton className="h-10 w-26" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
