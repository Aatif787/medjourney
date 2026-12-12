import { isNotFound } from "@tanstack/react-router";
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
      VITE_SUPABASE_URL: process.env["VITE_SUPABASE_URL"],
      SUPABASE_PUBLISHABLE_KEY: process.env["SUPABASE_PUBLISHABLE_KEY"],
      VITE_SUPABASE_PUBLISHABLE_KEY: process.env["VITE_SUPABASE_PUBLISHABLE_KEY"],
    };
    delete process.env["SUPABASE_URL"];
    delete process.env["VITE_SUPABASE_URL"];
    delete process.env["SUPABASE_PUBLISHABLE_KEY"];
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
    expect(fallbackSpecialty("cardiology").treatments.length).toBeGreaterThan(0);
    expect(fallbackTreatment("total-knee-replacement").treatment.name).toBe(
      "Total Knee Replacement",
    );
    expect(fallbackHospital("demo-harbourview-medical-centre").hospital.slug).toBe(
      "demo-harbourview-medical-centre",
    );
    expect(fallbackDoctor("demo-dr-alex-morgan").doctor.slug).toBe("demo-dr-alex-morgan");
    expect(fallbackPost("how-to-prepare-for-medical-treatment-abroad").post.slug).toBe(
      "how-to-prepare-for-medical-treatment-abroad",
    );
  });

  it("throws notFound for unknown detail slugs", () => {
    const catchesNotFound = (fn: () => unknown) => {
      try {
        fn();
        return false;
      } catch (err) {
        return isNotFound(err);
      }
    };
    expect(catchesNotFound(() => fallbackTreatment("does-not-exist"))).toBe(true);
    expect(catchesNotFound(() => fallbackHospital("does-not-exist"))).toBe(true);
    expect(catchesNotFound(() => fallbackDoctor("does-not-exist"))).toBe(true);
    expect(catchesNotFound(() => fallbackPost("does-not-exist"))).toBe(true);
    expect(catchesNotFound(() => fallbackSpecialty("does-not-exist"))).toBe(true);
  });
});
