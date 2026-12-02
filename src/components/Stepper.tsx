import type { Loan } from '../types/loan'
import { STEP_LABELS } from '../constants/loan'
import { formatDate } from '../lib/format'
import styles from './Stepper.module.css'

export function Stepper({ loan }: { loan: Loan }) {
  return (
    <div className={styles.stepper}>
      {loan.history.map((entry, index) => {
        const isLast = index === loan.history.length - 1
        let stepClass = styles.done
        let icon = '✓'
        if (entry.key === 'rejected') {
          stepClass = styles.rejected
          icon = '✕'
        } else if (isLast && (loan.status === 'pending' || loan.status === 'reviewing')) {
          stepClass = styles.current
          icon = String(index + 1)
        }
        return (
          <div key={`${entry.key}-${entry.date}`} className={`${styles.step} ${stepClass}`}>
            <div className={styles.dot}>{icon}</div>
            <div className={styles.body}>
              <div className={styles.title}>{STEP_LABELS[entry.key]}</div>
              <div className={styles.date}>{formatDate(entry.date)}</div>
              {entry.note && <div className={styles.note}>{entry.note}</div>}
            </div>
          </div>
        )
      })}
      {loan.status === 'pending' && (
        <div className={styles.step}>
          <div className={styles.dot}>•</div>
          <div className={styles.body}>
            <div className={styles.title} style={{ color: 'var(--muted)' }}>
              Đang chờ bắt đầu thẩm định
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
