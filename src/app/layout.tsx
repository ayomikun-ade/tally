import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ConvexClientProvider } from "@/components/convex-provider";
import { Toaster } from "@/components/ui/sonner";

const league = League_Spartan({
  variable: "--font-league",
  subsets: ["latin"],
});

const siteUrl = "https://tallyyy.vercel.app";
const description =
  "Tally is a modern invoice management app — draft, track, and settle invoices without the spreadsheet chaos. Everything syncs in real time.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tally — Send invoices that get paid",
    template: "%s · Tally",
  },
  description,
  applicationName: "Tally",
  keywords: [
    "invoice",
    "invoicing",
    "invoice management",
    "small business",
    "freelance",
    "billing",
    "tally",
  ],
  authors: [{ name: "Tally" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Tally",
    title: "Tally — Send invoices that get paid",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tally — Send invoices that get paid",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={` ${league.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ConvexClientProvider>{children}</ConvexClientProvider>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
