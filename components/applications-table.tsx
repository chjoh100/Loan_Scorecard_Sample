"use client"

import { useState } from "react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, Search, AlertTriangle, AlertCircle } from "lucide-react"
import type { LoanApplication, ApplicationStatus, LoanType } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ApplicationsTableProps {
  applications: LoanApplication[]
  showFilters?: boolean
}

const statusConfig: Record<
  ApplicationStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  draft: { label: "Draft", variant: "secondary" },
  pending: { label: "Pending", variant: "outline" },
  approved: { label: "Approved", variant: "default" },
  denied: { label: "Denied", variant: "destructive" },
  supervisor_required: { label: "Needs Supervisor", variant: "outline" },
}

const loanTypeLabels: Record<LoanType, string> = {
  installment: "Installment",
  title: "Title Loan",
}

export function ApplicationsTable({ applications, showFilters = true }: ApplicationsTableProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")

  const filtered = applications.filter((app) => {
    const matchesSearch =
      app.applicantName.toLowerCase().includes(search.toLowerCase()) ||
      app.id.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === "all" || app.status === statusFilter
    const matchesType = typeFilter === "all" || app.loanType === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Loan Applications</CardTitle>
      </CardHeader>
      <CardContent>
        {showFilters && (
          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="denied">Denied</SelectItem>
                <SelectItem value="supervisor_required">Needs Supervisor</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Loan Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="installment">Installment</SelectItem>
                <SelectItem value="title">Title Loan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Applicant</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Requested</TableHead>
                <TableHead className="text-right">Max Approval</TableHead>
                <TableHead className="text-center">Score</TableHead>
                <TableHead>Flags</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Store</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="h-24 text-center text-muted-foreground">
                    No applications found
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{app.applicantName}</p>
                        <p className="text-xs text-muted-foreground">{app.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{loanTypeLabels[app.loanType]}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">${app.requestedAmount.toLocaleString()}</TableCell>
                    <TableCell className="text-right font-medium">${app.maxApprovalAmount.toLocaleString()}</TableCell>
                    <TableCell className="text-center">
                      <div
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold",
                          app.totalScore >= 70
                            ? "bg-success/20 text-success"
                            : app.totalScore >= 50
                              ? "bg-warning/20 text-warning-foreground"
                              : "bg-destructive/20 text-destructive",
                        )}
                      >
                        {app.totalScore}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {app.flags.map((flag, i) => (
                          <div
                            key={i}
                            title={flag.reason}
                            className={cn(
                              "rounded p-1",
                              flag.type === "red"
                                ? "bg-destructive/20 text-destructive"
                                : "bg-warning/20 text-warning-foreground",
                            )}
                          >
                            {flag.type === "red" ? (
                              <AlertCircle className="h-4 w-4" />
                            ) : (
                              <AlertTriangle className="h-4 w-4" />
                            )}
                          </div>
                        ))}
                        {app.flags.length === 0 && <span className="text-muted-foreground">—</span>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusConfig[app.status].variant}>{statusConfig[app.status].label}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{app.storeName}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/applications/${app.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
