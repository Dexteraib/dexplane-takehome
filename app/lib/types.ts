export interface ImageRecord {
  id: string
  filename: string
  url: string
  storagePath: string
  width: number
  height: number
  bytes: number
  format: string
  createdAt: string
}

export type ProcessStep = 0 | 1 | 2 | 3

export type ProcessEvent =
  | { step: ProcessStep }
  | { done: true; result: ImageRecord }
  | { error: string; detail?: string }

export type UIState =
  | { status: 'empty' }
  | { status: 'uploading'; file: File; originalDataUrl: string }
  | { status: 'processing'; file: File; originalDataUrl: string; step: ProcessStep; startedAt: number }
  | { status: 'result'; image: ImageRecord; originalDataUrl: string }
  | { status: 'compare'; image: ImageRecord; originalDataUrl: string }
  | { status: 'error'; message: string; detail?: string }

export type AppTab = 'workshop' | 'library'
