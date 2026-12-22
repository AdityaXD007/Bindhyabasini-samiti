export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14 space-y-6" aria-busy="true" aria-live="polite">
      <div className="h-10 w-64 rounded bg-surface-muted" />
      <div className="h-5 w-96 max-w-full rounded bg-surface-muted" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 pt-4">
        <div className="h-48 rounded-lg bg-surface-muted" />
        <div className="h-48 rounded-lg bg-surface-muted" />
        <div className="h-48 rounded-lg bg-surface-muted" />
      </div>
    </div>
  );
}
