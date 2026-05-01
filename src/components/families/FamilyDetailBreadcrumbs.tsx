import { ChevronRight } from "lucide-react";

export function FamilyDetailBreadcrumbs({ familyName }: { familyName: string }) {
  return (
    <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
      <span className="cursor-pointer hover:text-primary">Boshqaruv paneli</span>
      <ChevronRight className="h-4 w-4" />
      <span className="cursor-pointer hover:text-primary">Oilalar</span>
      <ChevronRight className="h-4 w-4" />
      <span className="font-semibold text-primary">{familyName}</span>
    </nav>
  );
}
