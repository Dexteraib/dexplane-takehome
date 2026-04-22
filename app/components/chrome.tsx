'use client'

import type { AppTab } from '@/app/lib/types'
import { ATE, font } from '@/app/lib/design'

interface ChromeProps {
  tab: AppTab
  onTabChange: (tab: AppTab) => void
  children: React.ReactNode
}

export default function Chrome({ tab, onTabChange, children }: ChromeProps) {
  return (
    <div style={{ width: '100%', height: '100%', background: ATE.bg, color: ATE.ink, fontFamily: font.body, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', padding: '14px 24px', borderBottom: `1px solid ${ATE.line}`, background: ATE.paper, flexShrink: 0 }}>
        <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 22, letterSpacing: -0.3 }}>
          Dexplane{' '}
          <span style={{ fontFamily: font.mono, fontStyle: 'normal', fontSize: 11, color: ATE.ink2, marginLeft: 4, letterSpacing: 0.5 }}>ITS</span>
        </div>

        <div style={{ display: 'flex', gap: 2 }}>
          {(['workshop', 'library'] as AppTab[]).map((x) => (
            <button
              key={x}
              onClick={() => onTabChange(x)}
              style={{
                padding: '6px 12px',
                fontFamily: font.mono,
                fontSize: 11,
                letterSpacing: '0.4px',
                textTransform: 'uppercase',
                color: x === tab ? ATE.ink : ATE.ink2,
                background: 'none',
                border: 'none',
                borderBottom: x === tab ? `1px solid ${ATE.ink}` : '1px solid transparent',
                cursor: 'pointer',
              }}
            >
              {x}
            </button>
          ))}
        </div>

        <div />
      </div>

      <div style={{ flex: 1, overflow: 'hidden' }}>{children}</div>
    </div>
  )
}
