export async function removeBackground(imageBuffer: Buffer, filename: string): Promise<Buffer> {
  const body = new FormData()
  body.append('image_file', new Blob([imageBuffer.buffer as ArrayBuffer]), filename)
  body.append('size', 'auto')

  const response = await fetch('https://api.remove.bg/v1.0/removebg', {
    method: 'POST',
    headers: { 'X-Api-Key': process.env.REMOVE_BG_API_KEY! },
    body,
  })

  if (!response.ok) {
    let message = 'Background removal failed.'
    try {
      const json = await response.json()
      const code = json?.errors?.[0]?.code
      if (code === 'unknown_foreground') {
        message = 'No clear subject found in this image. Try a photo with a distinct foreground.'
      } else if (code === 'invalid_api_key') {
        message = 'Invalid remove.bg API key.'
      } else if (json?.errors?.[0]?.title) {
        message = json.errors[0].title
      }
    } catch { /* use default */ }
    throw new Error(message)
  }

  return Buffer.from(await response.arrayBuffer())
}
