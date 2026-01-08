import { AppSidebar } from "@/components/app-sidebar"
import { RulesConfig } from "@/components/rules-config"

export default function RulesPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Rule Configuration</h1>
          <p className="text-muted-foreground">Configure underwriting criteria, thresholds, weights, and flag rules</p>
        </div>

        <RulesConfig />
      </main>
    </div>
  )
}
