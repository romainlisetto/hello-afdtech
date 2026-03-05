import { Hono } from 'hono'
import { requireAuth } from '../middleware/auth'
import { renderLogin } from '../templates/login'
import { renderDashboard } from '../templates/dashboard'
import { renderEditor } from '../templates/editor'
import type { Bindings, Variables } from '../index'

export const adminRoutes = new Hono<{ Bindings: Bindings; Variables: Variables }>()

// GET /admin/login
adminRoutes.get('/login', (c) => {
  return c.html(renderLogin())
})

// GET /admin/dashboard
adminRoutes.get('/dashboard', requireAuth, async (c) => {
  const user = c.get('user')!
  const { results } = await c.env.DB.prepare(
    'SELECT id, slug, title, status, location, contract_type, sector, created_at, updated_at FROM job_postings WHERE created_by = ? ORDER BY updated_at DESC'
  ).bind(user.id).all()

  return c.html(renderDashboard(user, results || []))
})

// GET /admin/new
adminRoutes.get('/new', requireAuth, (c) => {
  const user = c.get('user')!
  return c.html(renderEditor(user, null))
})

// GET /admin/edit/:id
adminRoutes.get('/edit/:id', requireAuth, async (c) => {
  const id = c.req.param('id')
  const user = c.get('user')!

  const job = await c.env.DB.prepare('SELECT * FROM job_postings WHERE id = ?').bind(id).first()
  if (!job) {
    return c.html('<h1>Fiche non trouvee</h1>', 404)
  }

  // Check ownership
  if ((job as any).created_by !== user.id && user.role !== 'admin') {
    return c.redirect('/admin/dashboard')
  }

  return c.html(renderEditor(user, job))
})
