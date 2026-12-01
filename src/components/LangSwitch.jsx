import { useState, useEffect, useRef } from 'react'
import { Languages } from 'lucide-react'
import { SUPPORTED, LANG_LABEL, setLang, getLang } from '../lib/i18n/i18n'

/**
 * 語言切換（中 / English / Tiếng Việt）。
 * 切到中文會 reload —— DOM 翻譯層已改寫過的節點無法就地還原。
 */
export default function LangSwitch({ compact = false }) {
  const [open, setOpen] = useState(false)
  const [cur, setCur] = useState(getLang())
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  const pick = (lng) => {
    setCur(lng)
    setOpen(false)
    setLang(lng)
  }

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="切換語言 / Change language"
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: compact ? '6px 10px' : '8px 12px',
          border: '1px solid var(--border, #d8dde6)',
          borderRadius: 999,
          background: 'var(--bg-card, #fff)',
          color: 'var(--text, #222)',
          fontSize: compact ? 13 : 14,
          cursor: 'pointer',
        }}
      >
        <Languages size={compact ? 15 : 17} />
        {!compact && <span>{LANG_LABEL[cur]}</span>}
      </button>

      {open && (
        <div
          role="listbox"
          style={{
            position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 1000,
            minWidth: 150,
            border: '1px solid var(--border, #d8dde6)',
            borderRadius: 10,
            background: 'var(--bg-card, #fff)',
            boxShadow: '0 8px 24px rgba(0,0,0,.12)',
            overflow: 'hidden',
          }}
        >
          {SUPPORTED.map((lng) => (
            <button
              key={lng}
              type="button"
              role="option"
              aria-selected={lng === cur}
              onClick={() => pick(lng)}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '10px 14px', border: 'none', cursor: 'pointer',
                fontSize: 14,
                background: lng === cur ? 'var(--bg-hover, #eef3ff)' : 'transparent',
                color: 'var(--text, #222)',
                fontWeight: lng === cur ? 600 : 400,
              }}
            >
              {LANG_LABEL[lng]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
