import "@/styles.css";
import type { Metadata } from "next";
import { Lora, Source_Sans_3 } from "next/font/google";
import { getSettings } from "@/lib/api";
import { ClientChrome } from "./client-chrome";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MedJourney — Specialized Healthcare & Treatments",
  description:
    "Explore treatments, accredited hospitals and certified specialists, and request a personalized assessment from a coordinator.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "MedJourney — Specialized Healthcare & Treatments",
    description:
      "Explore treatments, accredited hospitals and certified specialists, and request a personalized assessment.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let settings = null;
  try {
    settings = await getSettings();
  } catch {
    // Fallback if backend offline during build
  }

  return (
    <html lang="en" className={`${lora.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary/20 selection:text-primary">
        <ClientChrome settings={settings}>{children}</ClientChrome>
      </body>
    </html>
  );
}
