import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type RegionCoverage = { name: string; value: string; progressClass: string };

export function RegionalCoverageCard({ mapImage, regions }: { mapImage: string; regions: RegionCoverage[] }) {
  return (
    <Card className="col-span-12 lg:col-span-4 overflow-hidden shadow-sm">
      <CardHeader><CardTitle>Hududiy qamrov</CardTitle></CardHeader>
      <div className="relative h-64 bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mapImage} alt="Hudud xaritasi" className="h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-primary/10" />
      </div>
      <CardContent className="space-y-4 pt-6">
        {regions.map((region) => (
          <div key={region.name} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{region.name}</span>
              <span className="font-bold text-primary">{region.value}</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-muted">
              <div className={`h-full rounded-full bg-primary ${region.progressClass}`} />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
