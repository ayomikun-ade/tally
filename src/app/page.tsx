"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col justify-center items-center gap-6">
      <h1 className="text-3xl">Tally</h1>
      <Button asChild>
        <Link href={"/invoices"}>Go to Invoices</Link>
      </Button>
      <Button variant={"secondary"} asChild>
        <Link href={"/invoices"}>Go to Invoices</Link>
      </Button>
      <Button variant={"tertiary"} asChild>
        <Link href={"/invoices"}>Go to Invoices</Link>
      </Button>
      <Button variant={"destructive"} asChild>
        <Link href={"/invoices"}>Go to Invoices</Link>
      </Button>
    </main>
  );
}
