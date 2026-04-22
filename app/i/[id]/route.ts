import { NextRequest } from 'next/server'
import { createServerClient } from '@/app/lib/supabase'

const SIGNED_URL_TTL = 3600

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const dl = new URL(request.url).searchParams.has('dl')

  const supabase = createServerClient()

  const { data: row, error } = await supabase
    .from('images')
    .select('storage_path, filename')
    .eq('id', id)
    .single()

  if (error || !row) {
    return new Response('Image not found', { status: 404 })
  }

  const { data, error: signErr } = await supabase.storage
    .from('dexplane')
    .createSignedUrl(row.storage_path, SIGNED_URL_TTL, {
      download: dl ? row.filename : false,
    })

  if (signErr || !data) {
    return new Response('Could not generate image URL', { status: 500 })
  }

  return Response.redirect(data.signedUrl, 302)
}
