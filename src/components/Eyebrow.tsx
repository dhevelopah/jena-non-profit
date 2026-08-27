export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-terracotta-light px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-terracotta-dark">
      {children}
    </span>
  );
}
