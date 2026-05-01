import { AppShell } from "@/components/layout/AppShell";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { DashboardStatsGrid } from "@/components/dashboard/DashboardStatsGrid";
import { DelayedTasksCard } from "@/components/dashboard/DelayedTasksCard";
import { HelpDistributionChart } from "@/components/dashboard/HelpDistributionChart";
import { HelpTypesCard } from "@/components/dashboard/HelpTypesCard";
import { RecentActionsTable } from "@/components/dashboard/RecentActionsTable";
import { RegionalCoverageCard } from "@/components/dashboard/RegionalCoverageCard";
import { dashboardContent } from "@/constants/mock-data";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <DashboardPageHeader title={dashboardContent.header.title} description={dashboardContent.header.description} />
        <DashboardStatsGrid stats={[...dashboardContent.stats]} />
        <div className="grid grid-cols-12 gap-6">
          <HelpDistributionChart days={[...dashboardContent.weeklyDistribution]} />
          <div className="col-span-12 space-y-6 lg:col-span-4">
            <HelpTypesCard total={dashboardContent.helpTypes.total} slices={dashboardContent.helpTypes.slices} />
            <DelayedTasksCard count={dashboardContent.delayedTasks.count} tasks={dashboardContent.delayedTasks.tasks} />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <RecentActionsTable rows={[...dashboardContent.recentActions]} />
          <RegionalCoverageCard
            mapImage={dashboardContent.regionalCoverage.mapImage}
            regions={dashboardContent.regionalCoverage.regions}
          />
        </div>
      </div>
    </AppShell>
  );
}
