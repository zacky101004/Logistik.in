import { useEffect, useState } from 'react'
import styles from './Toast.module.css'

export default function Toast({ msg }) {
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHiding(true), 1900)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className={`${styles.toast} ${hiding ? styles.hide : ''}`}>
      {msg}
    </div>
  )
}
