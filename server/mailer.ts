import nodemailer from 'nodemailer'
import type { ContactMessage } from './contact.ts'

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env

/** True when every SMTP setting in .env is filled in. */
export const mailConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS && CONTACT_TO)

const port = Number(SMTP_PORT) || 587

const transport = mailConfigured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null

/** Emails a contact message to CONTACT_TO. Returns false, without sending, when SMTP is not configured. */
export async function sendContactMail(msg: ContactMessage): Promise<boolean> {
  if (!transport) return false
  await transport.sendMail({
    from: { name: 'Shrey Air · Website', address: SMTP_USER ?? '' },
    to: CONTACT_TO,
    replyTo: { name: msg.name, address: msg.email },
    subject: `✈ New check-in from ${msg.name}`,
    text: `${msg.message}\n\n— ${msg.name} <${msg.email}>\nReceived ${msg.receivedAt}`,
  })
  return true
}
