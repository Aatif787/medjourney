import Link from "next/link";
import { EmptyState } from "@/components/site/Cards";

export default function TreatmentNotFound() {
  return (
    <div className="container-page py-24">
      <EmptyState title="Treatment not found">
        <Link href="/treatments" className="text-primary underline">
          Browse treatments
        </Link>
      </EmptyState>
    </div>
  );
}
