"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, FileText, Settings, User, Shield } from "lucide-react"
import { useState } from "react"

const mockAuditLogs = [
  {
    id: "log-1",
    action: "Application Approved",
    category: "application",
    user: "Sarah Johnson",
    target: "APP-001 (John Smith)",
    timestamp: "2025-01-08 14:30:00",
    details: "Approved installment loan for $12,500",
  },
  {
    id: "log-2",
    action: "Rule Updated",
    category: "config",
    user: "Sarah Johnson",
    target: "Credit Score Threshold",
    timestamp: "2025-01-08 12:15:00",
    details: "Changed yellow flag threshold from 620 to 610",
  },
  {
    id: "log-3",
    action: "User Created",
    category: "user",
    user: "Sarah Johnson",
    target: "Emily Davis",
    timestamp: "2025-01-07 16:45:00",
    details: "Created CSR account for Downtown Branch",
  },
  {
    id: "log-4",
    action: "Application Denied",
    category: "application",
    user: "Mike Chen",
    target: "APP-003 (Robert Chen)",
    timestamp: "2025-01-07 11:45:00",
    details: "Auto-denied due to red flags: Credit score, DTI",
  },
  {
    id: "log-5",
    action: "Permission Changed",
    category: "security",
    user: "Sarah Johnson",
    target: "Mike Chen",
    timestamp: "2025-01-06 09:30:00",
    details: "Upgraded role from CSR to Store Manager",
  },
]

const categoryIcons = {
  application: FileText,
  config: Settings,
  user: User,
  security: Shield,
}

const categoryColors = {
  application: "bg-accent/20 text-accent-foreground",
  config: "bg-warning/20 text-warning-foreground",
  user: "bg-primary/20 text-primary",
  security: "bg-destructive/20 text-destructive",
}

export default function AuditPage() {
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const filtered = mockAuditLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.target.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = categoryFilter === "all" || log.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Audit Log</h1>
          <p className="text-muted-foreground">Track all system activities and changes for compliance</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Activity History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search logs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="application">Applications</SelectItem>
                  <SelectItem value="config">Configuration</SelectItem>
                  <SelectItem value="user">User Management</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              {filtered.map((log) => {
                const Icon = categoryIcons[log.category as keyof typeof categoryIcons]
                return (
                  <div key={log.id} className="flex gap-4 rounded-lg border p-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        categoryColors[log.category as keyof typeof categoryColors]
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium">{log.action}</p>
                          <p className="text-sm text-muted-foreground">
                            by {log.user} → {log.target}
                          </p>
                        </div>
                        <Badge variant="outline" className="shrink-0">
                          {log.timestamp}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{log.details}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
