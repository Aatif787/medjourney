import { describe, expect, it } from "vitest";
import { publicClient } from "@/lib/public-client.server";
import {
  fallbackDoctor,
  fallbackHome,
  fallbackHospital,
  fallbackHospitals,
  fallbackPost,
  fallbackSpecialty,
  fallbackTreatment,
  fallbackTreatmentsPage,
} from "@/lib/public-fallback.server";

describe("Public fallback behavior", () => {
  it("returns null from publicClient when Supabase env vars are missing", () => {
    const prev = {
      SUPABASE_URL: process.env["SUPABASE_URL"],
      NEXT_PUBLIC_SUPABASE_URL: process.env["NEXT_PUBLIC_SUPABASE_URL"],
      VITE_SUPABASE_URL: process.env["VITE_SUPABASE_URL"],
      SUPABASE_PUBLISHABLE_KEY: process.env["SUPABASE_PUBLISHABLE_KEY"],
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"],
      VITE_SUPABASE_PUBLISHABLE_KEY: process.env["VITE_SUPABASE_PUBLISHABLE_KEY"],
    };
    delete process.env["SUPABASE_URL"];
    delete process.env["NEXT_PUBLIC_SUPABASE_URL"];
    delete process.env["VITE_SUPABASE_URL"];
    delete process.env["SUPABASE_PUBLISHABLE_KEY"];
    delete process.env["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"];
    delete process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
    try {
      expect(publicClient()).toBeNull();
    } finally {
      Object.assign(process.env, prev);
    }
  });

  it("provides browsable fallback catalog entries and filters", () => {
    const home = fallbackHome();
    expect(home.specialties.length).toBeGreaterThan(0);
    expect(home.hospitals.length).toBeGreaterThan(0);
    expect(home.doctors.length).toBeGreaterThan(0);
    expect(home.posts.length).toBeGreaterThan(0);
    expect(home.treatments.length).toBeGreaterThan(0);

    expect(fallbackTreatmentsPage("knee").treatments.map((t) => t.slug)).toContain(
      "total-knee-replacement",
    );
    expect(fallbackHospitals({ specialty: "cardiology" }).total).toBe(1);
    expect(fallbackSpecialty("cardiology")?.treatments.length).toBeGreaterThan(0);
    expect(fallbackTreatment("total-knee-replacement")?.treatment.name).toBe(
      "Total Knee Replacement",
    );
    expect(fallbackHospital("demo-harbourview-medical-centre")?.hospital.slug).toBe(
      "demo-harbourview-medical-centre",
    );
    expect(fallbackDoctor("demo-dr-alex-morgan")?.doctor.slug).toBe("demo-dr-alex-morgan");
    expect(fallbackPost("how-to-prepare-for-medical-treatment-abroad")?.post.slug).toBe(
      "how-to-prepare-for-medical-treatment-abroad",
    );
  });

  it("returns null for unknown detail slugs", () => {
    expect(fallbackTreatment("does-not-exist")).toBeNull();
    expect(fallbackHospital("does-not-exist")).toBeNull();
    expect(fallbackDoctor("does-not-exist")).toBeNull();
    expect(fallbackPost("does-not-exist")).toBeNull();
    expect(fallbackSpecialty("does-not-exist")).toBeNull();
  });
});
