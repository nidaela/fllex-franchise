export default function CardDark({ className = "", children }) {
  return (
    <div
      className={`rounded-2xl border border-slate-700/50 bg-slate-900/60 shadow-[0_0_0_1px_rgba(148,163,184,0.08)_inset,0_8px_24px_rgba(2,6,23,0.45)] ${className}`}
    >
      {children}
    </div>
  );
}
