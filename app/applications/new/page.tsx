import { AppSidebar } from "@/components/app-sidebar"
import { LoanApplicationForm } from "@/components/loan-application-form"

export default function NewApplicationPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">New Loan Application</h1>
          <p className="text-muted-foreground">
            Enter applicant details and scoring criteria for real-time eligibility calculation
          </p>
        </div>

        <LoanApplicationForm />
      </main>
    </div>
  )
}
