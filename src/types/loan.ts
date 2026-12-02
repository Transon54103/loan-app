export type LoanStatus = 'pending' | 'reviewing' | 'approved' | 'rejected'

export type HistoryKey = 'submitted' | 'reviewing' | 'approved' | 'rejected'

export interface HistoryEntry {
  key: HistoryKey
  date: string
  note?: string
}

export interface Loan {
  id: string
  name: string
  idNumber: string
  phone: string
  amount: number
  term: number
  purpose: string
  income: number
  status: LoanStatus
  createdAt: string
  history: HistoryEntry[]
}

export interface NewLoanInput {
  name: string
  idNumber: string
  phone: string
  amount: number
  term: number
  purpose: string
  income: number
}
