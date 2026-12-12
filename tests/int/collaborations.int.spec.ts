import { describe, expect, it } from 'vitest'

import { applyAction, type Contact, FILTERS, followUpDue, gmailLink, lastActivity, narrowMatch, needsAnswer, parseAction, template, TEMPLATES, waNumber, whatsappLink } from '@/lib/collaborations'

const now = new Date('2026-12-12T12:00:00.000Z')
const later = new Date('2026-12-18T12:00:00.000Z')
const fresh: Contact = { kind: 'freelancer', status: 'new', language: 'ro', greeting: 'Ana', email: 'ana@example.test', phone: '0712 345 678', emailSubject: 'S', emailBody: 'B', messageBody: 'M' }
const after = (c: Contact, patch: Partial<Contact>): Contact => ({ ...c, ...patch })
const count = (id: string, c: Contact, at = now) => FILTERS.find((f) => f.id === id)!.match(c, at)

describe('collaboration actions', () => {
  it('moves a first email to the history, sets a follow-up and prepares the WhatsApp note', () => {
    const c = after(fresh, applyAction(fresh, { type: 'sent', channel: 'email', subject: 'S', text: 'B' }, now))
    expect(c.status).toBe('contacted')
    expect(c.emailBody).toBeNull()
    expect(c.emailedAt).toBe(now.toISOString())
    expect(c.messageBody).toBe(template('afterEmail', fresh, 'message').text)
    expect(c.history).toEqual([{ kind: 'sent', channel: 'email', subject: 'S', text: 'B', date: now.toISOString() }])
    expect(followUpDue(c, now)).toBe(false)
    expect(followUpDue(c, later)).toBe(true)
  })
  it('asks for one follow-up only', () => {
    const first = after(fresh, applyAction(fresh, { type: 'sent', channel: 'whatsapp', text: 'M' }, now))
    expect(first.messageBody).toBeNull()
    expect(first.emailBody).toBe('B')
    const second = after(first, applyAction(first, { type: 'sent', channel: 'whatsapp', text: 'again' }, later))
    expect(second.followUpOn).toBeNull()
    expect(second.history).toHaveLength(2)
  })
  it('tracks replies, answers and agreement', () => {
    const sent = after(fresh, applyAction(fresh, { type: 'sent', channel: 'email', text: 'B' }, now))
    const yes = after(sent, applyAction(sent, { type: 'reply', channel: 'email', text: 'Da', outcome: 'agreed' }, later))
    expect([count('responded', yes), count('agreed', yes), count('waiting', yes), needsAnswer(yes)]).toEqual([true, true, false, true])
    expect(yes.followUpOn).toBeNull()
    const noted = after(yes, applyAction(yes, { type: 'note', text: 'n' }, new Date('2026-12-19T12:00:00Z')))
    expect(needsAnswer(noted)).toBe(true)
    const answered = after(noted, applyAction(noted, { type: 'sent', channel: 'email', text: 'Super' }, new Date('2026-12-20T12:00:00Z')))
    expect(needsAnswer(answered)).toBe(false)
    expect(answered.status).toBe('agreed')
    expect(applyAction(answered, { type: 'reply', channel: 'call', text: 'ok', outcome: 'replied' }).status).toBe('agreed')
  })
  it('stops reminders for people who said no', () => {
    const sent = after(fresh, applyAction(fresh, { type: 'sent', channel: 'email', text: 'B' }, now))
    const no = after(sent, applyAction(sent, { type: 'status', status: 'declined' }, now))
    expect([followUpDue(no, later), needsAnswer(no), count('declined', no)]).toEqual([false, false, true])
  })
  it('rejects broken requests', () => {
    expect(parseAction(null)).toBeNull()
    expect(parseAction({ type: 'sent', channel: 'email', text: '  ' })).toBeNull()
    expect(parseAction({ type: 'sent', channel: 'fax', text: 'x' })).toBeNull()
    expect(parseAction({ type: 'status', status: 'boss' })).toBeNull()
    expect(parseAction({ type: 'reply', channel: 'call', outcome: 'agreed', text: ' da ' })).toEqual({ type: 'reply', channel: 'call', outcome: 'agreed', text: 'da' })
  })
})

describe('filters', () => {
  const person = { kind: 'freelancer', craft: 'both', area: 'Chitila, Ilfov', priority: 'a', email: null, phone: '0712345678', studioType: null } as const
  const studio = { ...person, kind: 'studio', craft: 'video', area: 'Bucharest', studioType: 'Wedding + corporate video', phone: null } as const
  it('combines filters, and ignores studio-only ones for people', () => {
    expect(narrowMatch(person, {})).toBe(true)
    expect(narrowMatch(person, { craft: 'photo', area: 'ilfov', reach: 'phone', priority: 'a' })).toBe(true)
    expect(narrowMatch(person, { craft: 'photo', area: 'bucharest' })).toBe(false)
    expect(narrowMatch(person, { type: 'wedding' })).toBe(true)
    expect([narrowMatch(studio, { type: 'wedding' }), narrowMatch(studio, { type: 'corporate' }), narrowMatch(studio, { type: 'other' })]).toEqual([true, true, false])
    expect([narrowMatch(studio, { craft: 'photo' }), narrowMatch(studio, { reach: 'none' })]).toEqual([false, true])
  })
  it('finds the last activity', () => {
    expect(lastActivity({ history: [] })).toBe('')
    expect(lastActivity({ history: [{ kind: 'reply', date: '2026-12-13' }, { kind: 'sent', date: '2026-12-12' }] })).toBe('2026-12-13')
  })
})

describe('links and ready texts', () => {
  it('normalises phone numbers', () => {
    for (const p of ['0712 345 678', '+40 712 345 678', '0040712345678', '40712345678']) expect(waNumber(p)).toBe('40712345678')
    expect(waNumber('')).toBe('')
    expect(waNumber('123')).toBe('')
    expect(waNumber('+44 7700 900123')).toBe('447700900123')
  })
  it('keeps line breaks and diacritics in the links', () => {
    const text = 'Bună, știi?\n\nA & B'
    expect(new URL(whatsappLink('0712345678', text)).searchParams.get('text')).toBe(text)
    expect(new URL(gmailLink('a@example.test', 'Ș & ț', text)).searchParams.get('body')).toBe(text)
  })
  it('has no blanks to fill in and no prices', () => {
    for (const kind of ['freelancer', 'studio'] as const)
      for (const language of ['ro', 'en'] as const)
        for (const greeting of ['Ana', null])
          for (const { id } of TEMPLATES) {
            const t = template(id, { kind, language, greeting }, 'email')
            expect(t.text).not.toMatch(/\[|undefined|null|€/)
            expect(t.text).toContain('lumenza.ro')
          }
  })
})
