import styles from './ItemRow.module.css'
import { useApp } from '../context/AppContext'

export default function ItemRow({ item, onEdit, onDelete }) {
  const { toggleDone, cats } = useApp()

  return (
    <div className={`${styles.row} ${item.done ? styles.done : ''}`} id={`item-${item.id}`}>
      {/* Checkbox */}
      <label className={styles.checkWrap} aria-label={`Tandai ${item.name}`}>
        <input
          type="checkbox"
          className={styles.check}
          checked={item.done}
          onChange={() => toggleDone(item.id)}
          aria-checked={item.done}
        />
        <span className={styles.checkBox} aria-hidden="true">
          {item.done && <span className={styles.tick}>✓</span>}
        </span>
      </label>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.name}>{item.name}</div>
        <div className={styles.meta}>
          <span className={styles.qty}>{item.qty} {item.unit || 'pcs'}</span>
          <span className={`${styles.badge} ${item.priority === 'wajib' ? styles.badgeWajib : styles.badgeOpsional}`}>
            {item.priority === 'wajib' ? 'Wajib' : 'Opsional'}
          </span>
          <span className={`${styles.badge} ${item.tag === 'beli' ? styles.badgeBeli : styles.badgePunya}`}>
            {item.tag === 'beli' ? '🛒 Beli' : '✅ Punya'}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button
          className={`${styles.btn} ${styles.edit}`}
          onClick={() => onEdit(item.id)}
          aria-label={`Edit ${item.name}`}
          id={`edit-${item.id}`}
        >✏️</button>
        <button
          className={`${styles.btn} ${styles.del}`}
          onClick={() => onDelete(item.id, item.name)}
          aria-label={`Hapus ${item.name}`}
          id={`del-${item.id}`}
        >🗑️</button>
      </div>
    </div>
  )
}
