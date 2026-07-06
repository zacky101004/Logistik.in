import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  DEFAULT_CATS, DEFAULT_ITEMS,
  LS_KEY, LS_CATS, LS_THEME,
  loadLS, saveLS, pickEmoji
} from '../data/defaults'

const AppContext = createContext(null)

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

export function AppProvider({ children }) {
  // ── State ────────────────────────────────
  const [items, setItemsRaw] = useState(() => loadLS(LS_KEY, DEFAULT_ITEMS))
  const [cats,  setCatsRaw]  = useState(() => loadLS(LS_CATS, DEFAULT_CATS))
  const [theme, setThemeRaw] = useState(() => loadLS(LS_THEME, 'dark'))

  // ── Persist helpers ──────────────────────
  const setItems = useCallback((val) => {
    const next = typeof val === 'function' ? val(items) : val
    setItemsRaw(next)
    saveLS(LS_KEY, next)
  }, [items])

  const setCats = useCallback((val) => {
    const next = typeof val === 'function' ? val(cats) : val
    setCatsRaw(next)
    saveLS(LS_CATS, next)
  }, [cats])

  // ── Theme ────────────────────────────────
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    saveLS(LS_THEME, theme)
  }, [theme])

  const toggleTheme = () => setThemeRaw(t => t === 'dark' ? 'light' : 'dark')

  // ── Item actions ─────────────────────────
  const addItem = useCallback((data) => {
    const newItem = { id: uid(), done: false, ...data }
    setItems(prev => [...prev, newItem])
    return newItem
  }, [setItems])

  const editItem = useCallback((id, data) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, ...data } : i))
  }, [setItems])

  const deleteItem = useCallback((id) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }, [setItems])

  const toggleDone = useCallback((id) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, done: !i.done } : i))
  }, [setItems])

  // ── Category actions ─────────────────────
  const addCat = useCallback((name, customEmoji) => {
    const id    = name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now().toString(36)
    const emoji = customEmoji || pickEmoji(name)
    const cat   = { id, name, emoji }
    setCats(prev => [...prev, cat])
    return cat
  }, [setCats])

  const editCat = useCallback((id, name, emoji) => {
    setCats(prev => prev.map(c => c.id === id ? { ...c, name, emoji } : c))
  }, [setCats])

  const deleteCat = useCallback((id) => {
    setCats(prev => prev.filter(c => c.id !== id))
  }, [setCats])

  // ── Derived stats ────────────────────────
  const stats = {
    total:     items.length,
    done:      items.filter(i => i.done).length,
    undone:    items.filter(i => !i.done).length,
    beli:      items.filter(i => i.tag === 'beli').length,
    wajibLeft: items.filter(i => i.priority === 'wajib' && !i.done).length,
    catCount:  [...new Set(items.map(i => i.catId))].length,
    pct:       items.length === 0 ? 0 : Math.round((items.filter(i => i.done).length / items.length) * 100),
  }

  return (
    <AppContext.Provider value={{
      items, cats, theme, stats,
      toggleTheme, addItem, editItem, deleteItem, toggleDone, 
      addCat, editCat, deleteCat
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
