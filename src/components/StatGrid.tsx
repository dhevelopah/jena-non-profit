export default function StatGrid({
  stats,
}: {
  stats: { value: string; label: string }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <div className="font-display text-3xl font-bold text-terracotta sm:text-4xl">
            {stat.value}
          </div>
          <div className="mt-1.5 text-sm text-muted-foreground">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
