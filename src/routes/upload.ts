import { Hono } from 'hono'
import { requireAuth } from '../middleware/auth'
import type { Bindings, Variables } from '../index'

export const uploadRoutes = new Hono<{ Bindings: Bindings; Variables: Variables }>()

// POST /api/upload - Upload image to R2
uploadRoutes.post('/upload', requireAuth, async (c) => {
  const formData = await c.req.formData()
  const file = formData.get('file') as File | null

  if (!file) {
    return c.json({ error: 'Aucun fichier fourni' }, 400)
  }

  // Validate file type
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  if (!allowed.includes(file.type)) {
    return c.json({ error: 'Format non supporte. Utilisez JPEG, PNG, WebP ou GIF.' }, 400)
  }

  // Limit to 5MB
  if (file.size > 5 * 1024 * 1024) {
    return c.json({ error: 'Fichier trop volumineux (max 5 Mo)' }, 400)
  }

  const ext = file.type.split('/')[1].replace('jpeg', 'jpg')
  const key = `${crypto.randomUUID()}.${ext}`

  await c.env.BUCKET.put(key, file.stream(), {
    httpMetadata: { contentType: file.type }
  })

  return c.json({ success: true, key })
})

// GET /images/:key - Serve image from R2
uploadRoutes.get('/images/:key', async (c) => {
  const key = c.req.param('key')
  const object = await c.env.BUCKET.get(key)

  if (!object) {
    return c.json({ error: 'Image non trouvee' }, 404)
  }

  const headers = new Headers()
  headers.set('Content-Type', object.httpMetadata?.contentType || 'image/jpeg')
  headers.set('Cache-Control', 'public, max-age=86400')

  return new Response(object.body, { headers })
})
