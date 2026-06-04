export default function LoadingIndicator() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center gap-3 rounded-2xl bg-canvas-white px-6 py-8 text-storm-gray shadow-sm"
    >
      <span
        aria-hidden="true"
        className="size-5 animate-spin rounded-full border-2 border-cloud-mist border-t-action-terracotta"
      />
      <span className="text-body font-medium">Analyse en cours…</span>
    </div>
  );
}
