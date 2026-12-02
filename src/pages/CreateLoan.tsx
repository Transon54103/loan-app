import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLoans } from '../context/LoansContext'
import { useToast } from '../context/ToastContext'
import { HeroBand } from '../components/HeroBand'
import { Card } from '../components/Card'
import { PURPOSES, TERMS, MONTHLY_RATE } from '../constants/loan'
import { formatVND, parseAmountInput } from '../lib/format'
import styles from './CreateLoan.module.css'

const initialForm = {
  name: '',
  idNumber: '',
  phone: '',
  income: '',
  amount: '',
  term: String(TERMS[0]),
  purpose: PURPOSES[0],
}

export function CreateLoan() {
  const { addLoan } = useLoans()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  const amount = parseAmountInput(form.amount)
  const term = parseInt(form.term, 10)

  const estimate = useMemo(() => {
    if (!amount || !term) return null
    return Math.round(amount / term + amount * MONTHLY_RATE)
  }, [amount, term])

  function updateField<K extends keyof typeof initialForm>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const income = parseAmountInput(form.income)
    const name = form.name.trim()
    const idNumber = form.idNumber.trim()
    const phone = form.phone.trim()

    if (!name || !idNumber || !phone || !income || !amount) {
      setError('Vui lòng điền đầy đủ thông tin bắt buộc.')
      return
    }
    if (!/^\d{9,12}$/.test(idNumber)) {
      setError('Số CMND/CCCD không hợp lệ (9-12 chữ số).')
      return
    }
    setError('')

    const loan = addLoan({ name, idNumber, phone, income, amount, term, purpose: form.purpose })
    showToast(`Đã gửi hồ sơ ${loan.id}`)
    navigate(`/chi-tiet/${encodeURIComponent(loan.id)}`)
  }

  return (
    <div className="view">
      <HeroBand title="Tạo khoản vay" lede="Điền thông tin để gửi hồ sơ vay mới. Hồ sơ sẽ ở trạng thái chờ duyệt." />
      <Card>
        <form id="loan-form" className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="f-name">Họ và tên</label>
            <input
              id="f-name"
              required
              placeholder="Nguyễn Văn A"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="f-idnum">Số CMND/CCCD</label>
            <input
              id="f-idnum"
              required
              placeholder="012345678901"
              value={form.idNumber}
              onChange={(e) => updateField('idNumber', e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="f-phone">Số điện thoại</label>
            <input
              id="f-phone"
              required
              placeholder="0901 234 567"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="f-income">Thu nhập hàng tháng (đ)</label>
            <input
              id="f-income"
              required
              inputMode="numeric"
              placeholder="15.000.000"
              value={form.income}
              onChange={(e) => updateField('income', e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="f-amount">Số tiền vay (đ)</label>
            <input
              id="f-amount"
              required
              inputMode="numeric"
              placeholder="20.000.000"
              value={form.amount}
              onChange={(e) => updateField('amount', e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="f-term">Kỳ hạn vay</label>
            <select id="f-term" value={form.term} onChange={(e) => updateField('term', e.target.value)}>
              {TERMS.map((t) => (
                <option key={t} value={t}>
                  {t} tháng
                </option>
              ))}
            </select>
          </div>
          <div className={`${styles.field} ${styles.span2}`}>
            <label htmlFor="f-purpose">Mục đích vay</label>
            <select id="f-purpose" value={form.purpose} onChange={(e) => updateField('purpose', e.target.value)}>
              {PURPOSES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className={`${styles.field} ${styles.span2} ${styles.error}`}>{error}</div>
        </form>
        <div className={styles.estimate}>
          <div className={styles.estimateRow}>
            <span>Lãi suất minh họa</span>
            <b>1,5%/tháng</b>
          </div>
          <div className={styles.estimateRow}>
            <span>Trả góp ước tính / tháng</span>
            <b>{estimate ? formatVND(estimate) : '—'}</b>
          </div>
          <div className={styles.disclaimer}>
            Số liệu chỉ mang tính minh họa. Kết quả phê duyệt cuối cùng và lãi suất thực tế phụ thuộc vào thẩm định hồ sơ.
          </div>
        </div>
        <div className={styles.submitRow}>
          <button className={styles.submitBtn} type="submit" form="loan-form">
            Gửi hồ sơ vay
          </button>
        </div>
      </Card>
    </div>
  )
}
