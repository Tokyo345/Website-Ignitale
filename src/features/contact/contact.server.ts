// Server only: never imported by a component. Secrets come from Netlify environment variables (PRD 4.6 C).
import { BriefSchema, type Brief } from './schema'
import { budgetOptions, packageOptions, serviceOptions } from '~/config/contact-form.config'

const env = (k: string) => process.env[k]?.trim() || ''

/** Per-IP limit: 5 briefs an hour (PRD US-03). In memory per function instance; move to Netlify Blobs or
 *  Netlify's rate limiting rules for a limit shared across instances. */
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now(), hour = 3_600_000
  const list = (hits.get(ip) || []).filter((t) => now - t < hour)
  list.push(now)
  hits.set(ip, list)
  return list.length > 5
}

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const label = (o: readonly { value: string; label: string }[], v?: string) => o.find((x) => x.value === v)?.label ?? '-'

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = env('TURNSTILE_SECRET_KEY')
  if (!secret) return { ok: false, configured: false }
  if (!token) return { ok: false, configured: true }
  const body = new URLSearchParams({ secret, response: token, remoteip: ip })
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
  const json = (await res.json().catch(() => ({}))) as { success?: boolean }
  return { ok: !!json.success, configured: true }
}

async function sendEmail(b: Brief) {
  const key = env('RESEND_API_KEY'), to = env('CONTACT_TO_EMAIL'), from = env('CONTACT_FROM_EMAIL') || 'Ignitale Brief <brief@ignitale.example>'
  if (!key || !to) return false
  // every value is escaped and shown as text; the reference never becomes a link (PRD 4.6 B)
  const rows: [string, string][] = [
    ['Nama', b.name], ['Email', b.email], ['Brand', b.brand],
    ['Layanan', label(serviceOptions, b.service)], ['Paket', label(packageOptions, b.package)],
    ['Budget', label(budgetOptions, b.budget)], ['Brief', b.brief],
  ]
  const html = `<table>${rows.map(([k, v]) => `<tr><th align="left" valign="top">${k}</th><td style="white-space:pre-wrap">${escape(v)}</td></tr>`).join('')}</table>`
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], reply_to: b.email, subject: `Brief baru: ${b.brand.slice(0, 80)}`, html }),
  })
  return res.ok
}

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

export async function handleBrief(request: Request) {
  // same origin only (CSRF), small bodies only
  const site = request.headers.get('sec-fetch-site')
  const origin = request.headers.get('origin')
  if ((site && !['same-origin', 'none'].includes(site)) || (origin && new URL(origin).host !== new URL(request.url).host)) {
    return json(403, { ok: false, error: 'Permintaan ditolak.' })
  }
  if (Number(request.headers.get('content-length') || 0) > 10_240) return json(413, { ok: false, error: 'Brief terlalu panjang.' })

  const ip = request.headers.get('x-nf-client-connection-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (limited(ip)) return json(429, { ok: false, error: 'Terlalu banyak kiriman. Coba lagi dalam satu jam.' })

  let data: Record<string, string> = {}
  try {
    const form = await request.formData()
    data = Object.fromEntries([...form.entries()].map(([k, v]) => [k, typeof v === 'string' ? v : '']))
  } catch {
    return json(400, { ok: false, error: 'Formulir tidak terbaca.' })
  }
  const parsed = BriefSchema.safeParse(data)
  if (!parsed.success) {
    return json(422, { ok: false, error: 'Periksa lagi isian yang ditandai.', fields: [...new Set(parsed.error.issues.map((i) => String(i.path[0])))] })
  }

  const t = await verifyTurnstile(parsed.data['cf-turnstile-response'], ip)
  if (t.configured && !t.ok) return json(400, { ok: false, error: 'Verifikasi gagal. Muat ulang halaman lalu kirim lagi.' })

  const sent = await sendEmail(parsed.data).catch(() => false)
  if (!sent) {
    console.error('brief: email not sent (RESEND_API_KEY / CONTACT_TO_EMAIL missing, or the API refused)')
    return json(503, { ok: false, error: 'Brief belum terkirim. Coba lagi sebentar lagi.' })
  }
  return json(200, { ok: true })
}
