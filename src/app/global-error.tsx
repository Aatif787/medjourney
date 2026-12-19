"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/error-reporting";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
    reportError(error, { boundary: "next_global_error" });
  }, [error]);

  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center bg-[#fafafa] p-6 text-[#111]">
        <div className="w-full max-w-md p-8 text-center">
          <h1 className="mb-2 text-xl font-semibold">This page didn&apos;t load</h1>
          <p className="mb-6 text-sm text-gray-600">
            Something went wrong on our end. You can try refreshing or head back home.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => reset()}
              className="rounded-md bg-[#111] px-4 py-2 text-sm text-white"
            >
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm text-[#111]"
            >
              Go home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
