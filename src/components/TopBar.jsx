import { useApp } from '../context/AppContext'
import styles from './TopBar.module.css'

export default function TopBar({ onManageCats }) {
  const { theme, toggleTheme } = useApp()

  return (
    <header className={styles.topbar}>
      <div className={styles.brand}>
        <div className={styles.icon}>📦</div>
        <div>
          <div className={styles.title}>Logistik.in</div>
          <div className={styles.sub}>Checklist KKN Pribadi</div>
        </div>
      </div>
      <div className={styles.rightGroup}>
        <button
          className={styles.catBtn}
          onClick={onManageCats}
          aria-label="Kelola kategori"
          id="manageCatsBtn"
          title="Kelola Kategori"
        >
          🏷️
        </button>
        <button
          className={styles.themeBtn}
          onClick={toggleTheme}
          aria-label="Toggle tema"
          id="themeToggleBtn"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
