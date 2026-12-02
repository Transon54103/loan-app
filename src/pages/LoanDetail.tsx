import { Link, useParams } from 'react-router-dom'
import { useLoans } from '../context/LoansContext'
import { useToast } from '../context/ToastContext'
import { Card, CardHeader } from '../components/Card'
import { Badge } from '../components/Badge'
import { Stepper } from '../components/Stepper'
import { formatDate, formatVND } from '../lib/format'
import styles from './LoanDetail.module.css'

export function LoanDetail() {
  const { id = '' } = useParams()
  const { loans, advanceStatus } = useLoans()
  const { showToast } = useToast()
  const loan = loans.find((item) => item.id === id)

  if (!loan) {
    return (
      <div className="view">
        <Link className={styles.backLink} to="/danh-sach">
          &larr; Quay lại danh sách
        </Link>
        <div className={styles.empty}>Không tìm thấy hồ sơ {id}.</div>
      </div>
    )
  }

  function handleAdvance(next: 'reviewing' | 'approved' | 'rejected') {
    const note =
      next === 'approved'
        ? 'Hồ sơ đủ điều kiện, đã giải ngân.'
        : next === 'rejected'
          ? 'Từ chối trong chế độ minh họa.'
          : undefined
    advanceStatus(loan!.id, next, note)
    showToast(next === 'approved' ? 'Đã phê duyệt hồ sơ' : next === 'rejected' ? 'Đã từ chối hồ sơ' : 'Đã chuyển sang thẩm định')
  }

  return (
    <div className="view">
      <Link className={styles.backLink} to="/danh-sach">
        &larr; Quay lại danh sách
      </Link>
      <div>
        <h1 className={styles.heading}>
          {loan.name} <Badge status={loan.status} />
        </h1>
        <p className={styles.lede}>Mã hồ sơ {loan.id}</p>
      </div>
      <div className={styles.grid}>
        <Card>
          <CardHeader title="Thông tin hồ sơ" />
          <dl className={styles.kv}>
            <dt>Số CMND/CCCD</dt>
            <dd>{loan.idNumber}</dd>
            <dt>Số điện thoại</dt>
            <dd>{loan.phone}</dd>
            <dt>Số tiền vay</dt>
            <dd>{formatVND(loan.amount)}</dd>
            <dt>Kỳ hạn</dt>
            <dd>{loan.term} tháng</dd>
            <dt>Mục đích vay</dt>
            <dd>{loan.purpose}</dd>
            <dt>Thu nhập hàng tháng</dt>
            <dd>{formatVND(loan.income)}</dd>
            <dt>Ngày gửi hồ sơ</dt>
            <dd>{formatDate(loan.createdAt)}</dd>
          </dl>
        </Card>
        <Card>
          <CardHeader title="Tiến trình phê duyệt" />
          <Stepper loan={loan} />
          {loan.status === 'pending' && (
            <div className={styles.demoBox}>
              <div className={styles.demoLabel}>Chế độ minh họa</div>
              <p className={styles.demoText}>Mô phỏng bước tiếp theo trong quy trình thẩm định.</p>
              <div className={styles.demoActions}>
                <button className={styles.ghostBtn} onClick={() => handleAdvance('reviewing')}>
                  Chuyển sang Đang thẩm định
                </button>
              </div>
            </div>
          )}
          {loan.status === 'reviewing' && (
            <div className={styles.demoBox}>
              <div className={styles.demoLabel}>Chế độ minh họa</div>
              <p className={styles.demoText}>Mô phỏng bước tiếp theo trong quy trình thẩm định.</p>
              <div className={styles.demoActions}>
                <button className={styles.ghostBtn} onClick={() => handleAdvance('approved')}>
                  Phê duyệt
                </button>
                <button className={styles.ghostBtn} onClick={() => handleAdvance('rejected')}>
                  Từ chối
                </button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
