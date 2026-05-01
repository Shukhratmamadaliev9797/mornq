import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type HelpTypeSlice = { name: string; percent: string; colorClass: string };

export function HelpTypesCard({ total, slices }: { total: string; slices: HelpTypeSlice[] }) {
  return (
    <Card className="shadow-sm">
      <CardHeader><CardTitle>Yordam turlari</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <p className="text-center text-3xl font-bold text-primary">{total}</p>
        {slices.map((s) => (
          <div key={s.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className={`h-3 w-3 rounded-full ${s.colorClass}`} />
              <span className="text-muted-foreground">{s.name}</span>
            </div>
            <span className="font-bold">{s.percent}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
