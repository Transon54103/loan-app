import type { Loan } from '../types/loan'

export function nextLoanId(existing: Loan[]): string {
  const now = new Date()
  const base = `HV${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`
  const count = existing.filter((loan) => loan.id.startsWith(base)).length + 1
  return `${base}${String(count).padStart(4, '0')}`
}
