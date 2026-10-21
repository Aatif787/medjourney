"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";
import { Toaster } from "@/components/ui/sonner";
import { useScrollMotion } from "@/lib/scroll-motion";
import { supabase } from "@/integrations/supabase/client";
import type { SiteSettings } from "@/lib/brand";

export function ClientChrome({
  children,
  settings,
}: {
  children: React.ReactNode;
  settings?: SiteSettings | null;
}) {
  const pathname = usePathname();
  const isApp = pathname?.startsWith("/admin") || pathname?.startsWith("/auth");

  useScrollMotion(pathname || "/");

  useEffect(() => {
    try {
      const { data } = supabase.auth.onAuthStateChange((event) => {
        if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      });
      return () => data?.subscription?.unsubscribe();
    } catch (e) {
      console.warn("Supabase auth listener fallback:", e);
    }
  }, []);

  return (
    <>
      {isApp ? (
        children
      ) : (
        <>
          <SiteHeader settings={settings} />
          <main id="main">{children}</main>
          <SiteFooter settings={settings} />
        </>
      )}
      <Toaster richColors position="top-right" />
    </>
  );
}
