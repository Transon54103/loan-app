import styles from './HeroBand.module.css'

export function HeroBand({ title, lede }: { title: string; lede: string }) {
  return (
    <div className={styles.band}>
      <span className={`${styles.blob} ${styles.blobA}`} />
      <span className={`${styles.blob} ${styles.blobB}`} />
      <div className={styles.content}>
        <h1>{title}</h1>
        <p className={styles.lede}>{lede}</p>
      </div>
    </div>
  )
}
