export function formatVND(amount: number): string {
  try {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(amount)
  } catch {
    return `${amount} đ`
  }
}

export function formatNumber(value: number): string {
  try {
    return new Intl.NumberFormat('vi-VN').format(value)
  } catch {
    return String(value)
  }
}

export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  return `${dd}/${mm}/${date.getFullYear()}`
}

export function parseAmountInput(value: string): number {
  return parseInt(value.replace(/[^\d]/g, ''), 10) || 0
}
