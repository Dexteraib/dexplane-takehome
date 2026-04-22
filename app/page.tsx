'use client'

import { useCallback, useRef, useState } from 'react'
import type { AppTab, ImageRecord, ProcessEvent, UIState } from '@/app/lib/types'
import Chrome from '@/app/components/chrome'
import Empty from '@/app/components/empty'
import Uploading from '@/app/components/uploading'
import Processing from '@/app/components/processing'
import Result from '@/app/components/result'
import Compare from '@/app/components/compare'
import Gallery from '@/app/components/gallery'
import DeleteModal from '@/app/components/delete-modal'
import ErrorView from '@/app/components/error-view'

export default function Page() {
  const [uiState, setUiState] = useState<UIState>({ status: 'empty' })
  const [tab, setTab] = useState<AppTab>('workshop')
  const [images, setImages] = useState<ImageRecord[] | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const readFileAsDataUrl = (file: File): Promise<string> =>
    new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => resolve(e.target!.result as string)
      reader.readAsDataURL(file)
    })

  const handleFile = useCallback(async (file: File) => {
    const originalDataUrl = await readFileAsDataUrl(file)
    setUiState({ status: 'uploading', file, originalDataUrl })

    const formData = new FormData()
    formData.append('file', file)

    abortRef.current?.abort()
    abortRef.current = new AbortController()

    try {
      const response = await fetch('/api/process', {
        method: 'POST',
        body: formData,
        signal: abortRef.current.signal,
      })

      if (!response.ok || !response.body) {
        const err = await response.json().catch(() => ({ error: 'Upload failed' }))
        setUiState({ status: 'error', message: err.error ?? 'Upload failed' })
        return
      }

      // Minimum time each step must be visible before advancing, regardless of server speed
      const MIN_STEP_MS = [600, 3200, 1200, 2000]
      let currentStep = -1
      let stepEnteredAt = 0
      const waitForMin = () => {
        if (currentStep < 0) return Promise.resolve()
        const remaining = MIN_STEP_MS[currentStep] - (Date.now() - stepEnteredAt)
        return remaining > 0 ? new Promise<void>((r) => setTimeout(r, remaining)) : Promise.resolve()
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          let event: ProcessEvent
          try {
            event = JSON.parse(line.slice(6))
          } catch {
            continue
          }

          if ('error' in event) {
            await waitForMin()
            setUiState({ status: 'error', message: event.error, detail: event.detail })
            return
          }

          if ('step' in event) {
            await waitForMin()
            if (event.step === 0) {
              setUiState({ status: 'processing', file, originalDataUrl, step: 0, startedAt: Date.now() })
            } else {
              setUiState((prev) =>
                prev.status === 'processing' ? { ...prev, step: event.step as 0|1|2|3 } : prev
              )
            }
            currentStep = event.step
            stepEnteredAt = Date.now()
          }

          if ('done' in event && event.done) {
            await waitForMin()
            setUiState({ status: 'result', image: event.result, originalDataUrl })
            setImages((prev) => prev ? [event.result, ...prev] : null)
            return
          }
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return
      setUiState({ status: 'error', message: 'Network error', detail: String(err) })
    }
  }, [])

  const handleCancel = () => {
    abortRef.current?.abort()
    setUiState({ status: 'empty' })
  }

  const handleTabChange = async (newTab: AppTab) => {
    setTab(newTab)
    if (newTab === 'library' && images === null) {
      try {
        const res = await fetch('/api/images')
        const data: ImageRecord[] = await res.json()
        setImages(data)
      } catch {
        setImages([])
      }
    }
  }

  const handleDeleteConfirm = async (id: string) => {
    await fetch(`/api/images/${id}`, { method: 'DELETE' })
    setImages((prev) => prev ? prev.filter((img) => img.id !== id) : prev)
    setDeletingId(null)
    if (uiState.status === 'result' && uiState.image.id === id) {
      setUiState({ status: 'empty' })
    }
  }

  const renderWorkshop = () => {
    switch (uiState.status) {
      case 'empty':
        return <Empty onFile={handleFile} />
      case 'uploading':
        return <Uploading file={uiState.file} onCancel={handleCancel} />
      case 'processing':
        return <Processing step={uiState.step} startedAt={uiState.startedAt} originalDataUrl={uiState.originalDataUrl} />
      case 'result':
        return (
          <Result
            image={uiState.image}
            onCompare={() => setUiState({ ...uiState, status: 'compare' })}
            onDelete={() => setDeletingId(uiState.image.id)}
            onNew={() => setUiState({ status: 'empty' })}
          />
        )
      case 'compare':
        return (
          <Compare
            image={uiState.image}
            originalDataUrl={uiState.originalDataUrl}
            onBack={() => setUiState({ ...uiState, status: 'result' })}
          />
        )
      case 'error':
        return (
          <ErrorView
            message={uiState.message}
            detail={uiState.detail}
            onRetry={() => setUiState({ status: 'empty' })}
          />
        )
    }
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Chrome tab={tab} onTabChange={handleTabChange}>
        {tab === 'workshop' && renderWorkshop()}
        {tab === 'library' && (
          <Gallery
            images={images}
            onDelete={(id) => setDeletingId(id)}
            onNew={() => { setTab('workshop'); setUiState({ status: 'empty' }) }}
          />
        )}
      </Chrome>

      {deletingId && (
        <DeleteModal
          imageId={deletingId}
          images={images ?? []}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingId(null)}
        />
      )}
    </div>
  )
}
