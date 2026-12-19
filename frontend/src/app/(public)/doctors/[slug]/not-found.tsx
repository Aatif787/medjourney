import Link from "next/link";
import { EmptyState } from "@/components/site/Cards";

export default function DoctorNotFound() {
  return (
    <div className="container-page py-24">
      <EmptyState title="Doctor not found">
        <Link href="/doctors" className="text-primary underline">
          Back to doctors
        </Link>
      </EmptyState>
    </div>
  );
}
