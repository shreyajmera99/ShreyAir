import type { NextFunction, Request, Response } from 'express'

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  // React sets inline style attributes for the animations; Google Fonts serves the stylesheet.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

/** A small set of standard security headers on every response. */
export function securityHeaders(_req: Request, res: Response, next: NextFunction) {
  res.setHeader('Content-Security-Policy', CSP)
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  next()
}

/** Allows `limit` requests per visitor IP in each `windowMs`. Kept in memory, so it resets on restart. */
export function rateLimit(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>()

  setInterval(() => {
    const cutoff = Date.now() - windowMs
    for (const [ip, times] of hits) {
      const recent = times.filter((t) => t > cutoff)
      if (recent.length) hits.set(ip, recent)
      else hits.delete(ip)
    }
  }, windowMs).unref()

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip ?? 'unknown'
    const now = Date.now()
    const recent = (hits.get(ip) ?? []).filter((t) => t > now - windowMs)
    if (recent.length >= limit) {
      res.setHeader('Retry-After', String(Math.ceil(windowMs / 1000)))
      res.status(429).json({ error: 'Too many messages. Please try again a little later.' })
      return
    }
    recent.push(now)
    hits.set(ip, recent)
    next()
  }
}
