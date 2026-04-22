'use client'

import type { ImageRecord } from '@/app/lib/types'
import { ATE, font } from '@/app/lib/design'

interface GalleryProps {
  images: ImageRecord[] | null
  onDelete: (id: string) => void
  onNew: () => void
}

function timeAgo(iso: string) {
  const ms = Date.now() - new Date(iso).getTime()
  const s = ms / 1000
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  if (s < 604800) return `${Math.floor(s / 86400)}d ago`
  return `${Math.floor(s / 604800)}w ago`
}

function formatBytes(b: number) {
  if (b < 1024) return `${b} B`
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`
  return `${(b / 1024 / 1024).toFixed(1)} MB`
}

export default function Gallery({ images, onDelete, onNew }: GalleryProps) {
  const totalBytes = images?.reduce((s, i) => s + i.bytes, 0) ?? 0

  return (
    <div style={{ height: '100%', padding: 32, overflow: 'auto', background: ATE.bg }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.8px' }}>TRANSFORMATIONS</div>
          <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 42, letterSpacing: -0.6, lineHeight: 1, marginTop: 2 }}>Your Library</div>
        </div>
        {images && images.length > 0 && (
          <div style={{ fontFamily: font.mono, fontSize: 11, color: ATE.ink2, paddingBottom: 6 }}>
            {images.length} image{images.length !== 1 ? 's' : ''} · {formatBytes(totalBytes)}
          </div>
        )}
        <div style={{ flex: 1 }} />
        <button
          onClick={onNew}
          style={{ padding: '7px 14px', background: ATE.limeSoft, color: ATE.ink, border: `1px solid ${ATE.lime}`, borderRadius: 4, fontFamily: font.mono, fontSize: 11, letterSpacing: '0.5px', cursor: 'pointer' }}
        >
          + New
        </button>
      </div>

      {images === null && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[0,1,2,3,4,5].map((i) => (
            <div key={i} style={{ height: 240, background: ATE.paper, border: `1px solid ${ATE.line}`, borderRadius: 6, animation: 'ate-pulse 1.5s infinite' }} />
          ))}
        </div>
      )}

      {images !== null && images.length === 0 && (
        <div style={{ height: 'calc(100% - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: '10%' }}>
          <div style={{ textAlign: 'center', maxWidth: 360 }}>
            <div style={{ width: 56, height: 56, borderRadius: 10, background: ATE.paper, border: `1px solid ${ATE.line2}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={ATE.ink3} strokeWidth="1.5" strokeLinecap="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
            <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 28, letterSpacing: -0.3, color: ATE.ink }}>
              <span style={{ color: ATE.coral }}>Nothing</span> here yet.
            </div>
            <div style={{ fontFamily: font.body, fontSize: 13, color: ATE.ink2, marginTop: 8, lineHeight: 1.6 }}>
              Images you process will appear here. Upload your first one to get started.
            </div>
            <button
              onClick={onNew}
              style={{ marginTop: 20, padding: '10px 20px', background: ATE.limeSoft, color: ATE.ink, border: `1px solid ${ATE.lime}`, borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: font.body }}
            >
              Upload an image
            </button>
          </div>
        </div>
      )}

      {images !== null && images.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {images.map((img, i) => (
            <div key={img.id} style={{ background: ATE.paper, border: `1px solid ${ATE.line2}`, borderRadius: 6, overflow: 'hidden' }}>
              <div className="ate-checker" style={{ height: 170, position: 'relative', borderBottom: `1px solid ${ATE.line}` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.url}
                  alt={img.filename}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', padding: 8 }}
                />
                {i === 0 && (
                  <div style={{ position: 'absolute', top: 8, left: 8, fontFamily: font.mono, fontSize: 9, color: ATE.ink, background: ATE.sun, padding: '2px 7px', letterSpacing: '0.5px', borderRadius: 3 }}>NEW</div>
                )}
                <div style={{ position: 'absolute', top: 8, right: 8, fontFamily: font.mono, fontSize: 9, color: ATE.ink2, background: ATE.paper, border: `1px solid ${ATE.line}`, padding: '2px 6px', borderRadius: 3 }}>
                  {timeAgo(img.createdAt)}
                </div>
              </div>
              <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{img.filename}</div>
                  <div style={{ fontSize: 10, color: ATE.ink3, fontFamily: font.mono, marginTop: 2 }}>{formatBytes(img.bytes)}</div>
                </div>
                <button
                  onClick={() => onDelete(img.id)}
                  title="Delete"
                  style={{ color: ATE.ink3, cursor: 'pointer', background: 'none', border: 'none', padding: '2px 4px', borderRadius: 3, display: 'flex', alignItems: 'center', transition: 'color 0.12s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = ATE.coral)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = ATE.ink3)}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v6M14 11v6" />
                    <path d="M9 6V4h6v2" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
