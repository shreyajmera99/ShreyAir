import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { contactRouter } from './contact.ts'
import { mailConfigured } from './mailer.ts'
import { securityHeaders } from './security.ts'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const PORT = Number(process.env.PORT) || 3001

const app = express()
app.disable('x-powered-by')

// Behind a proxy or host (Render, Railway, Nginx…), set TRUST_PROXY=1 so rate limits see the real visitor IP.
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY)

app.use(securityHeaders)

// ── API ──
app.use('/api', express.json({ limit: '10kb' }))
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, status: 'ON TIME' })
})
app.use('/api/contact', contactRouter)
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// ── React app (after `npm run build`) ──
if (existsSync(dist)) {
  app.use(
    express.static(dist, {
      setHeaders(res, filePath) {
        // Vite fingerprints files in /assets, so they can be cached forever.
        const cache = filePath.includes(`${path.sep}assets${path.sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache'
        res.setHeader('Cache-Control', cache)
      },
    }),
  )
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(dist, 'index.html'))
  })
}

// Bad JSON, oversized bodies and anything unexpected end here, without leaking details.
app.use((err: Error & { status?: number; type?: string }, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status && err.status >= 400 && err.status < 500 ? err.status : 500
  if (status === 500) console.error(err)
  res.status(status).json({ error: status === 413 ? 'Message is too large.' : status === 500 ? 'Something went wrong.' : 'Bad request.' })
})

app.listen(PORT, () => {
  console.log(`✈  Shrey Air API ready on http://localhost:${PORT}`)
  console.log(existsSync(dist) ? '   Serving the built site from /dist' : '   No /dist yet: run "npm run build" to serve the site from here')
  console.log(mailConfigured ? '   Contact messages are emailed and saved' : '   SMTP not set: contact messages are only saved to server/data/messages.jsonl')
})
