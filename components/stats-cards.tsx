import { Card, CardContent } from "@/components/ui/card"
import { FileText, CheckCircle, XCircle, Clock, AlertTriangle } from "lucide-react"
import type { LoanApplication } from "@/lib/types"

interface StatsCardsProps {
  applications: LoanApplication[]
}

export function StatsCards({ applications }: StatsCardsProps) {
  const stats = {
    total: applications.length,
    approved: applications.filter((a) => a.status === "approved").length,
    denied: applications.filter((a) => a.status === "denied").length,
    pending: applications.filter((a) => a.status === "pending" || a.status === "draft").length,
    flagged: applications.filter((a) => a.flags.length > 0).length,
  }

  const cards = [
    {
      title: "Total Applications",
      value: stats.total,
      icon: FileText,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Approved",
      value: stats.approved,
      icon: CheckCircle,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Denied",
      value: stats.denied,
      icon: XCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Pending Review",
      value: stats.pending,
      icon: Clock,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Flagged",
      value: stats.flagged,
      icon: AlertTriangle,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2 ${card.bgColor}`}>
                <card.icon className={`h-5 w-5 ${card.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{card.value}</p>
                <p className="text-xs text-muted-foreground">{card.title}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
