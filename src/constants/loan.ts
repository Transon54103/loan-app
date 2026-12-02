import type { HistoryKey, LoanStatus } from '../types/loan'

export const PURPOSES = ['Tiêu dùng cá nhân', 'Mua sắm', 'Sửa chữa nhà', 'Y tế', 'Giáo dục', 'Khác']

export const TERMS = [6, 12, 18, 24, 36]

export const MONTHLY_RATE = 0.015 // lãi suất minh họa, 1.5%/tháng

export const STATUS_META: Record<LoanStatus, { label: string; className: string }> = {
  pending: { label: 'Chờ duyệt', className: 'pending' },
  reviewing: { label: 'Đang thẩm định', className: 'reviewing' },
  approved: { label: 'Đã duyệt', className: 'approved' },
  rejected: { label: 'Từ chối', className: 'rejected' },
}

export const STEP_LABELS: Record<HistoryKey, string> = {
  submitted: 'Đã gửi hồ sơ',
  reviewing: 'Đang thẩm định',
  approved: 'Kết quả: Đã phê duyệt',
  rejected: 'Kết quả: Từ chối',
}

export const STATUS_FILTERS: Array<{ value: LoanStatus | 'all'; label: string }> = [
  { value: 'all', label: 'Tất cả' },
  { value: 'pending', label: 'Chờ duyệt' },
  { value: 'reviewing', label: 'Đang thẩm định' },
  { value: 'approved', label: 'Đã duyệt' },
  { value: 'rejected', label: 'Từ chối' },
]
