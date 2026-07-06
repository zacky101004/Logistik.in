import { useApp } from '../context/AppContext'
import styles from './Statistics.module.css'

export default function Statistics() {
  const { items, cats, stats } = useApp()

  const usedCats = cats.filter(c => items.some(i => i.catId === c.id))

  return (
    <div className="view-pad">

      {/* ── Summary Cards ─────────────────────── */}
      <div className={styles.sectionHeading}>Ringkasan Total</div>

      <div className={styles.grid2}>
        <div className={styles.summaryCard}>
          <div className={`${styles.cardVal} ${styles.accent}`}>{stats.total}</div>
          <div className={styles.cardLbl}>Total Barang</div>
        </div>
        <div className={styles.summaryCard}>
          <div className={`${styles.cardVal} ${styles.success}`}>{stats.done}</div>
          <div className={styles.cardLbl}>Sudah Dikemas</div>
        </div>
        <div className={styles.summaryCard}>
          <div className={`${styles.cardVal} ${styles.danger}`}>{stats.undone}</div>
          <div className={styles.cardLbl}>Belum Dikemas</div>
        </div>
        <div className={styles.summaryCard}>
          <div className={`${styles.cardVal} ${styles.warning}`}>{stats.beli}</div>
          <div className={styles.cardLbl}>Perlu Dibeli</div>
        </div>
      </div>

      <div className={styles.grid2} style={{ marginBottom: 20 }}>
        <div className={styles.summaryCard}>
          <div className={`${styles.cardVal} ${styles.danger}`} style={{ fontSize: '1.6rem' }}>{stats.wajibLeft}</div>
          <div className={styles.cardLbl}>⚠️ Wajib Belum Siap</div>
        </div>
        <div className={styles.summaryCard}>
          <div className={`${styles.cardVal} ${styles.info}`} style={{ fontSize: '1.6rem' }}>{stats.catCount}</div>
          <div className={styles.cardLbl}>Total Kategori</div>
        </div>
      </div>

      {/* ── Per-category breakdown ─────────────── */}
      <div className={styles.sectionHeading}>Detail Per Kategori</div>

      {usedCats.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📊</div>
          <div className={styles.emptyTitle}>Belum Ada Data</div>
          <div className={styles.emptyDesc}>Tambahkan barang untuk melihat statistik.</div>
        </div>
      ) : (
        usedCats.map(cat => {
          const catItems = items.filter(i => i.catId === cat.id)
          const catDone  = catItems.filter(i => i.done).length
          const catPct   = Math.round((catDone / catItems.length) * 100)
          const wajib    = catItems.filter(i => i.priority === 'wajib').length
          const beli     = catItems.filter(i => i.tag === 'beli').length
          const opsional = catItems.filter(i => i.priority === 'opsional').length

          return (
            <div className={styles.catCard} key={cat.id}>
              <div className={styles.catHeader}>
                <span className={styles.catName}>{cat.emoji} {cat.name}</span>
                <span className={styles.catPct}>{catPct}%</span>
              </div>

              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: `${catPct}%` }} />
              </div>

              <div className={styles.catMeta}>
                <span className={styles.metaChip} style={{ background: 'var(--success-dim)', color: 'var(--success)' }}>
                  ✅ {catDone} siap
                </span>
                <span className={styles.metaChip} style={{ background: 'var(--danger-dim)', color: 'var(--danger)' }}>
                  🔴 {wajib} wajib
                </span>
                <span className={styles.metaChip} style={{ background: 'var(--warning-dim)', color: 'var(--warning)' }}>
                  🟡 {opsional} opsional
                </span>
                <span className={styles.metaChip} style={{ background: 'rgba(56,189,248,0.12)', color: 'var(--info)' }}>
                  🛒 {beli} beli
                </span>
              </div>

              {/* Mini progress split: done / undone */}
              <div className={styles.splitBar}>
                <div
                  className={styles.splitDone}
                  style={{ width: `${catPct}%` }}
                  title={`${catDone} sudah`}
                />
                <div
                  className={styles.splitLeft}
                  style={{ width: `${100 - catPct}%` }}
                  title={`${catItems.length - catDone} belum`}
                />
              </div>
              <div className={styles.splitLabels}>
                <span>Sudah: {catDone}</span>
                <span>Belum: {catItems.length - catDone}</span>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
