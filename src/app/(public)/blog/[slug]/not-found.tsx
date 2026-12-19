import Link from "next/link";
import { EmptyState } from "@/components/site/Cards";

export default function PostNotFound() {
  return (
    <div className="container-page py-24">
      <EmptyState title="Article not found">
        <Link href="/blog" className="text-primary underline">
          Browse guides
        </Link>
      </EmptyState>
    </div>
  );
}
