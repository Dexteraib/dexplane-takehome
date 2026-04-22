'use client'

import { useState } from 'react'
import type { ImageRecord } from '@/app/lib/types'
import { ATE, font } from '@/app/lib/design'

interface ResultProps {
  image: ImageRecord
  onCompare: () => void
  onDelete: () => void
  onNew: () => void
}

function formatBytes(b: number) {
  if (b < 1024) return `${b} B`
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`
  return `${(b / 1024 / 1024).toFixed(1)} MB`
}

export default function Result({ image, onCompare, onDelete, onNew }: ResultProps) {
  const [copied, setCopied] = useState(false)
  const [revealed, setRevealed] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(image.url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shortUrl = image.url.length > 45 ? image.url.slice(-42) + '…' : image.url

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '1fr 360px', animation: 'ate-unveil 0.5s ease-out both' }}>
      {/* Image */}
      <div style={{ padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 20, left: 24, fontFamily: font.mono, fontSize: 10, letterSpacing: '0.6px', display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ color: ATE.lime }}>● COMPLETE</span>
          <span style={{ color: ATE.ink3 }}>{image.filename}</span>
        </div>
        <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 34, letterSpacing: -0.4, marginBottom: 20, color: ATE.ink }}>
          {revealed ? 'Ta da!' : 'Ready.'}
        </div>
        <div
          className="ate-checker"
          style={{ borderRadius: 8, border: `1px solid ${ATE.line2}`, overflow: 'hidden', maxWidth: 320, maxHeight: 400, position: 'relative' }}
        >
          {/* Preload image silently so it's ready when revealed */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.url} alt="" aria-hidden style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: 1, height: 1 }} />

          {!revealed && (
            <div
              onClick={() => setRevealed(true)}
              style={{ width: 320, height: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, background: ATE.paper, border: `1px solid ${ATE.line2}`, borderRadius: 10, padding: '24px 32px' }}>
                <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke={ATE.ink2} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="6" y="18" width="28" height="18" rx="2" />
                  <path d="M4 18h32M20 18V36" />
                  <path d="M20 18c0 0-4-8 0-10s4 6 0 10z" />
                  <path d="M20 18c0 0 4-8 0-10s-4 6 0 10z" />
                </svg>
                <div style={{ fontFamily: font.mono, fontSize: 11, color: ATE.ink2, letterSpacing: '0.6px' }}>click to reveal</div>
              </div>
            </div>
          )}

          {revealed && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image.url}
              alt={image.filename}
              style={{ display: 'block', maxWidth: '100%', maxHeight: 400, objectFit: 'contain', animation: 'ate-unwrap 0.65s ease-out' }}
            />
          )}
        </div>
      </div>

      {/* Side panel */}
      <div style={{ borderLeft: `1px solid ${ATE.line}`, background: ATE.paper, display: 'flex', flexDirection: 'column' }}>
        {/* URL section */}
        <div style={{ padding: 22, borderBottom: `1px solid ${ATE.line}` }}>
          <div style={{ fontFamily: font.display, fontStyle: 'italic', fontSize: 22, letterSpacing: -0.3, color: ATE.ink, marginBottom: 4 }}>Share your image</div>
          <div style={{ fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.8px' }}>SHAREABLE URL</div>
          <div style={{ marginTop: 10, padding: 10, border: `1px solid ${ATE.ink}`, borderRadius: 5, background: ATE.limeSoft, fontFamily: font.mono, fontSize: 11, color: ATE.ink, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: ATE.ink2, flexShrink: 0 }}>url/</span>
            <span style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>{shortUrl}</span>
            <button
              onClick={copy}
              style={{ padding: '3px 8px', background: ATE.ink, color: ATE.paper, borderRadius: 3, fontSize: 10, letterSpacing: '0.5px', cursor: 'pointer', border: 'none', flexShrink: 0, fontFamily: font.mono }}
            >
              COPY
            </button>
          </div>
          {copied && (
            <div style={{ fontSize: 11, color: ATE.lime, marginTop: 6, fontFamily: font.mono }}>✓ copied to clipboard</div>
          )}
          <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
            <a
              href={`/i/${image.id}?dl=1`}
              style={{ padding: '10px 18px', background: ATE.ink, color: ATE.paper, border: `1px solid ${ATE.ink}`, borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer', textDecoration: 'none', fontFamily: font.body }}
            >
              Download
            </a>
            <button
              onClick={onCompare}
              className="ate-btn"
              style={{ padding: '10px 18px', background: ATE.paper, color: ATE.ink, border: `1px solid ${ATE.line2}`, borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: font.body }}
            >
              Compare
            </button>
            <button
              onClick={onNew}
              className="ate-btn"
              style={{ padding: '10px 18px', background: ATE.paper, color: ATE.ink, border: `1px solid ${ATE.line2}`, borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: font.body }}
            >
              New
            </button>
          </div>
        </div>

        {/* Metadata */}
        <div style={{ padding: 22, borderBottom: `1px solid ${ATE.line}` }}>
          <div style={{ fontFamily: font.mono, fontSize: 10, color: ATE.ink3, letterSpacing: '0.8px', marginBottom: 10 }}>METADATA</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '6px 10px', fontFamily: font.mono, fontSize: 11 }}>
            {([
              ['dimensions', `${image.width} × ${image.height}`],
              ['size', formatBytes(image.bytes)],
              ['format', image.format.toUpperCase()],
              ['bg removed', 'yes'],
              ['flipped', 'horizontal'],
            ] as [string, string][]).map(([k, v]) => (
              <div key={k} style={{ display: 'contents' }}>
                <span style={{ color: ATE.ink3 }}>{k}</span>
                <span style={{ color: ATE.ink, textAlign: 'right' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1 }} />

        {/* Delete */}
        <div style={{ padding: 16, borderTop: `1px solid ${ATE.line}` }}>
          <button
            onClick={onDelete}
            className="ate-btn"
            style={{ color: ATE.coral, borderColor: ATE.coral, background: 'transparent', border: `1px solid ${ATE.coral}`, borderRadius: 4, padding: '10px 18px', fontSize: 13, fontWeight: 500, cursor: 'pointer', width: '100%', fontFamily: font.body }}
          >
            Delete image
          </button>
        </div>
      </div>
    </div>
  )
}
