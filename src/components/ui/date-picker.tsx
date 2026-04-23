"use client";

import * as React from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { cn } from "@/lib/utils";

interface DatePickerProps {
  id?: string;
  value?: string; // ISO: YYYY-MM-DD
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}

function toDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDisplay(date?: Date): string {
  if (!date) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function DatePicker({
  id,
  value,
  onChange,
  placeholder = "Select date",
  disabled,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const selected = toDate(value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          id={id}
          disabled={disabled}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          className={cn(
            "flex h-12 w-full items-center justify-between rounded-md px-5 text-sm font-bold outline-none shadow-xs transition-colors",
            "bg-white dark:bg-brand-3",
            "border border-brand-5 dark:border-brand-3",
            "text-black dark:text-white",
            "hover:border-brand-1 dark:hover:border-brand-1",
            "focus-visible:border-brand-1 dark:focus-visible:border-brand-1",
            "data-[state=open]:border-brand-1 dark:data-[state=open]:border-brand-1",
            "aria-invalid:border-brand-9 dark:aria-invalid:border-brand-9",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
        >
          <span className={cn(!selected && "text-brand-6/60 font-normal")}>
            {selected ? formatDisplay(selected) : placeholder}
          </span>
          <CalendarIcon className="w-4 h-4 text-brand-1" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-auto p-0 border-none bg-white dark:bg-brand-4 shadow-[0_10px_20px_rgba(72,84,159,0.25)] dark:shadow-[0_10px_20px_rgba(0,0,0,0.25)] rounded-lg"
      >
        <Calendar
          mode="single"
          selected={selected}
          onSelect={(d) => {
            if (d) {
              onChange?.(toISO(d));
              setOpen(false);
            }
          }}
          className="p-4"
          classNames={{
            day_button:
              "hover:bg-brand-5/50 dark:hover:bg-brand-3 rounded-full transition-colors",
            today: "text-brand-1 font-bold",
            selected:
              "[&>button]:bg-brand-1 [&>button]:text-white [&>button]:hover:bg-brand-2",
            outside: "text-brand-6/50",
            caption_label: "font-bold text-black dark:text-white",
            nav_button_previous: "text-brand-1 hover:text-brand-2",
            nav_button_next: "text-brand-1 hover:text-brand-2",
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
