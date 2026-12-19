import type { Metadata } from "next";
import { AuthClient } from "@/components/auth/AuthClient";

export const metadata: Metadata = {
  title: "Staff sign in | MedJourney",
  robots: { index: false, follow: false },
};

export default function AuthPage() {
  return <AuthClient />;
}
