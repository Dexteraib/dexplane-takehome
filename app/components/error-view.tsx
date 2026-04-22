'use client'

import { ATE, font } from '@/app/lib/design'

interface ErrorViewProps {
  message: string
  detail?: string
  onRetry: () => void
}

export default function ErrorView({ message, detail, onRetry }: ErrorViewProps) {
  return (
    <div style={{ height: '100%', padding: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 520, background: ATE.paper, border: `1px solid ${ATE.coral}`, borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ padding: '12px 22px', borderBottom: `1px solid ${ATE.coral}`, background: 'rgba(232,90,60,.08)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 8, height: 8, background: ATE.coral, animation: 'ate-blink 1.2s infinite', borderRadius: 2 }} />
          <div style={{ fontFamily: font.mono, fontSize: 11, color: ATE.coral, letterSpacing: '0.6px' }}>ERROR · PROCESSING FAILED</div>
        </div>

        <div style={{ padding: 24 }}>
          <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 30, lineHeight: 1.15, letterSpacing: -0.4 }}>
            {(() => {
              const dot = message.indexOf('.')
              if (dot === -1) return <span style={{ color: ATE.coral }}>{message}</span>
              return <>
                <span style={{ color: ATE.coral }}>{message.slice(0, dot + 1)}</span>
                <span style={{ color: ATE.ink }}>{message.slice(dot + 1)}</span>
              </>
            })()}
          </div>
          <div style={{ fontSize: 13, color: ATE.ink2, marginTop: 10, lineHeight: 1.6 }}>
            Something went wrong while processing your image. You can{' '}
            <span style={{ color: ATE.coral }}>retry</span> or go back.
          </div>

          {detail && (
            <div style={{ marginTop: 16, padding: 12, background: ATE.panel, border: `1px solid ${ATE.line}`, borderRadius: 4, fontFamily: font.mono, fontSize: 10, color: ATE.ink2, lineHeight: 1.7, wordBreak: 'break-all' }}>
              <div style={{ color: ATE.ink3, marginBottom: 4 }}>detail</div>
              {detail}
            </div>
          )}

          <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
            <button
              onClick={onRetry}
              style={{ padding: '10px 18px', background: ATE.ink, color: ATE.paper, border: `1px solid ${ATE.ink}`, borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: font.body }}
            >
              ↻ Try again
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
