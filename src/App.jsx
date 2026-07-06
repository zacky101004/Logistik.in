import { useState } from 'react'
import { AppProvider } from './context/AppContext'
import TopBar      from './components/TopBar'
import BottomNav   from './components/BottomNav'
import FAB         from './components/FAB'
import Dashboard   from './views/Dashboard'
import Checklist   from './views/Checklist'
import Statistics  from './views/Statistics'
import ItemSheet   from './components/ItemSheet'
import CatSheet    from './components/CatSheet'
import ConfirmDialog from './components/ConfirmDialog'
import Toast       from './components/Toast'

export default function App() {
  const [view, setView]         = useState('dashboard')
  const [sheet, setSheet]       = useState({ open: false, itemId: null })
  const [catSheetOpen, setCatSheetOpen] = useState(false)
  const [confirm, setConfirm]   = useState({ open: false, itemId: null, name: '' })
  const [toasts, setToasts]     = useState([])

  // ── Toast helper ──────────────────────────────
  const showToast = (msg) => {
    const id = Date.now()
    setToasts(t => [...t, { id, msg }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2500)
  }

  // ── Sheet helpers ─────────────────────────────
  const openAdd    = () => setSheet({ open: true, itemId: null })
  const openEdit   = (id) => setSheet({ open: true, itemId: id })
  const closeSheet = () => setSheet({ open: false, itemId: null })

  // ── Confirm helpers ───────────────────────────
  const requestDelete = (id, name) => setConfirm({ open: true, itemId: id, name })
  const closeConfirm  = () => setConfirm({ open: false, itemId: null, name: '' })

  return (
    <AppProvider>
      <div className="app-wrapper">

        <TopBar onManageCats={() => setCatSheetOpen(true)} />

        {/* ── Views ───────────────────────────── */}
        {view === 'dashboard' && (
          <Dashboard
            onEditItem={openEdit}
            onDeleteItem={requestDelete}
            showToast={showToast}
          />
        )}
        {view === 'checklist' && (
          <Checklist
            onEditItem={openEdit}
            onDeleteItem={requestDelete}
            showToast={showToast}
          />
        )}
        {view === 'stats' && <Statistics />}

        {/* ── Bottom nav ──────────────────────── */}
        <BottomNav view={view} setView={setView} />

        {/* ── FAB ─────────────────────────────── */}
        <FAB onClick={openAdd} />

        {/* ── Item Sheet ───────────────────────── */}
        {sheet.open && (
          <ItemSheet
            itemId={sheet.itemId}
            onClose={closeSheet}
            onSaved={(msg) => { closeSheet(); showToast(msg) }}
            onRequestDelete={requestDelete}
          />
        )}

        {/* ── Cat Sheet ────────────────────────── */}
        {catSheetOpen && (
          <CatSheet
            onClose={() => setCatSheetOpen(false)}
            showToast={showToast}
          />
        )}

        {/* ── Confirm ─────────────────────────── */}
        <ConfirmDialog
          open={confirm.open}
          name={confirm.name}
          itemId={confirm.itemId}
          onClose={closeConfirm}
          onConfirmed={(msg) => { closeConfirm(); showToast(msg) }}
        />

        {/* ── Toasts ──────────────────────────── */}
        <div className="toast-wrap">
          {toasts.map(t => <Toast key={t.id} msg={t.msg} />)}
        </div>

      </div>
    </AppProvider>
  )
}

