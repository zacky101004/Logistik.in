import { useApp } from '../context/AppContext'
import styles from './Dashboard.module.css'

export default function Dashboard({ onEditItem, onDeleteItem, showToast }) {
  const { items, cats, stats } = useApp()

  // Items wajib yang belum dikemas
  const wajibLeft = items.filter(i => i.priority === 'wajib' && !i.done)

  // Kategori yang dipakai
  const usedCats = cats.filter(c => items.some(i => i.catId === c.id))

  return (
    <div className="view-pad">

      {/* ── Progress Card ─────────────────────── */}
      <div className={`${styles.progressCard} fade-up`}>
        <div className={styles.progressHeader}>
          <div>
            <div className={styles.progressLabel}>Progres Keseluruhan</div>
            <div className={styles.progressSub}>{stats.done} dari {stats.total} barang siap</div>
          </div>
          <div className={styles.progressPct}>{stats.pct}%</div>
        </div>
        <div className={styles.track}>
          <div className={styles.fill} style={{ width: `${stats.pct}%` }} />
        </div>
        <div className={styles.statsRow}>
          <div className={styles.chip}>
            <div className={styles.chipVal}>{stats.total}</div>
            <div className={styles.chipLbl}>Total</div>
          </div>
          <div className={styles.chip}>
            <div className={`${styles.chipVal} ${styles.valSuccess}`}>{stats.done}</div>
            <div className={styles.chipLbl}>Siap</div>
          </div>
          <div className={styles.chip}>
            <div className={`${styles.chipVal} ${styles.valDanger}`}>{stats.undone}</div>
            <div className={styles.chipLbl}>Belum</div>
          </div>
          <div className={styles.chip}>
            <div className={`${styles.chipVal} ${styles.valAccent}`}>{stats.catCount}</div>
            <div className={styles.chipLbl}>Kategori</div>
          </div>
        </div>
      </div>

      {/* ── Wajib Alert ───────────────────────── */}
      {wajibLeft.length > 0 && (
        <div className={`${styles.alertStrip} fade-up`}>
          <div className={styles.alertTitle}>⚠️ Wajib Belum Siap ({wajibLeft.length})</div>
          {wajibLeft.slice(0, 5).map(item => {
            const cat = cats.find(c => c.id === item.catId)
            return (
              <div className={styles.alertRow} key={item.id}>
                <span className={styles.alertName}>{item.name}</span>
                <span className={styles.alertCat}>{cat ? `${cat.emoji} ${cat.name}` : '—'}</span>
              </div>
            )
          })}
          {wajibLeft.length > 5 && (
            <div className={styles.alertMore}>+{wajibLeft.length - 5} barang lagi…</div>
          )}
        </div>
      )}

      {/* ── Category Mini Stats ───────────────── */}
      <div className={styles.sectionHeading}>Ringkasan Per Kategori</div>

      {usedCats.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📭</div>
          <div className={styles.emptyTitle}>Belum Ada Barang</div>
          <div className={styles.emptyDesc}>Ketuk tombol ＋ untuk menambahkan barang pertama.</div>
        </div>
      ) : (
        usedCats.map(cat => {
          const catItems = items.filter(i => i.catId === cat.id)
          const catDone  = catItems.filter(i => i.done).length
          const catPct   = Math.round((catDone / catItems.length) * 100)
          return (
            <div className={styles.catCard} key={cat.id}>
              <div className={styles.catCardHeader}>
                <span className={styles.catCardName}>{cat.emoji} {cat.name}</span>
                <span className={styles.catCardNums}>{catDone}/{catItems.length}</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: `${catPct}%` }} />
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
