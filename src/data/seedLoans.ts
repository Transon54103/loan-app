import type { Loan } from '../types/loan'

function isoDaysAgo(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString()
}

export function seedLoans(): Loan[] {
  return [
    {
      id: 'HV2026110012',
      name: 'Nguyễn Thị Lan',
      idNumber: '024185003311',
      phone: '0901 223 456',
      amount: 20000000,
      term: 12,
      purpose: 'Tiêu dùng cá nhân',
      income: 15000000,
      status: 'approved',
      createdAt: isoDaysAgo(15),
      history: [
        { key: 'submitted', date: isoDaysAgo(15) },
        { key: 'reviewing', date: isoDaysAgo(14) },
        { key: 'approved', date: isoDaysAgo(12), note: 'Hồ sơ đủ điều kiện, đã giải ngân.' },
      ],
    },
    {
      id: 'HV2026110045',
      name: 'Trần Văn Minh',
      idNumber: '079201004477',
      phone: '0912 334 221',
      amount: 50000000,
      term: 24,
      purpose: 'Sửa chữa nhà',
      income: 22000000,
      status: 'reviewing',
      createdAt: isoDaysAgo(5),
      history: [
        { key: 'submitted', date: isoDaysAgo(5) },
        { key: 'reviewing', date: isoDaysAgo(4), note: 'Đang xác minh thu nhập và lịch sử tín dụng.' },
      ],
    },
    {
      id: 'HV2026110078',
      name: 'Phạm Thị Hoa',
      idNumber: '036198002290',
      phone: '0987 112 004',
      amount: 15000000,
      term: 6,
      purpose: 'Y tế',
      income: 9500000,
      status: 'pending',
      createdAt: isoDaysAgo(2),
      history: [{ key: 'submitted', date: isoDaysAgo(2) }],
    },
    {
      id: 'HV2026100099',
      name: 'Lê Hoàng Nam',
      idNumber: '001187009933',
      phone: '0978 556 110',
      amount: 30000000,
      term: 18,
      purpose: 'Mua sắm',
      income: 8000000,
      status: 'rejected',
      createdAt: isoDaysAgo(20),
      history: [
        { key: 'submitted', date: isoDaysAgo(20) },
        { key: 'reviewing', date: isoDaysAgo(19) },
        { key: 'rejected', date: isoDaysAgo(17), note: 'Thu nhập chưa đáp ứng mức tối thiểu cho số tiền vay đề nghị.' },
      ],
    },
    {
      id: 'HV2026110103',
      name: 'Đỗ Thu Trang',
      idNumber: '048192007765',
      phone: '0933 889 002',
      amount: 10000000,
      term: 6,
      purpose: 'Giáo dục',
      income: 12000000,
      status: 'approved',
      createdAt: isoDaysAgo(10),
      history: [
        { key: 'submitted', date: isoDaysAgo(10) },
        { key: 'reviewing', date: isoDaysAgo(9) },
        { key: 'approved', date: isoDaysAgo(7), note: 'Hồ sơ đủ điều kiện, đã giải ngân.' },
      ],
    },
  ]
}
