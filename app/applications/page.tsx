import { AppSidebar } from "@/components/app-sidebar"
import { ApplicationsTable } from "@/components/applications-table"
import { mockApplications } from "@/lib/mock-data"

export default function ApplicationsPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Loan Applications</h1>
          <p className="text-muted-foreground">View and manage all loan applications</p>
        </div>

        <ApplicationsTable applications={mockApplications} showFilters />
      </main>
    </div>
  )
}
