"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AlertCircle, AlertTriangle, CheckCircle, Save, Send } from "lucide-react"
import { ScoreGauge } from "./score-gauge"
import { mockScoringCriteria } from "@/lib/mock-data"
import {
  calculateScore,
  calculateTotalScore,
  calculateMaxApproval,
  getApplicableCriteria,
  type ScoringResult,
} from "@/lib/scoring-engine"
import type { LoanType, FlagType } from "@/lib/types"
import { cn } from "@/lib/utils"

interface FormData {
  applicantName: string
  applicantEmail: string
  applicantPhone: string
  requestedAmount: string
  creditScore: string
  dti: string
  employmentMonths: string
  monthlyIncome: string
  vehicleValue: string
  previousLoans: string
  bankruptcyYears: string
}

export function LoanApplicationForm() {
  const [loanType, setLoanType] = useState<LoanType>("installment")
  const [formData, setFormData] = useState<FormData>({
    applicantName: "",
    applicantEmail: "",
    applicantPhone: "",
    requestedAmount: "",
    creditScore: "",
    dti: "",
    employmentMonths: "",
    monthlyIncome: "",
    vehicleValue: "",
    previousLoans: "",
    bankruptcyYears: "",
  })

  const [scoringResults, setScoringResults] = useState<ScoringResult[]>([])
  const [totalScore, setTotalScore] = useState(0)
  const [maxApproval, setMaxApproval] = useState(0)
  const [flags, setFlags] = useState<{ type: FlagType; reason: string }[]>([])

  useEffect(() => {
    const criteria = getApplicableCriteria(mockScoringCriteria, loanType)
    const results: ScoringResult[] = []
    const newFlags: { type: FlagType; reason: string }[] = []

    const valueMap: Record<string, keyof FormData> = {
      "Credit Score": "creditScore",
      "Debt-to-Income Ratio": "dti",
      "Employment Duration": "employmentMonths",
      "Monthly Income": "monthlyIncome",
      "Vehicle Value": "vehicleValue",
      "Previous Loan History": "previousLoans",
      "Bankruptcy History": "bankruptcyYears",
    }

    criteria.forEach((c) => {
      const field = valueMap[c.name]
      const rawValue = field ? Number.parseFloat(formData[field]) || 0 : 0

      if (rawValue > 0) {
        const { score, flag } = calculateScore(c, rawValue)
        const weightedScore = (score * c.weight) / 100

        results.push({
          criteriaId: c.id,
          criteriaName: c.name,
          rawValue,
          score,
          weight: c.weight,
          weightedScore,
          flag,
        })

        if (flag !== "none") {
          newFlags.push({
            type: flag,
            reason: `${c.name}: ${c.flagRules[flag === "red" ? "redFlag" : "yellowFlag"]}`,
          })
        }
      }
    })

    setScoringResults(results)
    setFlags(newFlags)

    const total = calculateTotalScore(results)
    setTotalScore(total)

    const requested = Number.parseFloat(formData.requestedAmount) || 0
    setMaxApproval(calculateMaxApproval(requested, total, newFlags))
  }, [formData, loanType])

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const requiresSupervisor = flags.some((f) => f.type === "yellow") && !flags.some((f) => f.type === "red")
  const isAutoDecline = flags.some((f) => f.type === "red")

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>New Loan Application</CardTitle>
            <CardDescription>Complete the form below to calculate loan eligibility</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={loanType} onValueChange={(v) => setLoanType(v as LoanType)}>
              <TabsList className="mb-6">
                <TabsTrigger value="installment">Installment Loan</TabsTrigger>
                <TabsTrigger value="title">Title Loan</TabsTrigger>
              </TabsList>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Applicant Information</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.applicantName}
                        onChange={(e) => handleInputChange("applicantName", e.target.value)}
                        placeholder="John Smith"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.applicantEmail}
                        onChange={(e) => handleInputChange("applicantEmail", e.target.value)}
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={formData.applicantPhone}
                        onChange={(e) => handleInputChange("applicantPhone", e.target.value)}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="amount">Requested Amount ($)</Label>
                      <Input
                        id="amount"
                        type="number"
                        value={formData.requestedAmount}
                        onChange={(e) => handleInputChange("requestedAmount", e.target.value)}
                        placeholder="10000"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-medium mb-4">Scoring Criteria</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="creditScore">Credit Score</Label>
                      <Input
                        id="creditScore"
                        type="number"
                        value={formData.creditScore}
                        onChange={(e) => handleInputChange("creditScore", e.target.value)}
                        placeholder="680"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dti">Debt-to-Income Ratio (%)</Label>
                      <Input
                        id="dti"
                        type="number"
                        value={formData.dti}
                        onChange={(e) => handleInputChange("dti", e.target.value)}
                        placeholder="35"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="income">Monthly Income ($)</Label>
                      <Input
                        id="income"
                        type="number"
                        value={formData.monthlyIncome}
                        onChange={(e) => handleInputChange("monthlyIncome", e.target.value)}
                        placeholder="5000"
                      />
                    </div>
                    {loanType === "installment" && (
                      <div className="space-y-2">
                        <Label htmlFor="employment">Employment Duration (months)</Label>
                        <Input
                          id="employment"
                          type="number"
                          value={formData.employmentMonths}
                          onChange={(e) => handleInputChange("employmentMonths", e.target.value)}
                          placeholder="24"
                        />
                      </div>
                    )}
                    {loanType === "title" && (
                      <div className="space-y-2">
                        <Label htmlFor="vehicle">Vehicle Value ($)</Label>
                        <Input
                          id="vehicle"
                          type="number"
                          value={formData.vehicleValue}
                          onChange={(e) => handleInputChange("vehicleValue", e.target.value)}
                          placeholder="15000"
                        />
                      </div>
                    )}
                    <div className="space-y-2">
                      <Label htmlFor="prevLoans">Previous Loans (count)</Label>
                      <Input
                        id="prevLoans"
                        type="number"
                        value={formData.previousLoans}
                        onChange={(e) => handleInputChange("previousLoans", e.target.value)}
                        placeholder="2"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bankruptcy">Years Since Bankruptcy</Label>
                      <Input
                        id="bankruptcy"
                        type="number"
                        value={formData.bankruptcyYears}
                        onChange={(e) => handleInputChange("bankruptcyYears", e.target.value)}
                        placeholder="10"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scoring Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            {scoringResults.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                Enter criteria values above to see scoring breakdown
              </p>
            ) : (
              <div className="space-y-3">
                {scoringResults.map((result) => (
                  <div
                    key={result.criteriaId}
                    className={cn(
                      "flex items-center justify-between rounded-lg border p-3",
                      result.flag === "red" && "border-destructive/50 bg-destructive/5",
                      result.flag === "yellow" && "border-warning/50 bg-warning/5",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {result.flag === "red" && <AlertCircle className="h-4 w-4 text-destructive" />}
                      {result.flag === "yellow" && <AlertTriangle className="h-4 w-4 text-warning" />}
                      {result.flag === "none" && <CheckCircle className="h-4 w-4 text-success" />}
                      <div>
                        <p className="font-medium text-sm">{result.criteriaName}</p>
                        <p className="text-xs text-muted-foreground">
                          Value: {result.rawValue} | Weight: {result.weight}%
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{result.score}</p>
                      <p className="text-xs text-muted-foreground">+{result.weightedScore.toFixed(1)} pts</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Score Summary</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <ScoreGauge score={totalScore} size="lg" />
            <Separator />
            <div className="w-full space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Requested Amount</span>
                <span className="font-medium">
                  ${(Number.parseFloat(formData.requestedAmount) || 0).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max Approval</span>
                <span className="font-bold text-lg text-success">${maxApproval.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Flags</CardTitle>
          </CardHeader>
          <CardContent>
            {flags.length === 0 ? (
              <div className="flex items-center gap-2 text-success">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm">No risk flags</span>
              </div>
            ) : (
              <div className="space-y-2">
                {flags.map((flag, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex items-start gap-2 rounded-lg p-2 text-sm",
                      flag.type === "red"
                        ? "bg-destructive/10 text-destructive"
                        : "bg-warning/10 text-warning-foreground",
                    )}
                  >
                    {flag.type === "red" ? (
                      <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                    )}
                    <span>{flag.reason}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Decision</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isAutoDecline && (
              <Badge variant="destructive" className="w-full justify-center py-2">
                Auto-Decline (Red Flag)
              </Badge>
            )}
            {requiresSupervisor && (
              <Badge variant="outline" className="w-full justify-center py-2 border-warning text-warning-foreground">
                Requires Supervisor Approval
              </Badge>
            )}
            {!isAutoDecline && !requiresSupervisor && totalScore > 0 && (
              <Badge variant="default" className="w-full justify-center py-2 bg-success text-success-foreground">
                Eligible for Approval
              </Badge>
            )}

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 bg-transparent">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button className="flex-1" disabled={isAutoDecline || !formData.applicantName}>
                <Send className="h-4 w-4 mr-2" />
                Submit
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
