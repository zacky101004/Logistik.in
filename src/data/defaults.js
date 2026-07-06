// ═══════════════════════════════════════════
// DEFAULT DATA & CONSTANTS
// ═══════════════════════════════════════════

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

export const DEFAULT_CATS = [
  { id: 'alat-masak',   name: 'Alat Masak',       emoji: '🍳' },
  { id: 'dokumentasi',  name: 'Dokumentasi',       emoji: '📷' },
  { id: 'p3k',          name: 'P3K / Kesehatan',   emoji: '🩹' },
  { id: 'kebersihan',   name: 'Alat Kebersihan',   emoji: '🧹' },
  { id: 'administrasi', name: 'Administrasi',      emoji: '📁' },
  { id: 'pakaian',      name: 'Pakaian',           emoji: '👕' },
  { id: 'elektronik',   name: 'Elektronik',        emoji: '🔌' },
  { id: 'makanan',      name: 'Makanan & Minuman', emoji: '🍱' },
]

export const DEFAULT_ITEMS = [
  { id: uid(), name: 'Panci Sedang',         qty: 1,  unit: 'pcs',    catId: 'alat-masak',   priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Wajan',                qty: 1,  unit: 'pcs',    catId: 'alat-masak',   priority: 'wajib',   tag: 'punya', done: false },
  { id: uid(), name: 'Kompor Portabel',      qty: 1,  unit: 'unit',   catId: 'alat-masak',   priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Sendok & Garpu Set',   qty: 1,  unit: 'set',    catId: 'alat-masak',   priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Kamera / HP Cadangan', qty: 1,  unit: 'unit',   catId: 'dokumentasi',  priority: 'opsional', tag: 'punya', done: false },
  { id: uid(), name: 'Kartu Memori',         qty: 2,  unit: 'pcs',    catId: 'dokumentasi',  priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Tripod Mini',          qty: 1,  unit: 'pcs',    catId: 'dokumentasi',  priority: 'opsional', tag: 'beli', done: false },
  { id: uid(), name: 'Obat P3K Set',         qty: 1,  unit: 'set',    catId: 'p3k',          priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Masker',               qty: 10, unit: 'pcs',    catId: 'p3k',          priority: 'opsional', tag: 'punya', done: false },
  { id: uid(), name: 'Hand Sanitizer',       qty: 2,  unit: 'botol',  catId: 'p3k',          priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Sapu',                 qty: 1,  unit: 'pcs',    catId: 'kebersihan',   priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Pel Lantai',           qty: 1,  unit: 'pcs',    catId: 'kebersihan',   priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Sabun Cuci',           qty: 2,  unit: 'pcs',    catId: 'kebersihan',   priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Surat Tugas',          qty: 1,  unit: 'lembar', catId: 'administrasi', priority: 'wajib',   tag: 'punya', done: false },
  { id: uid(), name: 'KTP & Fotokopi',       qty: 3,  unit: 'lembar', catId: 'administrasi', priority: 'wajib',   tag: 'punya', done: false },
  { id: uid(), name: 'Buku Catatan',         qty: 2,  unit: 'pcs',    catId: 'administrasi', priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Baju Kerja',           qty: 5,  unit: 'pcs',    catId: 'pakaian',      priority: 'wajib',   tag: 'punya', done: false },
  { id: uid(), name: 'Baju Tidur',           qty: 3,  unit: 'pcs',    catId: 'pakaian',      priority: 'wajib',   tag: 'punya', done: false },
  { id: uid(), name: 'Jas Hujan',            qty: 1,  unit: 'pcs',    catId: 'pakaian',      priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Power Bank',           qty: 1,  unit: 'unit',   catId: 'elektronik',   priority: 'wajib',   tag: 'punya', done: false },
  { id: uid(), name: 'Colokan Extension',    qty: 1,  unit: 'pcs',    catId: 'elektronik',   priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Senter / Headlamp',    qty: 1,  unit: 'unit',   catId: 'elektronik',   priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Beras',                qty: 5,  unit: 'kg',     catId: 'makanan',      priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Minyak Goreng',        qty: 1,  unit: 'liter',  catId: 'makanan',      priority: 'wajib',   tag: 'beli',  done: false },
  { id: uid(), name: 'Mie Instan',           qty: 10, unit: 'bungkus', catId: 'makanan',     priority: 'opsional', tag: 'beli', done: false },
]

export const LS_KEY   = 'logistik_items_v2'
export const LS_CATS  = 'logistik_cats_v2'
export const LS_THEME = 'logistik_theme_v2'

export function loadLS(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

export function saveLS(key, val) {
  localStorage.setItem(key, JSON.stringify(val))
}

export function pickEmoji(name) {
  const lc = name.toLowerCase()
  if (lc.includes('makan') || lc.includes('minuman') || lc.includes('dapur')) return '🍱'
  if (lc.includes('pakai') || lc.includes('baju') || lc.includes('sepatu')) return '👕'
  if (lc.includes('obat') || lc.includes('kesehatan') || lc.includes('p3k')) return '🩹'
  if (lc.includes('elektronik') || lc.includes('hp') || lc.includes('laptop')) return '🔌'
  if (lc.includes('dokumen') || lc.includes('surat') || lc.includes('administrasi')) return '📁'
  if (lc.includes('bersih') || lc.includes('cuci')) return '🧹'
  return '📦'
}
