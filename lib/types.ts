export type UserRole = "csr" | "store_manager" | "corporate_admin" | "auditor"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  storeId: string
  storeName: string
  companyId: string
}

export type LoanType = "installment" | "title"

export type ApplicationStatus = "draft" | "pending" | "approved" | "denied" | "supervisor_required"

export type FlagType = "red" | "yellow" | "none"

export interface ScoringCriteria {
  id: string
  name: string
  category: string
  weight: number
  thresholds: {
    excellent: number
    good: number
    fair: number
    poor: number
  }
  flagRules: {
    yellowFlag: string | null
    redFlag: string | null
  }
  loanType: LoanType | "both"
  isActive: boolean
}

export interface LoanApplication {
  id: string
  applicantName: string
  applicantEmail: string
  applicantPhone: string
  loanType: LoanType
  requestedAmount: number
  maxApprovalAmount: number
  totalScore: number
  status: ApplicationStatus
  flags: { type: FlagType; reason: string }[]
  requiresSupervisor: boolean
  storeId: string
  storeName: string
  createdBy: string
  createdAt: string
  updatedAt: string
  scoringDetails: {
    criteriaId: string
    criteriaName: string
    rawValue: number
    score: number
    weight: number
    weightedScore: number
    flag: FlagType
  }[]
}

export interface Store {
  id: string
  name: string
  address: string
  companyId: string
}

export interface Company {
  id: string
  name: string
  stores: Store[]
}
