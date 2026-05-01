import { AppShell } from "@/components/layout/AppShell";
import { RegionCards } from "@/components/map/RegionCards";
import { regions } from "@/constants/mock-data";

export default function MapPage() {
  return (
    <AppShell>
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Xarita</h2>
        <RegionCards regions={regions} />
      </div>
    </AppShell>
  );
}
