import { CheckCircle2, CircleEllipsis, UserPlus } from "lucide-react";

const stats = [
  {
    label: "Yangi ro'yxatlar",
    value: "142",
    hint: "So'nggi 30 kunda qo'shilgan",
    badge: "+12%",
    badgeClass: "bg-green-50 text-green-600",
    iconClass: "bg-blue-50 text-blue-600",
    icon: UserPlus,
  },
  {
    label: "Faol yordam",
    value: "1,894",
    hint: "Umumiy bazaning 76%",
    badge: "Barqaror",
    badgeClass: "bg-slate-50 text-slate-400",
    iconClass: "bg-green-50 text-green-600",
    icon: CheckCircle2,
  },
  {
    label: "Ko'rib chiqish kutilmoqda",
    value: "588",
    hint: "Zudlik bilan joyiga tashrif kerak",
    badge: "Amal talab",
    badgeClass: "bg-red-100/60 text-red-600",
    iconClass: "bg-orange-50 text-orange-600",
    icon: CircleEllipsis,
  },
] as const;

export function FamiliesStatsRow() {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className={`rounded-lg p-2 ${stat.iconClass}`}><Icon className="h-5 w-5" /></span>
                <span className={`rounded px-2 py-0.5 text-xs font-bold ${stat.badgeClass}`}>{stat.badge}</span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{stat.label}</p>
              <p className="mt-1 text-4xl font-bold text-blue-900">{stat.value}</p>
              <p className="mt-2 text-[10px] text-slate-400">{stat.hint}</p>
          </div>
        );
      })}
    </div>
  );
}
