import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles.css";
import { RootProviders } from "@/components/site/RootProviders";

export const metadata: Metadata = {
  title: "MedJourney — Specialized Healthcare & Treatments",
  description:
    "Explore treatments, accredited hospitals and certified specialists, and request a personalized assessment from a coordinator.",
  openGraph: {
    title: "MedJourney — Specialized Healthcare & Treatments",
    description:
      "Explore treatments, accredited hospitals and certified specialists, and request a personalized assessment.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600&family=Source+Sans+3:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}
