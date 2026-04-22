'use client'

import { useCallback, useRef, useState } from 'react'
import { ATE, font } from '@/app/lib/design'

const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE = 12 * 1024 * 1024

interface EmptyProps {
  onFile: (file: File) => void
}

export default function Empty({ onFile }: EmptyProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = useCallback((file: File) => {
    if (!ACCEPTED.includes(file.type)) {
      setError('Unsupported format. Use PNG, JPG, or WEBP.')
      return
    }
    if (file.size > MAX_SIZE) {
      setError('File too large. Max 12 MB.')
      return
    }
    setError(null)
    onFile(file)
  }, [onFile])

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '1fr 240px' }}>
      {/* Main */}
      <div style={{ padding: '20px 40px 80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.8px', marginBottom: 8 }}>image transformation service</div>
        <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 52, lineHeight: 1.2, letterSpacing: -0.8, textAlign: 'center' }}>
          Your image,<br />
          <span style={{ color: ATE.coral }}>transformed.</span>
        </div>
        <div style={{ marginTop: 32, fontSize: 14, color: ATE.ink2, maxWidth: 440, textAlign: 'center', lineHeight: 1.8 }}>
          Background removed. Horizontally flipped.<br />
          Ready to share in seconds.
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            const f = e.dataTransfer.files[0]
            if (f) submit(f)
          }}
          onClick={() => inputRef.current?.click()}
          style={{
            marginTop: 28,
            width: 520,
            height: 220,
            border: `1.5px dashed ${dragging ? ATE.lime : ATE.line2}`,
            borderRadius: 8,
            background: dragging ? ATE.limeSoft : ATE.paper,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            position: 'relative',
            cursor: 'pointer',
            transition: 'border-color 0.15s, background 0.15s',
          }}
        >
          {/* Corner brackets */}
          {([
            { style: { left: 10, top: 10 },    d: 'M 12 0 L 0 0 L 0 12' },
            { style: { right: 10, top: 10 },   d: 'M 0 0 L 12 0 L 12 12' },
            { style: { left: 10, bottom: 10 }, d: 'M 0 0 L 0 12 L 12 12' },
            { style: { right: 10, bottom: 10 },d: 'M 12 0 L 12 12 L 0 12' },
          ]).map(({ style, d }, i) => (
            <svg key={i} width="12" height="12" style={{ position: 'absolute', ...style }}>
              <path d={d} stroke={ATE.lime} strokeWidth="1.5" fill="none" strokeLinecap="square" />
            </svg>
          ))}

          <div style={{ width: 52, height: 52, borderRadius: 8, background: ATE.limeSoft, border: `1px solid ${ATE.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={ATE.ink} strokeWidth="2" strokeLinecap="round">
              <path d="M12 3v14M5 10l7-7 7 7M4 21h16" />
            </svg>
          </div>
          <div style={{ fontSize: 16, fontWeight: 500 }}>Drop your image here</div>
          <div style={{ fontSize: 12, color: ATE.ink2, fontFamily: font.mono }}>
            drag · <span style={{ color: ATE.ink, textDecoration: 'underline' }}>browse</span>
          </div>
        </div>

        <div style={{ marginTop: 16, fontFamily: font.mono, fontSize: 10, color: ATE.ink3 }}>
          PNG · JPG · WEBP · &lt; 12 MB
        </div>

        {error && (
          <div style={{ marginTop: 12, fontFamily: font.mono, fontSize: 11, color: ATE.coral }}>{error}</div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          style={{ display: 'none' }}
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) submit(f)
            e.target.value = ''
          }}
        />
      </div>

      {/* Sidebar */}
      <div style={{ padding: '26px 20px', borderLeft: `1px solid ${ATE.line}`, background: ATE.paper, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div>
          <div style={{ fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.7px', textTransform: 'uppercase' }}>New job</div>
          <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 26, letterSpacing: -0.3, marginTop: 6, lineHeight: 1.1 }}>Transform</div>
          <div style={{ fontSize: 13, color: ATE.ink2, marginTop: 8, lineHeight: 1.5 }}>
            Your result is hosted and shareable instantly - no account needed.
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.7px', textTransform: 'uppercase' }}>Pipeline</div>
          {['01  Upload', '02  Remove bg', '03  Flip X', '04  Publish'].map((p) => (
            <div key={p} style={{ display: 'flex', gap: 10, fontSize: 12, color: ATE.ink2, fontFamily: font.mono, alignItems: 'center' }}>
              <div style={{ width: 6, height: 6, border: `1px solid ${ATE.line2}`, borderRadius: 1, flexShrink: 0 }} />
              {p}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
