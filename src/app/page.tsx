import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/logo-white.svg";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/theme-toggle";

const features = [
  {
    title: "Create & send",
    body: "Draft polished invoices with itemised pricing and send them in seconds.",
  },
  {
    title: "Track status",
    body: "Filter by Draft, Pending, or Paid — see exactly what's outstanding.",
  },
  {
    title: "Stay in sync",
    body: "Edits are persisted instantly across devices so your records stay accurate.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="w-full px-6 md:px-12 py-6">
        <div className="flex items-center justify-between max-w-5xl mx-auto">
          <Link
            href="/"
            className="flex items-center gap-3 font-bold text-lg text-black dark:text-white"
          >
            <span className="flex items-center justify-center w-10 h-10 bg-brand-1 rounded-lg">
              <Image src={Logo} width={24} height={24} alt="" />
            </span>
            Tally
          </Link>
          <ModeToggle />
        </div>
      </header>

      <section className="flex flex-col items-center justify-center grow text-center px-6 py-16 gap-8">
        <span className="inline-block px-4 py-1 rounded-full bg-brand-1/10 text-brand-1 font-bold text-xs tracking-wide uppercase">
          Invoice management, done right
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-black dark:text-white max-w-2xl tracking-tight leading-[1.1]">
          Send invoices that get paid.
        </h1>
        <p className="text-brand-6 dark:text-brand-5 max-w-xl">
          Tally helps you draft, track, and settle invoices without the
          spreadsheet chaos. Everything syncs in real time.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link href="/invoices">View your invoices</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/invoices">Browse demo data</Link>
          </Button>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-16 max-w-5xl w-full mx-auto">
        <ul className="grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <li
              key={f.title}
              className="bg-white dark:bg-brand-3 rounded-lg p-6 shadow-[0_10px_10px_-10px_rgba(72,84,159,0.10)]"
            >
              <h2 className="font-bold text-black dark:text-white mb-2">
                {f.title}
              </h2>
              <p className="text-brand-6 dark:text-brand-5">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
