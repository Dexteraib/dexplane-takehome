'use client'

import type { ImageRecord } from '@/app/lib/types'
import { ATE, font } from '@/app/lib/design'

interface CompareProps {
  image: ImageRecord
  originalDataUrl: string
  onBack: () => void
}

export default function Compare({ image, originalDataUrl, onBack }: CompareProps) {
  return (
    <div style={{ height: '100%', padding: 32, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 20 }}>
        <button
          onClick={onBack}
          style={{ fontFamily: font.mono, fontSize: 11, color: ATE.ink2, background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginRight: 4 }}
        >
          ← back
        </button>
        <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 34, letterSpacing: -0.4 }}>Before / After</div>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, width: 640 }}>
          <div style={{ borderRadius: 8, overflow: 'hidden', border: `1px solid ${ATE.line2}`, position: 'relative', height: 400 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={originalDataUrl} alt="before" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', top: 12, left: 12, fontFamily: font.mono, fontSize: 10, color: ATE.ink, background: ATE.paper, padding: '3px 8px', border: `1px solid ${ATE.line2}`, letterSpacing: '0.5px', borderRadius: 3 }}>BEFORE</div>
          </div>
          <div className="ate-checker" style={{ borderRadius: 8, overflow: 'hidden', border: `1px solid ${ATE.line2}`, position: 'relative', height: 400 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.url} alt="after" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', top: 12, left: 12, fontFamily: font.mono, fontSize: 10, color: ATE.paper, background: ATE.ink, padding: '3px 8px', letterSpacing: '0.5px', borderRadius: 3 }}>AFTER</div>
          </div>
        </div>
      </div>
    </div>
  )
}
