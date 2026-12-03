'use client';

// Last-resort boundary for errors thrown in the root layout itself. It
// replaces the root layout, so it must render its own <html> and <body>.
import './globals.css';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-US">
      <body className="min-h-screen bg-[#0b0914] text-[#f4f4f6] antialiased">
        <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
          <div className="w-24 h-1.5 bg-[#ffd000] mx-auto mb-8 rounded-full" />
          <h1 className="text-3xl sm:text-4xl font-black mb-4 uppercase tracking-tighter">
            Something went wrong
          </h1>
          {error.digest ? (
            <p className="text-[#e5e7eb]/60 text-sm mb-10">Ref: {error.digest}</p>
          ) : (
            <div className="mb-10" />
          )}
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#ffd000] text-[#0b0914] font-black uppercase tracking-widest text-sm"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
