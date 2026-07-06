import styles from './FAB.module.css'

export default function FAB({ onClick }) {
  return (
    <button
      className={styles.fab}
      onClick={onClick}
      id="fabBtn"
      aria-label="Tambah barang baru"
      title="Tambah barang"
    >
      <span className={styles.icon}>＋</span>
    </button>
  )
}
