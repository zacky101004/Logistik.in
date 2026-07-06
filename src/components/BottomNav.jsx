import styles from './BottomNav.module.css'

const TABS = [
  { id: 'dashboard', icon: '🏠', label: 'Beranda' },
  { id: 'checklist', icon: '☑️', label: 'Checklist' },
  { id: 'stats',     icon: '📊', label: 'Statistik' },
]

export default function BottomNav({ view, setView }) {
  return (
    <nav className={styles.nav}>
      {TABS.map(tab => (
        <button
          key={tab.id}
          id={`nav-${tab.id}`}
          className={`${styles.item} ${view === tab.id ? styles.active : ''}`}
          onClick={() => setView(tab.id)}
          aria-label={tab.label}
          aria-current={view === tab.id ? 'page' : undefined}
        >
          <span className={styles.icon}>{tab.icon}</span>
          <span className={styles.label}>{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
