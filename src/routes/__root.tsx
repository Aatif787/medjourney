import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportError } from "../lib/error-reporting";
import { getSettings } from "@/lib/public.functions";
import type { SiteSettings } from "@/lib/brand";
import { SiteHeader, SiteFooter, MobileActionBar } from "@/components/site/SiteChrome";
import { Toaster } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center bg-background">
      <div className="container-page max-w-xl py-24">
        <p className="eyebrow">Error 404</p>
        <h1 className="h-section mt-3">We couldn't find that page</h1>
        <p className="lede mt-4">
          The page may have moved. You can browse treatments or talk to a coordinator instead.
        </p>
        <div className="btn-stack mt-8 flex flex-wrap gap-3">
          <Link to="/treatments" className="btn btn-primary">
            Browse treatments
          </Link>
          <Link to="/" className="btn btn-secondary">
            Go to the home page
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center bg-background">
      <div className="container-page max-w-xl py-24">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="h-section mt-3">This page didn't load</h1>
        <p className="lede mt-4">
          The problem is on our side. Try again, or go back to the home page.
        </p>
        <div className="btn-stack mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn btn-primary"
          >
            Try again
          </button>
          <a href="/" className="btn btn-secondary">
            Go to the home page
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async () => {
    try {
      return { settings: (await getSettings()) as SiteSettings | null };
    } catch {
      return { settings: null };
    }
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#fafaf7" },
      { title: "MedJourney — Medical treatment abroad, coordinated" },
      {
        name: "description",
        content:
          "Explore treatments, accredited hospitals and certified specialists, and request a personalized assessment from a coordinator.",
      },
      { property: "og:title", content: "MedJourney — Medical treatment abroad, coordinated" },
      {
        property: "og:description",
        content:
          "Explore treatments, accredited hospitals and certified specialists, and request a personalized assessment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "preload",
        href: "/fonts/source-serif-4-latin-opsz-normal.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/public-sans-latin-wght-normal.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { settings } = Route.useLoaderData();
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isApp = pathname.startsWith("/admin") || pathname.startsWith("/auth");

  useEffect(() => {
    try {
      const { data } = supabase.auth.onAuthStateChange((event) => {
        if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
        router.invalidate();
        if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
      });
      return () => data?.subscription?.unsubscribe();
    } catch (e) {
      console.warn("Supabase auth listener initialized in fallback mode:", e);
    }
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      {isApp ? (
        <Outlet />
      ) : (
        <>
          <SiteHeader settings={settings} />
          <main id="main">
            <Outlet />
          </main>
          <SiteFooter settings={settings} />
          <MobileActionBar settings={settings} />
        </>
      )}
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
