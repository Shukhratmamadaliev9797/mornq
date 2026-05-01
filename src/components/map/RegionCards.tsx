import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Region } from "@/types";

export function RegionCards({ regions }: { regions: Region[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {regions.map((region) => (
        <Card key={region.id} className="shadow-sm">
          <CardHeader>
            <CardTitle>{region.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm text-muted-foreground">
            <p>Mas’ul: {region.manager}</p>
            <p>Oilalar: {region.familiesCount}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
