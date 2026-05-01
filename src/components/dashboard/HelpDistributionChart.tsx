import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type DayMetric = { day: string; value: number; barClass: string; toneClass: string };

export function HelpDistributionChart({ days }: { days: DayMetric[] }) {
  return (
    <Card className="col-span-12 lg:col-span-8 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Yordam tarqatish tahlili</CardTitle>
      </CardHeader>
      <CardContent className="min-h-[340px]">
        <div className="flex h-[280px] items-end gap-4">
          {days.map((d) => (
            <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
              <div className={`relative w-full rounded-t-lg ${d.toneClass} ${d.barClass}`}>
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-primary">{d.value}</span>
              </div>
              <span className="text-xs text-muted-foreground">{d.day}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
