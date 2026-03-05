import { Hono } from 'hono'
import { optionalAuth } from '../middleware/auth'
import { renderJobBoard } from '../templates/job-board'
import { renderJobPosting } from '../templates/job-posting'
import type { Bindings, Variables } from '../index'

export const pagesRoutes = new Hono<{ Bindings: Bindings; Variables: Variables }>()

// GET / - Job board listing (public, SSR)
pagesRoutes.get('/', optionalAuth, async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT id, slug, title, subtitle, status, location, contract_type, work_type, sector, super_skills, image_key, created_at
     FROM job_postings WHERE status = 'published' ORDER BY created_at DESC`
  ).all()

  const user = c.get('user')
  const html = renderJobBoard(results || [], user)
  return c.html(html)
})

// GET /jobs/:slug - Individual job posting (public, SSR)
pagesRoutes.get('/jobs/:slug', async (c) => {
  const slug = c.req.param('slug')
  const job = await c.env.DB.prepare(
    'SELECT * FROM job_postings WHERE slug = ? AND status = ?'
  ).bind(slug, 'published').first()

  if (!job) {
    return c.html('<h1>Fiche non trouvee</h1>', 404)
  }

  const html = renderJobPosting(job)
  return c.html(html)
})

// GET /images/:key - Serve from R2 (also accessible via upload routes but needed here for pagesRoutes root)
pagesRoutes.get('/images/:key', async (c) => {
  const key = c.req.param('key')
  const object = await c.env.BUCKET.get(key)

  if (!object) {
    return c.notFound()
  }

  const headers = new Headers()
  headers.set('Content-Type', object.httpMetadata?.contentType || 'image/jpeg')
  headers.set('Cache-Control', 'public, max-age=86400')

  return new Response(object.body, { headers })
})
