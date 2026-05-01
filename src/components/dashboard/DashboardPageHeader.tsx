import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function DashboardPageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <h2 className="text-2xl font-semibold text-primary">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex gap-3">
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" /> Eksport
        </Button>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Yangi vazifa
        </Button>
      </div>
    </div>
  );
}
