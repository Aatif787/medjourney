import type { ReactNode } from "react";
import { getSettings } from "@/lib/public-data.server";
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main id="main">{children}</main>
      <SiteFooter settings={settings} />
    </>
  );
}
