import { notFound } from "next/navigation";

import { AssignedHelpTable } from "@/components/families/AssignedHelpTable";
import { FamilyDetailBreadcrumbs } from "@/components/families/FamilyDetailBreadcrumbs";
import { FamilyProfileCard } from "@/components/families/FamilyProfileCard";
import { FamilySideCards } from "@/components/families/FamilySideCards";
import { VisitTimeline } from "@/components/families/VisitTimeline";
import { AppShell } from "@/components/layout/AppShell";
import { families, familyDetailsContent } from "@/constants/mock-data";

export default async function FamilyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const family = families.find((item) => item.id === id);

  if (!family) {
    notFound();
  }

  const details = familyDetailsContent[id] ?? familyDetailsContent.f1;

  return (
    <AppShell contentClassName="flex-1 p-8">
      <div className="mx-auto max-w-[1400px]">
        <FamilyDetailBreadcrumbs familyName={details.profile.title} />
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 space-y-6 lg:col-span-8">
            <FamilyProfileCard profile={details.profile} />
            <AssignedHelpTable rows={details.assignedHelp} />
            <VisitTimeline items={details.timeline} />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <FamilySideCards data={details.side} />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
