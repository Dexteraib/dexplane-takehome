import { cookies } from 'next/headers'
import { createServerClient } from '@/app/lib/supabase'

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const sessionId = (await cookies()).get('sid')?.value

  if (!sessionId) {
    return Response.json({ error: 'No session' }, { status: 401 })
  }

  const supabase = createServerClient()

  const { data: row, error: fetchErr } = await supabase
    .from('images')
    .select('storage_path')
    .eq('id', id)
    .eq('session_id', sessionId)
    .single()

  if (fetchErr || !row) {
    return Response.json({ error: 'Image not found' }, { status: 404 })
  }

  const { error: storageErr } = await supabase.storage
    .from('dexplane')
    .remove([row.storage_path])

  if (storageErr) {
    return Response.json({ error: storageErr.message }, { status: 500 })
  }

  const { error: dbErr } = await supabase
    .from('images')
    .delete()
    .eq('id', id)
    .eq('session_id', sessionId)

  if (dbErr) {
    return Response.json({ error: dbErr.message }, { status: 500 })
  }

  return Response.json({ success: true })
}
