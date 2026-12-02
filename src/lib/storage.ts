import type { Loan } from '../types/loan'
import { seedLoans } from '../data/seedLoans'

const STORAGE_KEY = 'vaynhanh_loans_v1'

export function loadLoans(): Loan[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // localStorage unavailable or corrupted — fall back to seed data
  }
  const seeded = seedLoans()
  saveLoans(seeded)
  return seeded
}

export function saveLoans(loans: Loan[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loans))
  } catch {
    // ignore write failures (private browsing, storage full, ...)
  }
}
