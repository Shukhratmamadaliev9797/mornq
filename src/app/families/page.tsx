import { AppShell } from "@/components/layout/AppShell";
import { FamiliesDataTable } from "@/components/families/FamiliesDataTable";
import { FamiliesFiltersBar } from "@/components/families/FamiliesFiltersBar";
import { FamiliesPageHeader } from "@/components/families/FamiliesPageHeader";
import { FamiliesPagination } from "@/components/families/FamiliesPagination";
import { FamiliesStatsRow } from "@/components/families/FamiliesStatsRow";
import { familiesManagementRows } from "@/constants/mock-data";

export default function FamiliesPage() {
  return (
    <AppShell contentClassName="flex-1 p-8">
      <FamiliesPageHeader />
      <section className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        <FamiliesFiltersBar />
        <FamiliesDataTable rows={[...familiesManagementRows]} />
        <FamiliesPagination />
      </section>
      <FamiliesStatsRow />
    </AppShell>
  );
}
