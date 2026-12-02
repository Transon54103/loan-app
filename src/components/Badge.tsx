import type { LoanStatus } from '../types/loan'
import { STATUS_META } from '../constants/loan'
import styles from './Badge.module.css'

export function Badge({ status }: { status: LoanStatus }) {
  const meta = STATUS_META[status]
  return <span className={`${styles.badge} ${styles[meta.className]}`}>{meta.label}</span>
}
