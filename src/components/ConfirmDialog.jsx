import { useApp } from '../context/AppContext'
import styles from './ConfirmDialog.module.css'

export default function ConfirmDialog({ open, name, itemId, onClose, onConfirmed }) {
  const { deleteItem } = useApp()

  const handleConfirm = () => {
    deleteItem(itemId)
    onConfirmed('🗑️ Barang dihapus')
  }

  return (
    <div className={`${styles.wrap} ${open ? styles.open : ''}`} role="dialog" aria-modal="true" aria-label="Konfirmasi hapus">
      <div className={styles.box}>
        <div className={styles.icon}>🗑️</div>
        <div className={styles.title}>Hapus Barang?</div>
        <div className={styles.msg}>
          {name ? `"${name}" akan dihapus permanen dari daftar.` : 'Barang ini akan dihapus permanen.'}
        </div>
        <div className={styles.btns}>
          <button id="confirmNo"  className={styles.no}  onClick={onClose}>Batal</button>
          <button id="confirmYes" className={styles.yes} onClick={handleConfirm}>Ya, Hapus</button>
        </div>
      </div>
    </div>
  )
}
