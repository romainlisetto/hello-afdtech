import { Hono } from 'hono'
import { requireAuth } from '../middleware/auth'
import type { Bindings, Variables } from '../index'

export const jobsRoutes = new Hono<{ Bindings: Bindings; Variables: Variables }>()

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// GET /api/jobs - List published jobs (public)
jobsRoutes.get('/', async (c) => {
  const status = c.req.query('status')
  const createdBy = c.req.query('created_by')

  let query = 'SELECT id, slug, title, subtitle, status, location, contract_type, work_type, sector, super_skills, image_key, created_at FROM job_postings'
  const conditions: string[] = []
  const params: (string | number)[] = []

  if (status === 'all' && createdBy) {
    // Admin viewing their own jobs (all statuses)
    conditions.push('created_by = ?')
    params.push(Number(createdBy))
  } else {
    // Public: only published
    conditions.push("status = 'published'")
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ')
  }
  query += ' ORDER BY created_at DESC'

  const { results } = await c.env.DB.prepare(query).bind(...params).all()
  return c.json({ jobs: results })
})

// POST /api/jobs - Create job
jobsRoutes.post('/', requireAuth, async (c) => {
  const user = c.get('user')!
  const body = await c.req.json()

  let slug = slugify(body.title || 'poste')
  // Ensure unique slug
  const existing = await c.env.DB.prepare('SELECT id FROM job_postings WHERE slug = ?').bind(slug).first()
  if (existing) {
    slug = slug + '-' + Date.now().toString(36)
  }

  const result = await c.env.DB.prepare(`
    INSERT INTO job_postings (slug, title, subtitle, description, status, location, contract_type, work_type, sector, missions, super_skills, skills, profile, perks, image_key, contact_email, reference, created_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    slug,
    body.title || '',
    body.subtitle || null,
    body.description || null,
    body.status || 'draft',
    body.location || null,
    body.contract_type || null,
    body.work_type || null,
    body.sector || null,
    body.missions ? JSON.stringify(body.missions) : null,
    body.super_skills ? JSON.stringify(body.super_skills) : null,
    body.skills ? JSON.stringify(body.skills) : null,
    body.profile ? JSON.stringify(body.profile) : null,
    body.perks ? JSON.stringify(body.perks) : null,
    body.image_key || null,
    body.contact_email || null,
    body.reference || null,
    user.id
  ).run()

  return c.json({ success: true, id: result.meta.last_row_id, slug }, 201)
})

// GET /api/jobs/:id - Get job details
jobsRoutes.get('/:id', async (c) => {
  const id = c.req.param('id')
  const job = await c.env.DB.prepare('SELECT * FROM job_postings WHERE id = ?').bind(id).first()

  if (!job) {
    return c.json({ error: 'Fiche non trouvee' }, 404)
  }

  return c.json({ job })
})

// PUT /api/jobs/:id - Update job
jobsRoutes.put('/:id', requireAuth, async (c) => {
  const id = c.req.param('id')
  const user = c.get('user')!
  const body = await c.req.json()

  // Check ownership (admins can edit any)
  const existing = await c.env.DB.prepare('SELECT created_by FROM job_postings WHERE id = ?').bind(id).first<{ created_by: number }>()
  if (!existing) {
    return c.json({ error: 'Fiche non trouvee' }, 404)
  }
  if (existing.created_by !== user.id && user.role !== 'admin') {
    return c.json({ error: 'Acces refuse' }, 403)
  }

  await c.env.DB.prepare(`
    UPDATE job_postings SET
      title = ?, subtitle = ?, description = ?, status = ?,
      location = ?, contract_type = ?, work_type = ?, sector = ?,
      missions = ?, super_skills = ?, skills = ?, profile = ?, perks = ?,
      image_key = ?, contact_email = ?, reference = ?,
      updated_at = datetime('now')
    WHERE id = ?
  `).bind(
    body.title || '',
    body.subtitle || null,
    body.description || null,
    body.status || 'draft',
    body.location || null,
    body.contract_type || null,
    body.work_type || null,
    body.sector || null,
    body.missions ? JSON.stringify(body.missions) : null,
    body.super_skills ? JSON.stringify(body.super_skills) : null,
    body.skills ? JSON.stringify(body.skills) : null,
    body.profile ? JSON.stringify(body.profile) : null,
    body.perks ? JSON.stringify(body.perks) : null,
    body.image_key || null,
    body.contact_email || null,
    body.reference || null,
    id
  ).run()

  return c.json({ success: true })
})

// DELETE /api/jobs/:id - Delete job
jobsRoutes.delete('/:id', requireAuth, async (c) => {
  const id = c.req.param('id')
  const user = c.get('user')!

  const existing = await c.env.DB.prepare('SELECT created_by, image_key FROM job_postings WHERE id = ?').bind(id).first<{ created_by: number; image_key: string | null }>()
  if (!existing) {
    return c.json({ error: 'Fiche non trouvee' }, 404)
  }
  if (existing.created_by !== user.id && user.role !== 'admin') {
    return c.json({ error: 'Acces refuse' }, 403)
  }

  // Delete image from R2 if exists
  if (existing.image_key) {
    await c.env.BUCKET.delete(existing.image_key)
  }

  await c.env.DB.prepare('DELETE FROM job_postings WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})
