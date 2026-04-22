'use client'

import { useEffect, useState } from 'react'
import type { ProcessStep } from '@/app/lib/types'
import { ATE, font } from '@/app/lib/design'

interface ProcessingProps {
  step: ProcessStep
  startedAt: number
  originalDataUrl: string
}

const STEPS = [
  { key: 'UPLD', label: 'Upload received' },
  { key: 'RMBG', label: 'Background removed' },
  { key: 'FLIP', label: 'Mirror horizontal' },
  { key: 'PUB',  label: 'Unique link generated' },
]

export default function Processing({ step, startedAt, originalDataUrl }: ProcessingProps) {
  const [elapsed, setElapsed] = useState(0)
  const [stepDone, setStepDone] = useState<number[]>([])

  useEffect(() => {
    const id = setInterval(() => setElapsed(Date.now() - startedAt), 100)
    return () => clearInterval(id)
  }, [startedAt])

  useEffect(() => {
    setStepDone((prev) => {
      if (step > 0 && !prev.includes(step - 1)) {
        return [...prev, step - 1]
      }
      return prev
    })
  }, [step])

  const sec = elapsed / 1000
  const display = sec < 10 ? `0${sec.toFixed(1)}` : sec.toFixed(1)

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '1fr 340px' }}>
      <div style={{ padding: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 20, left: 24, fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.6px' }}>
          JOB · <span style={{ color: ATE.lime }}>PROCESSING</span>
        </div>
        <div style={{ position: 'relative', width: 360, height: 440, borderRadius: 8, overflow: 'hidden', border: `1px solid ${ATE.line2}`, background: ATE.panel }}>
          {step === 1 && (
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
              <div style={{
                position: 'absolute', left: 0, right: 0, height: '8%',
                background: `linear-gradient(to bottom, transparent, rgba(143,163,50,.65), transparent)`,
                borderTop: `1.5px solid ${ATE.lime}`,
                borderBottom: `1.5px solid ${ATE.lime}`,
                animation: 'ate-scan 3s linear forwards',
              }} />
            </div>
          )}
          {([[0,0],[1,0],[0,1],[1,1]] as [0|1,0|1][]).map(([x,y],i) => (
            <div key={i} style={{
              position: 'absolute',
              [x ? 'right' : 'left']: -1,
              [y ? 'bottom' : 'top']: -1,
              width: 10,
              height: 10,
              borderLeft: !x ? `1.5px solid ${ATE.lime}` : 'none',
              borderRight: x ? `1.5px solid ${ATE.lime}` : 'none',
              borderTop: !y ? `1.5px solid ${ATE.lime}` : 'none',
              borderBottom: y ? `1.5px solid ${ATE.lime}` : 'none',
              zIndex: 2,
            }} />
          ))}
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={originalDataUrl}
              alt="processing"
              style={{
                maxWidth: '100%', maxHeight: '100%', objectFit: 'contain',
                transform: step > 2 ? 'scaleX(-1)' : 'scaleX(1)',
                animation: step === 2 ? 'ate-flip-h 0.85s ease-in-out forwards' : 'none',
              }}
            />
          </div>
        </div>
      </div>

      <div style={{ borderLeft: `1px solid ${ATE.line}`, background: ATE.paper, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px 24px 18px', borderBottom: `1px solid ${ATE.line}` }}>
          <div style={{ fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.8px' }}>ELAPSED</div>
          <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 40, color: ATE.ink, letterSpacing: -0.5, marginTop: 2, lineHeight: 1 }}>
            {display}<span style={{ color: ATE.ink3, fontSize: 16 }}>s</span>
          </div>
          <div style={{ fontSize: 12, color: ATE.ink2, marginTop: 4 }}>processing your image…</div>
        </div>

        <div style={{ padding: 20, flex: 1 }}>
          {STEPS.map((s, i) => {
            const done = i < step
            const active = i === step
            return (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '18px 1fr', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px dashed ${ATE.line}` }}>
                <div style={{
                  width: 14, height: 14, borderRadius: 3,
                  border: `1px solid ${done ? ATE.ink : active ? ATE.lime : ATE.line2}`,
                  background: done ? ATE.ink : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  {done && (
                    <svg width="8" height="8" viewBox="0 0 8 8" stroke={ATE.paper} strokeWidth="1.5" fill="none">
                      <path d="M1 4l2 2 4-4" />
                    </svg>
                  )}
                  {active && (
                    <div style={{ width: 4, height: 4, background: ATE.lime, borderRadius: 2, animation: 'ate-blink 1s infinite' }} />
                  )}
                </div>
                <div>
                  <div style={{ fontSize: 10, color: ATE.ink3, fontFamily: font.mono, letterSpacing: '0.7px' }}>{s.key}</div>
                  <div style={{ fontSize: 13, color: done || active ? ATE.ink : ATE.ink2, fontWeight: active ? 500 : 400, marginTop: 1 }}>{s.label}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
