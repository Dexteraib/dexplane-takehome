import { NextRequest } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@/app/lib/supabase'
import type { ImageRecord } from '@/app/lib/types'

export async function GET(request: NextRequest) {
  const origin = new URL(request.url).origin
  const sessionId = (await cookies()).get('sid')?.value

  if (!sessionId) return Response.json([])

  const supabase = createServerClient()

  const { data, error } = await supabase
    .from('images')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: false })

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  const images: ImageRecord[] = (data ?? []).map((row) => ({
    id: row.id,
    filename: row.filename,
    url: `${origin}/i/${row.id}`,
    storagePath: row.storage_path,
    width: row.width,
    height: row.height,
    bytes: row.bytes,
    format: row.format,
    createdAt: row.created_at,
  }))

  return Response.json(images)
}
