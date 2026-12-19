import { existsSync } from "node:fs";
import path from "node:path";
import { act, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { enquirySchema } from "@/lib/enquiry-schema";
import { QueryClient, QueryClientProvider, useQuery } from "@/lib/query";

const APP_ROOT = path.resolve(process.cwd(), "src/app");

describe("Next.js App Router routes", () => {
  it("contains all public, admin, auth, media, and sitemap entrypoints", () => {
    const expectedFiles = [
      "layout.tsx",
      "not-found.tsx",
      "error.tsx",
      "global-error.tsx",
      "media/[...path]/route.ts",
      "sitemap.xml/route.ts",
      "auth/page.tsx",
      "(public)/layout.tsx",
      "(public)/page.tsx",
      "(public)/about/page.tsx",
      "(public)/privacy/page.tsx",
      "(public)/contact/page.tsx",
      "(public)/treatments/page.tsx",
      "(public)/treatments/[slug]/page.tsx",
      "(public)/treatments/[slug]/not-found.tsx",
      "(public)/treatments/category/[slug]/page.tsx",
      "(public)/treatments/category/[slug]/not-found.tsx",
      "(public)/hospitals/page.tsx",
      "(public)/hospitals/[slug]/page.tsx",
      "(public)/hospitals/[slug]/not-found.tsx",
      "(public)/doctors/page.tsx",
      "(public)/doctors/[slug]/page.tsx",
      "(public)/doctors/[slug]/not-found.tsx",
      "(public)/blog/page.tsx",
      "(public)/blog/[slug]/page.tsx",
      "(public)/blog/[slug]/not-found.tsx",
      "admin/layout.tsx",
      "admin/page.tsx",
      "admin/categories/page.tsx",
      "admin/team/page.tsx",
      "admin/media/page.tsx",
      "admin/settings/page.tsx",
      "admin/doctors/page.tsx",
      "admin/doctors/[id]/page.tsx",
      "admin/hospitals/page.tsx",
      "admin/hospitals/[id]/page.tsx",
      "admin/treatments/page.tsx",
      "admin/treatments/[id]/page.tsx",
      "admin/posts/page.tsx",
      "admin/posts/[id]/page.tsx",
      "admin/enquiries/page.tsx",
      "admin/enquiries/[id]/page.tsx",
    ];

    for (const rel of expectedFiles) {
      expect(existsSync(path.join(APP_ROOT, rel)), rel).toBe(true);
    }
  });
});

describe("enquirySchema", () => {
  it("validates valid input and enforces consent and honeypot", () => {
    const valid = {
      full_name: "Jane Doe",
      country: "United Kingdom",
      email: "jane@example.com",
      phone: "",
      treatment_interest: "Orthopaedics",
      treatment_id: "",
      message: "Looking for consultation dates",
      preferred_contact: "email" as const,
      consent: true as const,
      website: "",
    };

    expect(enquirySchema.safeParse(valid).success).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, website: "https://spam.example" }).success).toBe(
      false,
    );
  });
});

describe("QueryClient & useQuery", () => {
  it("respects enabled: false and supports prefix invalidation", async () => {
    const client = new QueryClient();
    const disabledFn = vi.fn(async () => "never");
    let count = 0;
    const itemsFn = vi.fn(async () => {
      count += 1;
      return `v${count}`;
    });

    function Probe() {
      const disabled = useQuery({
        queryKey: ["admin", "disabled"],
        queryFn: disabledFn,
        enabled: false,
      });
      const items = useQuery({ queryKey: ["admin", "items", "list"], queryFn: itemsFn });
      return (
        <div>
          <span data-testid="disabled">{String(disabled.isLoading)}</span>
          <span data-testid="items">{items.data ?? "loading"}</span>
        </div>
      );
    }

    render(
      <QueryClientProvider client={client}>
        <Probe />
      </QueryClientProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("items")).toHaveTextContent("v1"));
    expect(screen.getByTestId("disabled")).toHaveTextContent("false");
    expect(disabledFn).not.toHaveBeenCalled();

    await act(async () => {
      client.invalidateQueries({ queryKey: ["admin", "items"] });
    });

    await waitFor(() => expect(screen.getByTestId("items")).toHaveTextContent("v2"));
    expect(disabledFn).not.toHaveBeenCalled();
  });
});
