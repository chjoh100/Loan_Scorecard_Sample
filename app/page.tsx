import { AppSidebar } from "@/components/app-sidebar"
import { StatsCards } from "@/components/stats-cards"
import { ApplicationsTable } from "@/components/applications-table"
import { mockApplications } from "@/lib/mock-data"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Overview of loan applications and scoring metrics</p>
        </div>

        <div className="space-y-6">
          <StatsCards applications={mockApplications} />
          <ApplicationsTable applications={mockApplications} />
        </div>
      </main>
    </div>
  )
}
