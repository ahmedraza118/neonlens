import { beforeEach, describe, expect, it, vi } from 'vitest'

const createLead = vi.fn(async () => ({ id: 1 }))
vi.mock('@/lib/leads', () => ({ createLead: (...args: unknown[]) => createLead(...(args as [])) }))
vi.mock('@/lib/queries', () => ({
  getServices: vi.fn(async () => [{ slug: 'bucharest-photoshoot', title: 'Bucharest Photoshoot', packages: [{ id: 'p2', name: 'City walk', hours: 2 }] }]),
}))
vi.mock('server-only', () => ({}))
vi.mock('next/headers', () => ({ headers: async () => new Headers({ 'x-forwarded-for': `10.0.0.${Math.floor(Math.random() * 250)}` }) }))

const { requestBooking } = await import('@/actions/booking-request')
const { getDictionary } = await import('@/i18n/dictionaries')
const en = getDictionary('en')

const form = (fields: Record<string, string>) => {
  const fd = new FormData()
  const base = { lang: 'en', startedAt: String(Date.now() - 10_000), name: 'Ana Pop', email: 'ana@example.com', phone: '+40712345678', terms: 'on' }
  for (const [k, v] of Object.entries({ ...base, ...fields })) fd.set(k, v)
  return fd
}
const initial = { ok: false, message: '' }

describe('booking request (no prices)', () => {
  beforeEach(() => createLead.mockClear())

  it('saves a flexible request without a date as a booking lead', async () => {
    const res = await requestBooking(initial, form({ notes: 'Engagement photos at sunset' }))
    expect(res.ok).toBe(true)
    expect(createLead).toHaveBeenCalledOnce()
    const [lead] = createLead.mock.calls[0] as unknown as [Record<string, unknown>]
    expect(lead).toMatchObject({ source: 'booking', sourcePage: '/book', phone: '+40712345678', email: 'ana@example.com' })
    expect(lead.message).toBe(`${en.book.date}: ${en.book.flexibleShort}\n\nEngagement photos at sunset`)
    expect(String(lead.message)).not.toMatch(/€|\d+\s?%/)
  })

  it('uses CMS names for the service and package, and keeps the chosen date', async () => {
    await requestBooking(initial, form({ service: 'bucharest-photoshoot', packageId: 'p2', date: '2027-05-14' }))
    const [lead] = createLead.mock.calls[0] as unknown as [Record<string, unknown>]
    expect(lead.service).toBe('Bucharest Photoshoot — City walk')
    expect(lead.eventDate).toBe('2027-05-14')
    expect(String(lead.message)).toContain('2027-05-14')
  })

  it('passes on a budget only when the client writes one', async () => {
    await requestBooking(initial, form({ budget: 'around 400 euro' }))
    await requestBooking(initial, form({}))
    const leads = (createLead.mock.calls as unknown as [Record<string, unknown>][]).map(([lead]) => lead)
    expect(leads[0].budget).toBe('around 400 euro')
    expect(leads[1].budget).toBeUndefined()
  })

  it('requires a phone number and an email', async () => {
    const res = await requestBooking(initial, form({ phone: '', email: 'not-an-email' }))
    expect(res.ok).toBe(false)
    expect(res.errors?.phone).toBe(en.actions.phoneRequired)
    expect(res.errors?.email).toBeTruthy()
    expect(res.values?.name).toBe('Ana Pop')
    expect(createLead).not.toHaveBeenCalled()
  })

  it('rejects submissions faster than a human and silently drops honeypot hits', async () => {
    const quick = await requestBooking(initial, form({ startedAt: String(Date.now()) }))
    expect(quick.ok).toBe(false)
    const bot = await requestBooking(initial, form({ company_website: 'spam.example' }))
    expect(bot).toMatchObject({ ok: true, spam: true })
    expect(createLead).not.toHaveBeenCalled()
  })
})
