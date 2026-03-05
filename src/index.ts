import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { authRoutes } from './routes/auth'
import { jobsRoutes } from './routes/jobs'
import { uploadRoutes } from './routes/upload'
import { pagesRoutes } from './routes/pages'
import { adminRoutes } from './routes/admin'

export type Bindings = {
  DB: D1Database
  BUCKET: R2Bucket
  JWT_SECRET: string
}

export type Variables = {
  user: { id: number; username: string; role: string; display_name: string } | null
}

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>()

app.use('*', cors())

// Mount routes
app.route('/api/auth', authRoutes)
app.route('/api/jobs', jobsRoutes)
app.route('/api', uploadRoutes)
app.route('/admin', adminRoutes)
app.route('/', pagesRoutes)

export default app
