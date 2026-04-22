"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown } from "lucide-react";
import type { InvoiceStatus } from "./invoice-form";

const OPTIONS: InvoiceStatus[] = ["draft", "pending", "paid"];

interface StatusFilterProps {
  value: InvoiceStatus[];
  onChange: (next: InvoiceStatus[]) => void;
}

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  const toggle = (status: InvoiceStatus) => {
    onChange(
      value.includes(status)
        ? value.filter((s) => s !== status)
        : [...value, status],
    );
  };

  return (
    <DropdownMenuPrimitive.Root>
      <DropdownMenuPrimitive.Trigger className="flex items-center gap-3 font-bold text-black dark:text-white outline-none focus-visible:ring-2 focus-visible:ring-brand-1 rounded-md data-[state=open]:[&_svg]:rotate-180">
        <span>
          Filter<span className="hidden md:inline"> by status</span>
        </span>
        <ChevronDown
          className="w-3 h-3 text-brand-1 transition-transform duration-200"
          strokeWidth={2.5}
        />
      </DropdownMenuPrimitive.Trigger>
      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          align="center"
          sideOffset={24}
          className="z-50 min-w-48 rounded-lg bg-white dark:bg-brand-4 p-6 flex flex-col gap-4 shadow-[0_10px_20px_rgba(72,84,159,0.25)] dark:shadow-[0_10px_20px_rgba(0,0,0,0.25)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
        >
          {OPTIONS.map((status) => (
            <DropdownMenuPrimitive.CheckboxItem
              key={status}
              checked={value.includes(status)}
              onCheckedChange={() => toggle(status)}
              onSelect={(e) => e.preventDefault()}
              className="group flex items-center gap-3 outline-none cursor-pointer data-[disabled]:opacity-50"
            >
              <span className="w-4 h-4 rounded-xs bg-brand-5 dark:bg-brand-3 group-data-[state=checked]:bg-brand-1 dark:group-data-[state=checked]:bg-brand-1 flex items-center justify-center border border-transparent group-hover:border-brand-1 group-data-[state=checked]:border-brand-1 transition-colors">
                <Check
                  className="w-3 h-3 text-white hidden group-data-[state=checked]:block"
                  strokeWidth={3}
                />
              </span>
              <span className="font-bold text-black dark:text-white capitalize">
                {status}
              </span>
            </DropdownMenuPrimitive.CheckboxItem>
          ))}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  );
}
