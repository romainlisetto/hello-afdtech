import { Hono } from 'hono'
import { setCookie, deleteCookie } from 'hono/cookie'
import { sign } from 'hono/jwt'
import { hashPassword, generateSalt, requireAuth, requireAdmin } from '../middleware/auth'
import type { Bindings, Variables } from '../index'

export const authRoutes = new Hono<{ Bindings: Bindings; Variables: Variables }>()

// POST /api/auth/login
authRoutes.post('/login', async (c) => {
  const { username, password } = await c.req.json<{ username: string; password: string }>()

  if (!username || !password) {
    return c.json({ error: 'Identifiants requis' }, 400)
  }

  const user = await c.env.DB.prepare(
    'SELECT id, username, password_hash, salt, display_name, role FROM users WHERE username = ?'
  ).bind(username).first<{
    id: number; username: string; password_hash: string; salt: string; display_name: string; role: string
  }>()

  if (!user) {
    return c.json({ error: 'Identifiants invalides' }, 401)
  }

  const hash = await hashPassword(password, user.salt)
  if (hash !== user.password_hash) {
    return c.json({ error: 'Identifiants invalides' }, 401)
  }

  const token = await sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
      display_name: user.display_name,
      exp: Math.floor(Date.now() / 1000) + 86400 // 24h
    },
    c.env.JWT_SECRET
  )

  setCookie(c, 'token', token, {
    path: '/',
    httpOnly: true,
    secure: true,
    sameSite: 'Strict',
    maxAge: 86400
  })

  return c.json({ success: true, user: { id: user.id, username: user.username, display_name: user.display_name, role: user.role } })
})

// POST /api/auth/logout
authRoutes.post('/logout', (c) => {
  deleteCookie(c, 'token', { path: '/' })
  return c.json({ success: true })
})

// GET /api/auth/me
authRoutes.get('/me', requireAuth, (c) => {
  return c.json({ user: c.get('user') })
})

// POST /api/auth/setup - One-time admin setup
authRoutes.post('/setup', async (c) => {
  // Check if any users exist
  const count = await c.env.DB.prepare('SELECT COUNT(*) as count FROM users').first<{ count: number }>()
  if (count && count.count > 0) {
    return c.json({ error: 'Setup deja effectue' }, 400)
  }

  const { username, password, display_name } = await c.req.json<{
    username: string; password: string; display_name: string
  }>()

  if (!username || !password || !display_name) {
    return c.json({ error: 'Tous les champs sont requis' }, 400)
  }

  const salt = generateSalt()
  const hash = await hashPassword(password, salt)

  await c.env.DB.prepare(
    'INSERT INTO users (username, password_hash, salt, display_name, role) VALUES (?, ?, ?, ?, ?)'
  ).bind(username, hash, salt, display_name, 'admin').run()

  return c.json({ success: true, message: 'Compte admin cree' })
})

// POST /api/users - Create user (admin only)
authRoutes.post('/users', requireAuth, requireAdmin, async (c) => {
  const { username, password, display_name, role } = await c.req.json<{
    username: string; password: string; display_name: string; role?: string
  }>()

  if (!username || !password || !display_name) {
    return c.json({ error: 'Tous les champs sont requis' }, 400)
  }

  const userRole = role === 'admin' ? 'admin' : 'editor'
  const salt = generateSalt()
  const hash = await hashPassword(password, salt)

  try {
    await c.env.DB.prepare(
      'INSERT INTO users (username, password_hash, salt, display_name, role) VALUES (?, ?, ?, ?, ?)'
    ).bind(username, hash, salt, display_name, userRole).run()
    return c.json({ success: true })
  } catch {
    return c.json({ error: "Nom d'utilisateur deja pris" }, 409)
  }
})
