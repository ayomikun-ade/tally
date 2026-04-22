import Image from "next/image";
import EmptyIllustration from "@/assets/empty-state.svg";

export function EmptyState({ filtered = false }: { filtered?: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center text-center grow gap-10 py-16">
      <Image src={EmptyIllustration} alt="" width={241} height={200} priority />
      <div className="flex flex-col gap-6 max-w-60">
        <h2 className="text-2xl font-bold text-black dark:text-white">
          There is nothing here
        </h2>
        <p className="text-brand-6 dark:text-brand-5">
          {filtered ? (
            <>
              No invoices match the selected filter. Try selecting a different
              status.
            </>
          ) : (
            <>
              Create an invoice by clicking the <br />
              <strong>New Invoice</strong> button and get started
            </>
          )}
        </p>
      </div>
    </div>
  );
}
