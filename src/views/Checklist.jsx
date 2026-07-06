import { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import ItemRow from '../components/ItemRow'
import styles from './Checklist.module.css'

export default function Checklist({ onEditItem, onDeleteItem, showToast }) {
  const { items, cats } = useApp()

  const [search,    setSearch]    = useState('')
  const [filterStatus, setFS]     = useState('all')   // all | done | undone
  const [filterCat,    setFC]     = useState('all')
  const [filterTag,    setFT]     = useState('all')   // all | beli | punya
  const [collapsed, setCollapsed] = useState({})

  // ── Filtered items ─────────────────────────
  const filtered = useMemo(() => items.filter(item => {
    const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all'   || (filterStatus === 'done' ? item.done : !item.done)
    const matchCat    = filterCat    === 'all'   || item.catId === filterCat
    const matchTag    = filterTag    === 'all'   || item.tag   === filterTag
    return matchSearch && matchStatus && matchCat && matchTag
  }), [items, search, filterStatus, filterCat, filterTag])

  // ── Grouped by category ────────────────────
  const grouped = useMemo(() => {
    const map = {}
    filtered.forEach(item => {
      if (!map[item.catId]) map[item.catId] = []
      map[item.catId].push(item)
    })
    return map
  }, [filtered])

  // ── Used categories (from all items for filter chips) ──
  const usedCatIds = useMemo(() => [...new Set(items.map(i => i.catId))], [items])

  const toggleCollapse = (catId) =>
    setCollapsed(prev => ({ ...prev, [catId]: !prev[catId] }))

  return (
    <div className="view-pad">

      {/* Search */}
      <div className={styles.searchWrap}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          id="searchInput"
          type="text"
          className={styles.searchInput}
          placeholder="Cari nama barang…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          autoComplete="off"
        />
        {search && (
          <button className={styles.searchClear} onClick={() => setSearch('')} aria-label="Hapus pencarian">✕</button>
        )}
      </div>

      {/* Filter chips */}
      <div className={styles.filterRow}>
        {/* Status */}
        {[
          { val: 'all',   label: 'Semua' },
          { val: 'undone',label: 'Belum' },
          { val: 'done',  label: '✓ Siap' },
        ].map(c => (
          <button
            key={c.val}
            className={`${styles.chip} ${filterStatus === c.val ? styles.chipActive : ''}`}
            onClick={() => setFS(c.val)}
            id={`filter-status-${c.val}`}
          >{c.label}</button>
        ))}

        {/* Tag */}
        {[
          { val: 'beli',  label: '🛒 Beli Dulu' },
          { val: 'punya', label: '✅ Sudah Punya' },
        ].map(c => (
          <button
            key={c.val}
            className={`${styles.chip} ${filterTag === c.val ? styles.chipActive : ''}`}
            onClick={() => setFT(prev => prev === c.val ? 'all' : c.val)}
            id={`filter-tag-${c.val}`}
          >{c.label}</button>
        ))}

        {/* Categories */}
        <button
          className={`${styles.chip} ${filterCat === 'all' ? styles.chipActive : ''}`}
          onClick={() => setFC('all')}
          id="filter-cat-all"
        >Semua Kat.</button>
        {usedCatIds.map(cid => {
          const cat = cats.find(c => c.id === cid) || { name: cid, emoji: '📦' }
          return (
            <button
              key={cid}
              className={`${styles.chip} ${filterCat === cid ? styles.chipActive : ''}`}
              onClick={() => setFC(prev => prev === cid ? 'all' : cid)}
              id={`filter-cat-${cid}`}
            >{cat.emoji} {cat.name}</button>
          )
        })}
      </div>

      {/* Results count */}
      {(search || filterStatus !== 'all' || filterCat !== 'all' || filterTag !== 'all') && (
        <div className={styles.resultCount}>
          {filtered.length} barang ditemukan
        </div>
      )}

      {/* Grouped list */}
      {Object.keys(grouped).length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🔍</div>
          <div className={styles.emptyTitle}>Tidak Ada Barang</div>
          <div className={styles.emptyDesc}>
            {items.length === 0
              ? 'Ketuk tombol ＋ untuk menambahkan barang pertama.'
              : 'Coba ubah filter atau kata kunci pencarian.'}
          </div>
        </div>
      ) : (
        Object.entries(grouped).map(([catId, catItems]) => {
          const cat      = cats.find(c => c.id === catId) || { name: catId, emoji: '📦' }
          const done     = catItems.filter(i => i.done).length
          const allDone  = done === catItems.length
          const isCollapsed = collapsed[catId]

          return (
            <div className={styles.catGroup} key={catId} id={`catg-${catId}`}>
              <button
                className={styles.catHeader}
                onClick={() => toggleCollapse(catId)}
                aria-expanded={!isCollapsed}
                aria-controls={`catitems-${catId}`}
              >
                <div className={styles.catLeft}>
                  <span className={styles.catEmoji}>{cat.emoji}</span>
                  <span className={styles.catName}>{cat.name}</span>
                  {allDone && <span className={styles.catDone}>✓ Selesai</span>}
                </div>
                <div className={styles.catRight}>
                  <span className={styles.catCount}>{done}/{catItems.length}</span>
                  <span className={`${styles.chevron} ${isCollapsed ? styles.chevronCollapsed : ''}`}>▼</span>
                </div>
              </button>

              {!isCollapsed && (
                <div className={styles.catItems} id={`catitems-${catId}`}>
                  {catItems.map(item => (
                    <ItemRow
                      key={item.id}
                      item={item}
                      onEdit={onEditItem}
                      onDelete={onDeleteItem}
                    />
                  ))}
                </div>
              )}
            </div>
          )
        })
      )}
    </div>
  )
}
