import { Link } from 'react-router-dom'
import type { Loan } from '../types/loan'
import { formatDate, formatVND } from '../lib/format'
import { Badge } from './Badge'
import styles from './LoanRow.module.css'

export function LoanRow({ loan }: { loan: Loan }) {
  return (
    <Link to={`/chi-tiet/${encodeURIComponent(loan.id)}`} className={styles.row}>
      <div className={styles.who}>
        <div className={styles.name}>{loan.name}</div>
        <div className={styles.id}>{loan.id}</div>
      </div>
      <div className={styles.amount}>{formatVND(loan.amount)}</div>
      <Badge status={loan.status} />
      <div className={styles.when}>{formatDate(loan.createdAt)}</div>
      <svg className={styles.chevron} width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  )
}
