import { useState } from 'react'
import { useApp } from '../context/AppContext'
import styles from './CatSheet.module.css'

// Common emojis to pick from
const EMOJI_LIST = [
  '🍳','🥘','🫕','🍽️','🧹','🪣','🧺','🧴','🏥','💊',
  '📷','🎥','📁','📋','📝','✏️','💻','📱','🔧','⚒️',
  '🎒','👗','👟','🛏️','🪑','💡','🔑','🪪','📦','🗂️',
  '🧳','🛒','🏕️','⛺','🌿','🌊','🎵','📚','🔒','💰',
]

export default function CatSheet({ onClose, showToast }) {
  const { cats, addCat, editCat, deleteCat, items } = useApp()

  const [editingId, setEditingId] = useState(null)
  const [editName,  setEditName]  = useState('')
  const [editEmoji, setEditEmoji] = useState('')
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)

  const [newName,  setNewName]  = useState('')
  const [newEmoji, setNewEmoji] = useState('📦')
  const [showNewEmojiPicker, setShowNewEmojiPicker] = useState(false)
  const [addShake, setAddShake] = useState(false)

  // ── Add new category ──────────────────────────
  const handleAdd = (e) => {
    e.preventDefault()
    if (!newName.trim()) {
      setAddShake(true)
      setTimeout(() => setAddShake(false), 500)
      return
    }
    // Custom add — pass both name and emoji
    const { id } = addCat(newName, newEmoji)
    setNewName('')
    setNewEmoji('📦')
    showToast(`✅ Kategori "${newName}" ditambahkan!`)
  }

  // ── Edit ──────────────────────────────────────
  const startEdit = (cat) => {
    setEditingId(cat.id)
    setEditName(cat.name)
    setEditEmoji(cat.emoji || '📦')
    setShowEmojiPicker(false)
  }

  const handleSave = (id) => {
    if (!editName.trim()) {
      showToast('Nama kategori tidak boleh kosong')
      return
    }
    editCat(id, editName.trim(), editEmoji || '📦')
    setEditingId(null)
    showToast('✏️ Kategori diperbarui!')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setShowEmojiPicker(false)
  }

  // ── Delete ────────────────────────────────────
  const handleDelete = (cat) => {
    const itemCount = items.filter(i => i.catId === cat.id).length
    const msg = itemCount > 0
      ? `Kategori "${cat.name}" digunakan oleh ${itemCount} barang. Barang tetap ada, hanya kategorinya yang dihapus. Lanjutkan?`
      : `Hapus kategori "${cat.name}"?`
    if (!window.confirm(msg)) return
    deleteCat(cat.id)
    showToast(`🗑️ Kategori "${cat.name}" dihapus`)
  }

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.sheet}>
        <div className={styles.handle} />

        {/* Header */}
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Kelola Kategori</h2>
            <p className={styles.subtitle}>{cats.length} kategori tersedia</p>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Tutup">✕</button>
        </div>

        {/* ── Add Form ─────────────────────────── */}
        <div className={styles.addBox}>
          <div className={styles.addBoxLabel}>Tambah Kategori Baru</div>
          <form onSubmit={handleAdd} className={styles.addRow}>
            {/* Emoji picker trigger */}
            <button
              type="button"
              className={styles.emojiBtn}
              onClick={() => setShowNewEmojiPicker(v => !v)}
              title="Pilih emoji"
            >
              {newEmoji}
            </button>
            <input
              type="text"
              className={`${styles.input} ${addShake ? styles.shake : ''}`}
              placeholder="Nama kategori…"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              maxLength={32}
            />
            <button type="submit" className={styles.addBtn} title="Tambah">＋</button>
          </form>

          {showNewEmojiPicker && (
            <div className={styles.emojiGrid}>
              {EMOJI_LIST.map(e => (
                <button
                  key={e}
                  type="button"
                  className={`${styles.emojiOption} ${newEmoji === e ? styles.emojiSelected : ''}`}
                  onClick={() => { setNewEmoji(e); setShowNewEmojiPicker(false) }}
                >
                  {e}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Category List ─────────────────────── */}
        <div className={styles.listLabel}>Kategori yang Ada</div>

        {cats.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>📂</div>
            <div>Belum ada kategori. Tambahkan dulu!</div>
          </div>
        ) : (
          <div className={styles.list}>
            {cats.map(cat => {
              const usedCount = items.filter(i => i.catId === cat.id).length
              const isEditing = editingId === cat.id

              return (
                <div className={`${styles.catItem} ${isEditing ? styles.catItemEditing : ''}`} key={cat.id}>
                  {isEditing ? (
                    /* ── Edit mode ── */
                    <div className={styles.editMode}>
                      <button
                        type="button"
                        className={styles.emojiBtn}
                        onClick={() => setShowEmojiPicker(v => !v)}
                        title="Ganti emoji"
                      >
                        {editEmoji}
                      </button>
                      <input
                        className={styles.input}
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        autoFocus
                        maxLength={32}
                        style={{ flex: 1, marginBottom: 0 }}
                      />
                      <button className={styles.saveBtn} onClick={() => handleSave(cat.id)}>✓</button>
                      <button className={styles.cancelBtn} onClick={cancelEdit}>✕</button>

                      {showEmojiPicker && (
                        <div className={styles.emojiGridInline}>
                          {EMOJI_LIST.map(e => (
                            <button
                              key={e}
                              type="button"
                              className={`${styles.emojiOption} ${editEmoji === e ? styles.emojiSelected : ''}`}
                              onClick={() => { setEditEmoji(e); setShowEmojiPicker(false) }}
                            >
                              {e}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    /* ── View mode ── */
                    <div className={styles.viewMode}>
                      <span className={styles.catEmoji}>{cat.emoji || '📦'}</span>
                      <div className={styles.catInfo}>
                        <span className={styles.catName}>{cat.name}</span>
                        <span className={styles.catUsed}>{usedCount} barang</span>
                      </div>
                      <div className={styles.actions}>
                        <button
                          className={styles.editBtn}
                          onClick={() => startEdit(cat)}
                          title="Edit"
                        >✏️</button>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => handleDelete(cat)}
                          title="Hapus"
                        >🗑️</button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}
