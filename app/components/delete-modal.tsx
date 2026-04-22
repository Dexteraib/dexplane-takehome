'use client'

import { useState } from 'react'
import type { ImageRecord } from '@/app/lib/types'
import { ATE, font } from '@/app/lib/design'

interface DeleteModalProps {
  imageId: string
  images: ImageRecord[]
  onConfirm: (id: string) => Promise<void>
  onCancel: () => void
}

function formatBytes(b: number) {
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`
  return `${(b / 1024 / 1024).toFixed(1)} MB`
}

function timeAgo(iso: string) {
  const ms = Date.now() - new Date(iso).getTime()
  const h = ms / 3600000
  if (h < 1) return 'just now'
  if (h < 24) return `${Math.floor(h)}h ago`
  return `${Math.floor(h / 24)}d ago`
}

export default function DeleteModal({ imageId, images, onConfirm, onCancel }: DeleteModalProps) {
  const [loading, setLoading] = useState(false)
  const image = images.find((i) => i.id === imageId)

  const handleConfirm = async () => {
    setLoading(true)
    await onConfirm(imageId)
    setLoading(false)
  }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100 }}>
      {/* Backdrop */}
      <div
        style={{ position: 'absolute', inset: 0, background: 'rgba(26,25,21,.45)', backdropFilter: 'blur(2px)' }}
        onClick={onCancel}
      />

      {/* Modal */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 460, background: ATE.paper, border: `1px solid ${ATE.ink}`, borderRadius: 8, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '14px 22px', borderBottom: `1px solid ${ATE.line}`, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 8, height: 8, background: ATE.coral, borderRadius: 2 }} />
          <div style={{ fontFamily: font.mono, fontSize: 11, letterSpacing: '0.6px', color: ATE.ink2 }}>CONFIRM · DELETE</div>
          <div style={{ flex: 1 }} />
          <button onClick={onCancel} style={{ color: ATE.ink3, cursor: 'pointer', fontSize: 20, lineHeight: 1, background: 'none', border: 'none', padding: 0 }}>×</button>
        </div>

        {/* Body */}
        <div style={{ padding: 22 }}>
          <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 26, lineHeight: 1.2, letterSpacing: -0.3 }}>
            <span style={{ color: ATE.coral }}>Delete</span> {image?.filename ?? 'this image'}?
          </div>
          <div style={{ fontSize: 13, color: ATE.ink2, marginTop: 10, lineHeight: 1.6 }}>
            The public URL will stop working immediately. This can&apos;t be undone.
          </div>

          {image && (
            <div style={{ marginTop: 14, padding: 12, background: ATE.panel, borderRadius: 5, border: `1px dashed ${ATE.line2}`, display: 'flex', gap: 12, alignItems: 'center' }}>
              <div className="ate-checker" style={{ width: 44, height: 44, border: `1px solid ${ATE.line2}`, borderRadius: 4, overflow: 'hidden', flexShrink: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image.url} alt={image.filename} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <div style={{ flex: 1, fontFamily: font.mono, fontSize: 11 }}>
                <div style={{ color: ATE.ink, fontSize: 12 }}>{image.filename}</div>
                <div style={{ color: ATE.ink3, marginTop: 2 }}>{formatBytes(image.bytes)} · {timeAgo(image.createdAt)}</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '14px 22px', borderTop: `1px solid ${ATE.line}`, display: 'flex', gap: 10, justifyContent: 'flex-end', background: ATE.panel }}>
          <button
            onClick={onCancel}
            className="ate-btn"
            style={{ padding: '7px 13px', background: ATE.paper, color: ATE.ink, border: `1px solid ${ATE.line2}`, borderRadius: 4, fontSize: 12, fontWeight: 500, cursor: 'pointer', fontFamily: font.body }}
          >
            Keep it
          </button>
          <button
            onClick={handleConfirm}
            disabled={loading}
            style={{ padding: '7px 13px', background: loading ? ATE.ink2 : ATE.coral, color: ATE.paper, border: `1px solid ${loading ? ATE.ink2 : ATE.coral}`, borderRadius: 4, fontSize: 12, fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: font.body }}
          >
            {loading ? 'Deleting…' : 'Yes, delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
