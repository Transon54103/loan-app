import type { CSSProperties, ReactNode } from 'react'
import styles from './StatTile.module.css'

interface StatTileProps {
  icon: ReactNode
  value: string
  label: string
  accent: 'accent' | 'warning' | 'success' | 'danger'
}

export function StatTile({ icon, value, label, accent }: StatTileProps) {
  const style = { '--tile-accent': `var(--${accent})` } as CSSProperties

  return (
    <div className={styles.tile} style={style}>
      <div className={styles.iconWrap}>{icon}</div>
      <div className={styles.num}>{value}</div>
      <div className={styles.label}>{label}</div>
    </div>
  )
}
