// Server Component. Suspense fallback shown during client-side navigations
// between routes. Static pages are fully prerendered, so crawlers never see it.
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex min-h-[60vh] items-center justify-center"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#ffd000] border-t-transparent" />
    </div>
  );
}
