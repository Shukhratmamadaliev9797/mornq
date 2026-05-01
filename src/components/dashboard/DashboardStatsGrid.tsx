import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export type DashboardStat = {
  title: string;
  value: string;
  hint: string;
  tone: "ijobiy" | "oddiy" | "salbiy";
  icon: string;
  progress?: string;
};

const toneStyles = {
  ijobiy: "bg-emerald-100 text-emerald-700",
  oddiy: "bg-slate-100 text-slate-700",
  salbiy: "bg-red-100 text-red-700",
} as const;

export function DashboardStatsGrid({ stats }: { stats: DashboardStat[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <Card key={item.title} className="shadow-sm">
          <CardContent className="flex items-start justify-between p-6">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{item.title}</p>
              <p className="text-4xl font-bold text-primary">{item.value}</p>
              {item.progress ? (
                <div className="mt-4 h-1.5 w-full rounded-full bg-muted">
                  <div className={`h-full rounded-full bg-primary ${item.progress}`} />
                </div>
              ) : (
                <Badge className={`mt-2 ${toneStyles[item.tone]}`}>{item.hint}</Badge>
              )}
            </div>
            <div className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-bold text-primary">{item.icon}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
