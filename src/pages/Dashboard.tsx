import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useLoans } from '../context/LoansContext'
import { HeroBand } from '../components/HeroBand'
import { StatTile } from '../components/StatTile'
import { Card, CardHeader } from '../components/Card'
import { LoanRow } from '../components/LoanRow'
import { FilesIcon, ClockIcon, CheckIcon, CrossIcon } from '../components/icons'
import { formatVND } from '../lib/format'
import styles from './Dashboard.module.css'

export function Dashboard() {
  const { loans } = useLoans()

  const stats = useMemo(() => {
    const counts = { pending: 0, reviewing: 0, approved: 0, rejected: 0 }
    let approvedSum = 0
    for (const loan of loans) {
      counts[loan.status] += 1
      if (loan.status === 'approved') approvedSum += loan.amount
    }
    return { total: loans.length, ...counts, approvedSum }
  }, [loans])

  const recent = useMemo(
    () => [...loans].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5),
    [loans],
  )

  return (
    <div className="view">
      <HeroBand title="Tổng quan" lede="Tình hình hồ sơ vay tính đến hôm nay." />
      <div className={styles.statGrid}>
        <StatTile icon={<FilesIcon />} value={String(stats.total)} label="Tổng số hồ sơ" accent="accent" />
        <StatTile icon={<ClockIcon />} value={String(stats.pending)} label="Chờ duyệt" accent="warning" />
        <StatTile icon={<CheckIcon />} value={String(stats.approved)} label="Đã duyệt" accent="success" />
        <StatTile icon={<CrossIcon />} value={String(stats.rejected)} label="Bị từ chối" accent="danger" />
      </div>
      <Card>
        <CardHeader title="Tổng giá trị đã giải ngân" />
        <div className={styles.bigNumber}>{formatVND(stats.approvedSum)}</div>
      </Card>
      <Card>
        <CardHeader title="Hồ sơ gần đây" action={<Link to="/danh-sach">Xem tất cả</Link>} />
        <div>
          {recent.map((loan) => (
            <LoanRow key={loan.id} loan={loan} />
          ))}
        </div>
      </Card>
    </div>
  )
}
