export default function Loading() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="container flex min-h-screen items-center justify-center">
        <div className="rounded-full border border-white/10 bg-surface px-8 py-6 text-center shadow-surface">
          <p className="text-sm uppercase tracking-[0.32em] text-accent/80">Loading</p>
          <p className="mt-3 text-xl font-semibold text-white">Preparing a premium experience…</p>
        </div>
      </div>
    </div>
  );
}
