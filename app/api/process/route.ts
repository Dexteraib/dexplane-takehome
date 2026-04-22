import { NextRequest } from 'next/server'
import { cookies } from 'next/headers'
import sharp from 'sharp'
import { createServerClient } from '@/app/lib/supabase'
import { removeBackground } from '@/app/lib/remove-bg'
import type { ImageRecord, ProcessEvent } from '@/app/lib/types'

export const runtime = 'nodejs'
export const maxDuration = 60

export async function POST(request: NextRequest) {
  const origin = new URL(request.url).origin
  const sessionId = (await cookies()).get('sid')?.value ?? 'anonymous'
  const encoder = new TextEncoder()

  const send = (ctrl: ReadableStreamDefaultController, event: ProcessEvent) => {
    ctrl.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`))
  }

  let file: File | null = null
  try {
    const formData = await request.formData()
    file = formData.get('file') as File | null
  } catch {
    return Response.json({ error: 'Invalid form data' }, { status: 400 })
  }

  if (!file) {
    return Response.json({ error: 'No file provided' }, { status: 400 })
  }

  const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  if (!ACCEPTED.includes(file.type)) {
    return Response.json({ error: 'Unsupported file type.' }, { status: 400 })
  }

  const MAX_BYTES = 12 * 1024 * 1024
  if (file.size > MAX_BYTES) {
    return Response.json({ error: 'File exceeds 12 MB limit.' }, { status: 400 })
  }

  const capturedFile = file

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const imageBuffer = Buffer.from(await capturedFile.arrayBuffer())
        send(controller, { step: 0 })

        const removedBg = await removeBackground(imageBuffer, capturedFile.name)
        send(controller, { step: 1 })

        const flipped = await sharp(removedBg).flop().png().toBuffer()
        send(controller, { step: 2 })

        const supabase = createServerClient()
        const safeName = capturedFile.name
          .replace(/\.[^/.]+$/, '')
          .replace(/[^a-zA-Z0-9._-]/g, '-')
          .replace(/-{2,}/g, '-')
          .replace(/^-|-$/g, '')
          .toLowerCase() || 'image'
        const storagePath = `${Date.now()}-${safeName}.png`

        const { error: uploadErr } = await supabase.storage
          .from('dexplane')
          .upload(storagePath, flipped, { contentType: 'image/png', upsert: false })

        if (uploadErr) throw new Error(uploadErr.message)

        const meta = await sharp(flipped).metadata()

        const { data: row, error: dbErr } = await supabase
          .from('images')
          .insert({
            filename: capturedFile.name,
            storage_path: storagePath,
            session_id: sessionId,
            width: meta.width ?? 0,
            height: meta.height ?? 0,
            bytes: flipped.byteLength,
            format: 'png',
          })
          .select()
          .single()

        if (dbErr) throw new Error(dbErr.message)

        const result: ImageRecord = {
          id: row.id,
          filename: row.filename,
          url: `${origin}/i/${row.id}`,
          storagePath: row.storage_path,
          width: row.width,
          height: row.height,
          bytes: row.bytes,
          format: row.format,
          createdAt: row.created_at,
        }

        send(controller, { step: 3 })
        send(controller, { done: true, result })
        controller.close()
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Processing failed'
        send(controller, { error: msg })
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    },
  })
}
