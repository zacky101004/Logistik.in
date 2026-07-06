import { useState, useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { pickEmoji } from '../data/defaults'
import styles from './ItemSheet.module.css'

export default function ItemSheet({ itemId, onClose, onSaved, onRequestDelete }) {
  const { items, cats, addItem, editItem, addCat } = useApp()
  const isEdit = Boolean(itemId)
  const existing = isEdit ? items.find(i => i.id === itemId) : null

  const [name,     setName]     = useState(existing?.name     ?? '')
  const [qty,      setQty]      = useState(existing?.qty      ?? 1)
  const [unit,     setUnit]     = useState(existing?.unit     ?? 'pcs')
  const [catId,    setCatId]    = useState(existing?.catId    ?? '')
  const [newCat,   setNewCat]   = useState('')
  const [priority, setPriority] = useState(existing?.priority ?? 'wajib')
  const [tag,      setTag]      = useState(existing?.tag      ?? 'beli')
  const [shakeField, setShakeField] = useState(null)

  const nameRef = useRef(null)

  useEffect(() => {
    setTimeout(() => nameRef.current?.focus(), 350)
  }, [])

  const shake = (field) => {
    setShakeField(field)
    setTimeout(() => setShakeField(null), 600)
  }

  const handleSave = () => {
    const trimName = name.trim()
    if (!trimName)             { shake('name');  return }
    if (!catId && !newCat.trim()) { shake('cat'); return }

    let finalCatId = catId
    if (catId === '__new__') {
      const nc = newCat.trim()
      if (!nc) { shake('newcat'); return }
      const created = addCat(nc)
      finalCatId = created.id
    }

    const data = { name: trimName, qty: parseInt(qty) || 1, unit: unit.trim() || 'pcs', catId: finalCatId, priority, tag }

    if (isEdit) {
      editItem(itemId, data)
      onSaved('✏️ Barang diperbarui!')
    } else {
      addItem(data)
      onSaved('➕ Barang ditambahkan!')
    }
  }

  return (
    <>
      {/* Overlay */}
      <div className={`${styles.overlay} ${styles.open}`} onClick={onClose} />

      {/* Sheet */}
      <div className={`${styles.sheet} ${styles.open}`} role="dialog" aria-modal="true" aria-label={isEdit ? 'Edit Barang' : 'Tambah Barang'}>
        <div className={styles.handle} />
        <h2 className={styles.title}>{isEdit ? 'Edit Barang' : 'Tambah Barang Baru'}</h2>

        {/* Name */}
        <div className={styles.group}>
          <label className={styles.label} htmlFor="f-name">Nama Barang *</label>
          <input
            ref={nameRef}
            id="f-name"
            className={`${styles.input} ${shakeField === 'name' ? styles.shake : ''}`}
            type="text"
            placeholder="mis. Kompor Portabel"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        {/* Qty + Unit */}
        <div className={styles.row2}>
          <div className={styles.group}>
            <label className={styles.label} htmlFor="f-qty">Jumlah</label>
            <input id="f-qty" className={styles.input} type="number" min="1" value={qty} onChange={e => setQty(e.target.value)} />
          </div>
          <div className={styles.group}>
            <label className={styles.label} htmlFor="f-unit">Satuan</label>
            <input id="f-unit" className={styles.input} type="text" placeholder="pcs" value={unit} onChange={e => setUnit(e.target.value)} />
          </div>
        </div>

        {/* Category */}
        <div className={styles.group}>
          <label className={styles.label} htmlFor="f-cat">Kategori *</label>
          <select
            id="f-cat"
            className={`${styles.select} ${shakeField === 'cat' ? styles.shake : ''}`}
            value={catId}
            onChange={e => setCatId(e.target.value)}
          >
            <option value="">— Pilih kategori —</option>
            {cats.map(c => (
              <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>
            ))}
            <option value="__new__">＋ Kategori Baru…</option>
          </select>
        </div>

        {/* New category input */}
        {catId === '__new__' && (
          <div className={styles.group}>
            <label className={styles.label} htmlFor="f-newcat">Nama Kategori Baru</label>
            <input
              id="f-newcat"
              className={`${styles.input} ${shakeField === 'newcat' ? styles.shake : ''}`}
              type="text"
              placeholder="Masukkan nama kategori"
              value={newCat}
              onChange={e => setNewCat(e.target.value)}
            />
          </div>
        )}

        {/* Priority */}
        <div className={styles.group}>
          <div className={styles.label}>Prioritas</div>
          <div className={styles.pills}>
            {[{ val:'wajib', label:'🔴 Wajib' }, { val:'opsional', label:'🟡 Opsional' }].map(o => (
              <label key={o.val} className={`${styles.pill} ${priority === o.val ? styles.pillActive : ''}`}>
                <input type="radio" name="priority" value={o.val} checked={priority === o.val} onChange={() => setPriority(o.val)} className={styles.radio} />
                {o.label}
              </label>
            ))}
          </div>
        </div>

        {/* Tag */}
        <div className={styles.group}>
          <div className={styles.label}>Status Kepemilikan</div>
          <div className={styles.pills}>
            {[{ val:'beli', label:'🛒 Beli Dulu' }, { val:'punya', label:'✅ Sudah Punya' }].map(o => (
              <label key={o.val} className={`${styles.pill} ${tag === o.val ? styles.pillActive : ''}`}>
                <input type="radio" name="tag" value={o.val} checked={tag === o.val} onChange={() => setTag(o.val)} className={styles.radio} />
                {o.label}
              </label>
            ))}
          </div>
        </div>

        <button className={styles.btnPrimary} id="saveBtn" onClick={handleSave}>
          {isEdit ? 'Simpan Perubahan' : 'Tambahkan Barang'}
        </button>

        {isEdit && (
          <button
            className={styles.btnDanger}
            id="deleteItemBtn"
            onClick={() => { onClose(); setTimeout(() => onRequestDelete(itemId, existing?.name), 200) }}
          >
            Hapus Barang Ini
          </button>
        )}
        <div style={{ height: 8 }} />
      </div>
    </>
  )
}
