import Link from "next/link";
import { EmptyState } from "@/components/site/Cards";

export default function SpecialtyNotFound() {
  return (
    <div className="container-page py-24">
      <EmptyState title="Specialty not found">
        <Link href="/treatments" className="text-primary underline">
          Browse all treatments
        </Link>
      </EmptyState>
    </div>
  );
}
