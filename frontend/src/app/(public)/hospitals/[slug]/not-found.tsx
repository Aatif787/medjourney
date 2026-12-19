import Link from "next/link";
import { EmptyState } from "@/components/site/Cards";

export default function HospitalNotFound() {
  return (
    <div className="container-page py-24">
      <EmptyState title="Hospital not found">
        <Link href="/hospitals" className="text-primary underline">
          Back to directory
        </Link>
      </EmptyState>
    </div>
  );
}
