import { useMemo, useState } from 'react'
import { useLoans } from '../context/LoansContext'
import { HeroBand } from '../components/HeroBand'
import { Card } from '../components/Card'
import { LoanRow } from '../components/LoanRow'
import { STATUS_FILTERS } from '../constants/loan'
import type { LoanStatus } from '../types/loan'
import styles from './LoanList.module.css'

export function LoanList() {
  const { loans } = useLoans()
  const [filter, setFilter] = useState<LoanStatus | 'all'>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return loans
      .filter((loan) => filter === 'all' || loan.status === filter)
      .filter((loan) => !q || loan.name.toLowerCase().includes(q) || loan.id.toLowerCase().includes(q))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [loans, filter, query])

  return (
    <div className="view">
      <HeroBand title="Danh sách khoản vay" lede={`${loans.length} hồ sơ.`} />
      <div className={styles.searchRow}>
        <div className={styles.chips}>
          {STATUS_FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              className={`${styles.chip} ${filter === item.value ? styles.active : ''}`}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className={styles.search}>
          <input placeholder="Tìm theo tên hoặc mã hồ sơ" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      <Card>
        {filtered.length ? (
          <div>
            {filtered.map((loan) => (
              <LoanRow key={loan.id} loan={loan} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>Không có hồ sơ phù hợp.</div>
        )}
      </Card>
    </div>
  )
}
