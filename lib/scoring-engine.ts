import type { FlagType, LoanType, ScoringCriteria } from "./types"

export interface ScoringInput {
  criteriaId: string
  value: number
}

export interface ScoringResult {
  criteriaId: string
  criteriaName: string
  rawValue: number
  score: number
  weight: number
  weightedScore: number
  flag: FlagType
}

export function calculateScore(criteria: ScoringCriteria, value: number): { score: number; flag: FlagType } {
  const { thresholds, flagRules } = criteria
  let score = 0
  let flag: FlagType = "none"

  // Determine score based on thresholds (higher is better for most criteria)
  if (criteria.name === "Debt-to-Income Ratio") {
    // Lower is better for DTI
    if (value <= thresholds.excellent) score = 100
    else if (value <= thresholds.good) score = 80
    else if (value <= thresholds.fair) score = 60
    else if (value <= thresholds.poor) score = 40
    else score = 20

    if (value > 50) flag = "red"
    else if (value > 40) flag = "yellow"
  } else {
    // Higher is better for most criteria
    if (value >= thresholds.excellent) score = 100
    else if (value >= thresholds.good) score = 80
    else if (value >= thresholds.fair) score = 60
    else if (value >= thresholds.poor) score = 40
    else score = 20

    // Check flag rules
    if (criteria.name === "Credit Score") {
      if (value < 580) flag = "red"
      else if (value < 620) flag = "yellow"
    } else if (criteria.name === "Employment Duration") {
      if (value < 6) flag = "red"
      else if (value < 12) flag = "yellow"
    } else if (criteria.name === "Monthly Income") {
      if (value < 2000) flag = "red"
      else if (value < 3000) flag = "yellow"
    } else if (criteria.name === "Vehicle Value") {
      if (value < 5000) flag = "red"
      else if (value < 8000) flag = "yellow"
    }
  }

  return { score, flag }
}

export function calculateTotalScore(results: ScoringResult[]): number {
  const totalWeight = results.reduce((sum, r) => sum + r.weight, 0)
  const weightedSum = results.reduce((sum, r) => sum + r.weightedScore, 0)
  return totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 100) : 0
}

export function calculateMaxApproval(requestedAmount: number, totalScore: number, flags: { type: FlagType }[]): number {
  const hasRedFlag = flags.some((f) => f.type === "red")
  if (hasRedFlag) return 0

  if (totalScore >= 80) return requestedAmount
  if (totalScore >= 70) return Math.round(requestedAmount * 0.85)
  if (totalScore >= 60) return Math.round(requestedAmount * 0.7)
  if (totalScore >= 50) return Math.round(requestedAmount * 0.5)
  return 0
}

export function getApplicableCriteria(allCriteria: ScoringCriteria[], loanType: LoanType): ScoringCriteria[] {
  return allCriteria.filter((c) => c.isActive && (c.loanType === "both" || c.loanType === loanType))
}
