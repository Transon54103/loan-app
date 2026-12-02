import { NavLink, useLocation } from 'react-router-dom'
import styles from './AppBar.module.css'

const TABS = [
  { to: '/', label: 'Tổng quan', end: true },
  { to: '/tao-khoan-vay', label: 'Tạo khoản vay', end: false },
  { to: '/danh-sach', label: 'Danh sách khoản vay', end: false },
]

export function AppBar() {
  const location = useLocation()
  const onDetailPage = location.pathname.startsWith('/chi-tiet')

  return (
    <div className={styles.appbar}>
      <div className={styles.inner}>
        <span className={styles.brand}>
          <svg
            className={styles.brandMark}
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="vnGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop className={styles.gradStop1} offset="0" />
                <stop className={styles.gradStop2} offset="1" />
              </linearGradient>
            </defs>
            <rect width="28" height="28" rx="8" fill="url(#vnGrad)" />
            <path
              d="M7 17.5 L12 11 L15.5 14.5 L21 8.5"
              stroke="var(--accent-fg)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="21" cy="8.5" r="2" fill="var(--accent-fg)" />
          </svg>
          VayNhanh
        </span>
        <nav className={styles.tabs}>
          {TABS.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `${styles.tab} ${isActive || (tab.to === '/danh-sach' && onDetailPage) ? styles.active : ''}`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
