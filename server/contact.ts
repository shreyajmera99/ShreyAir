import express from 'express'
import { appendFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { sendContactMail } from './mailer.ts'
import { rateLimit } from './security.ts'

export interface ContactMessage {
  name: string
  email: string
  message: string
  receivedAt: string
}

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data')
const inbox = path.join(dataDir, 'messages.jsonl')

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** True if the text has control characters other than tab and line breaks. */
function hasControl(text: string): boolean {
  for (const ch of text) {
    const c = ch.charCodeAt(0)
    if ((c < 32 && c !== 9 && c !== 10 && c !== 13) || c === 127) return true
  }
  return false
}

type Result = { ok: true; value: Omit<ContactMessage, 'receivedAt'> } | { ok: false; error: string }

function validate(body: unknown): Result {
  const b = (body ?? {}) as Record<string, unknown>
  const name = typeof b.name === 'string' ? b.name.trim() : ''
  const email = typeof b.email === 'string' ? b.email.trim() : ''
  const message = typeof b.message === 'string' ? b.message.trim() : ''

  if (name.length < 1 || name.length > 80 || hasControl(name) || /[\r\n]/.test(name)) {
    return { ok: false, error: 'Please enter your name (up to 80 characters).' }
  }
  if (email.length > 254 || !EMAIL.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }
  if (message.length < 10 || message.length > 2000 || hasControl(message)) {
    return { ok: false, error: 'Your message should be 10 to 2000 characters.' }
  }
  return { ok: true, value: { name, email, message } }
}

export const contactRouter = express.Router()

contactRouter.post('/', rateLimit(5, 15 * 60 * 1000), async (req, res) => {
  // Hidden "website" field: people never see it, bots fill it in. Pretend it worked and drop it.
  const trap = (req.body as Record<string, unknown> | undefined)?.website
  if (typeof trap === 'string' && trap.trim() !== '') {
    res.status(201).json({ ok: true })
    return
  }

  const result = validate(req.body)
  if (!result.ok) {
    res.status(400).json({ error: result.error })
    return
  }

  const msg: ContactMessage = { ...result.value, receivedAt: new Date().toISOString() }

  // Every message is saved first, so nothing is lost if email delivery fails.
  let saved = false
  try {
    await mkdir(dataDir, { recursive: true })
    await appendFile(inbox, JSON.stringify(msg) + '\n', 'utf8')
    saved = true
  } catch (err) {
    console.error('Could not save contact message:', err)
  }

  let mailed = false
  try {
    mailed = await sendContactMail(msg)
  } catch (err) {
    console.error('Could not email contact message:', err)
  }

  if (!saved && !mailed) {
    res.status(500).json({ error: 'Your message could not be delivered. Please email instead.' })
    return
  }
  res.status(201).json({ ok: true })
})
