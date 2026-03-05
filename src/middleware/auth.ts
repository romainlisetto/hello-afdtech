import { Context, Next } from 'hono'
import { getCookie } from 'hono/cookie'
import { verify } from 'hono/jwt'
import type { Bindings, Variables } from '../index'

// Middleware: set user from JWT if present (non-blocking)
export async function optionalAuth(c: Context<{ Bindings: Bindings; Variables: Variables }>, next: Next) {
  const token = getCookie(c, 'token')
  if (token) {
    try {
      const payload = await verify(token, c.env.JWT_SECRET, 'HS256') as {
        id: number; username: string; role: string; display_name: string
      }
      c.set('user', payload)
    } catch {
      c.set('user', null)
    }
  } else {
    c.set('user', null)
  }
  await next()
}

// Middleware: require authentication (blocking)
export async function requireAuth(c: Context<{ Bindings: Bindings; Variables: Variables }>, next: Next) {
  const token = getCookie(c, 'token')
  if (!token) {
    // API routes return 401, page routes redirect to login
    if (c.req.path.startsWith('/api/')) {
      return c.json({ error: 'Non autorise' }, 401)
    }
    return c.redirect('/admin/login')
  }
  try {
    const payload = await verify(token, c.env.JWT_SECRET, 'HS256') as {
      id: number; username: string; role: string; display_name: string
    }
    c.set('user', payload)
  } catch {
    if (c.req.path.startsWith('/api/')) {
      return c.json({ error: 'Token invalide' }, 401)
    }
    return c.redirect('/admin/login')
  }
  await next()
}

// Middleware: require admin role
export async function requireAdmin(c: Context<{ Bindings: Bindings; Variables: Variables }>, next: Next) {
  const user = c.get('user')
  if (!user || user.role !== 'admin') {
    return c.json({ error: 'Acces refuse' }, 403)
  }
  await next()
}

// Password hashing with PBKDF2
export async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  )
  const hash = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: encoder.encode(salt),
      iterations: 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    256
  )
  return btoa(String.fromCharCode(...new Uint8Array(hash)))
}

export function generateSalt(): string {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return btoa(String.fromCharCode(...array))
}
