export default function Loading() {
  return (
    <div className="container-page py-20" aria-busy="true" aria-live="polite">
      <div className="mx-auto max-w-3xl space-y-6 animate-pulse">
        <div className="h-4 w-32 rounded bg-surface-alt" />
        <div className="h-10 w-3/4 rounded bg-surface-alt" />
        <div className="h-5 w-full rounded bg-surface" />
        <div className="h-5 w-5/6 rounded bg-surface" />
        <div className="grid gap-6 pt-8 sm:grid-cols-2">
          <div className="h-48 rounded-xl bg-surface" />
          <div className="h-48 rounded-xl bg-surface" />
        </div>
      </div>
    </div>
  );
}
