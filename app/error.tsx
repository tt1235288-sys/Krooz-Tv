'use client';

// Route-level error boundary. Renders inside the root layout (header/footer
// stay visible). Next.js serves error responses with noindex semantics.
import { useEffect } from 'react';
import Link from 'next/link';

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface the error in the browser console / monitoring.
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
      <div className="w-24 h-1.5 bg-[#ffd000] mx-auto mb-8 rounded-full" />
      <h1 className="text-3xl sm:text-4xl font-black text-[#f4f4f6] mb-4 uppercase tracking-tighter">
        Something went wrong
      </h1>
      {error.digest ? (
        <p className="text-[#e5e7eb]/60 text-sm mb-10">Ref: {error.digest}</p>
      ) : (
        <div className="mb-10" />
      )}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#ffd000] text-[#0b0914] font-black uppercase tracking-widest text-sm transition-transform hover:scale-105"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#0a2540] border-2 border-[#ffd000] text-[#f4f4f6] font-black uppercase tracking-widest text-sm transition-transform hover:scale-105"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
