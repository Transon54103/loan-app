import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Loan, LoanStatus, NewLoanInput } from '../types/loan'
import { loadLoans, saveLoans } from '../lib/storage'
import { nextLoanId } from '../lib/id'

type AdvanceableStatus = Exclude<LoanStatus, 'pending'>

interface LoansContextValue {
  loans: Loan[]
  addLoan: (input: NewLoanInput) => Loan
  advanceStatus: (id: string, next: AdvanceableStatus, note?: string) => void
}

const LoansContext = createContext<LoansContextValue | null>(null)

export function LoansProvider({ children }: { children: ReactNode }) {
  const [loans, setLoans] = useState<Loan[]>(() => loadLoans())

  const addLoan = useCallback(
    (input: NewLoanInput): Loan => {
      const nowIso = new Date().toISOString()
      const loan: Loan = {
        ...input,
        id: nextLoanId(loans),
        status: 'pending',
        createdAt: nowIso,
        history: [{ key: 'submitted', date: nowIso }],
      }
      setLoans((prev) => {
        const next = [...prev, loan]
        saveLoans(next)
        return next
      })
      return loan
    },
    [loans],
  )

  const advanceStatus = useCallback((id: string, next: AdvanceableStatus, note?: string) => {
    setLoans((prev) => {
      const updated = prev.map((loan) => {
        if (loan.id !== id) return loan
        return {
          ...loan,
          status: next,
          history: [...loan.history, { key: next, date: new Date().toISOString(), note }],
        }
      })
      saveLoans(updated)
      return updated
    })
  }, [])

  const value = useMemo(() => ({ loans, addLoan, advanceStatus }), [loans, addLoan, advanceStatus])

  return <LoansContext.Provider value={value}>{children}</LoansContext.Provider>
}

export function useLoans(): LoansContextValue {
  const ctx = useContext(LoansContext)
  if (!ctx) throw new Error('useLoans must be used within a LoansProvider')
  return ctx
}
