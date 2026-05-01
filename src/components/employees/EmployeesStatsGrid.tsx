type Stat = {
  title: string;
  value: string;
  badge?: string;
  badgeClass?: string;
  icon?: string;
  progress?: string;
};

export function EmployeesStatsGrid({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.title} className="rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <p className="mb-2 text-xs uppercase tracking-widest text-slate-500">{stat.title}</p>
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-bold text-primary">{stat.value}</h3>
            {stat.badge && <span className={`rounded px-2 py-1 text-xs font-bold ${stat.badgeClass}`}>{stat.badge}</span>}
            {stat.icon && <span className="text-lg text-[var(--m-primary-container)]">{stat.icon}</span>}
            {stat.progress && (
              <div className="h-1.5 w-12 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full bg-primary ${stat.progress}`} />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
