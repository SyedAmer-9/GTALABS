"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-display uppercase tracking-widest">Something crashed</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try again or head home.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => reset()} className="btn-neon rounded-md px-4 py-2 text-sm">
            Try again
          </button>
          <a href="/" className="rounded-md border px-4 py-2 text-sm hover:bg-secondary">
            Home
          </a>
        </div>
      </div>
    </div>
  );
}
