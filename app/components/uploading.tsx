'use client'

import { useEffect, useState } from 'react'
import { ATE, font } from '@/app/lib/design'

interface UploadingProps {
  file: File
  onCancel: () => void
}

function formatBytes(b: number) {
  if (b < 1024) return `${b} B`
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`
  return `${(b / 1024 / 1024).toFixed(1)} MB`
}

const STEPS = [
  { key: 'UPLD', label: 'Upload received' },
  { key: 'RMBG', label: 'Background removed' },
  { key: 'FLIP', label: 'Mirror horizontal' },
  { key: 'PUB',  label: 'Unique link generated' },
]

export default function Uploading({ file, onCancel }: UploadingProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = Date.now()
    const duration = 2000
    const frame = () => {
      const elapsed = Date.now() - start
      const p = Math.min(90, (elapsed / duration) * 90)
      setProgress(p)
      if (p < 90) requestAnimationFrame(frame)
    }
    const raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  const loaded = (file.size * progress) / 100

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '1fr 340px' }}>
      <div style={{ padding: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 20, left: 24, fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.6px' }}>
          JOB · <span style={{ color: ATE.lime }}>UPLOADING</span>
        </div>
        <div style={{ width: 360, background: ATE.paper, border: `1px solid ${ATE.line2}`, borderRadius: 8, padding: 24 }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 18 }}>
            <div style={{ width: 60, height: 60, flexShrink: 0, border: `1px solid ${ATE.line2}`, borderRadius: 6, overflow: 'hidden', background: ATE.panel, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={ATE.ink3} strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</div>
              <div style={{ fontSize: 11, color: ATE.ink2, fontFamily: font.mono, marginTop: 2 }}>{formatBytes(file.size)}</div>
            </div>
            <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 28, color: ATE.ink }}>
              {Math.round(progress)}<span style={{ fontSize: 14, color: ATE.ink2 }}>%</span>
            </div>
          </div>

          <div style={{ height: 6, background: ATE.panel, borderRadius: 3, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, width: `${progress}%`, background: ATE.ink, borderRadius: 3, transition: 'width 0.1s linear' }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: font.mono, fontSize: 11, color: ATE.ink2 }}>
            <span>
              uploading<span className="ate-dot-1">.</span><span className="ate-dot-2">.</span><span className="ate-dot-3">.</span>
              {' '}· {formatBytes(loaded)} / {formatBytes(file.size)}
            </span>
            <button
              onClick={onCancel}
              style={{ color: ATE.coral, cursor: 'pointer', textDecoration: 'underline', background: 'none', border: 'none', fontFamily: font.mono, fontSize: 11, padding: 0 }}
            >
              cancel
            </button>
          </div>
        </div>
      </div>

      <div style={{ borderLeft: `1px solid ${ATE.line}`, background: ATE.paper, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px 24px 18px', borderBottom: `1px solid ${ATE.line}` }}>
          <div style={{ fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.8px' }}>ELAPSED</div>
          <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 40, color: ATE.ink3, letterSpacing: -0.5, marginTop: 2, lineHeight: 1 }}>
            --<span style={{ color: ATE.ink3, fontSize: 16 }}>s</span>
          </div>
          <div style={{ fontSize: 12, color: ATE.ink3, marginTop: 4 }}>uploading your image…</div>
        </div>

        <div style={{ padding: 20, flex: 1 }}>
          {STEPS.map((s, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '18px 1fr', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px dashed ${ATE.line}` }}>
              <div style={{ width: 14, height: 14, borderRadius: 3, border: `1px solid ${ATE.line2}`, background: 'transparent', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 10, color: ATE.ink3, fontFamily: font.mono, letterSpacing: '0.7px' }}>{s.key}</div>
                <div style={{ fontSize: 13, color: ATE.ink2, fontWeight: 400, marginTop: 1 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
