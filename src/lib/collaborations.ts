/**
 * Collaborations (Admin → Collaborations): photographers, videographers and studios the owner wants
 * to work with. Pure helpers shared by the collection, its endpoint and the admin board.
 * No contact details belong in this file or anywhere else in git.
 */
import type { Collaborator } from '@/payload-types'

export const STATUSES = [
  { value: 'new', label: 'Not contacted yet' },
  { value: 'contacted', label: 'Contacted, waiting for reply' },
  { value: 'replied', label: 'Replied, still talking' },
  { value: 'agreed', label: 'Agreed: open to work with us' },
  { value: 'partner', label: 'Partner: already worked together' },
  { value: 'declined', label: 'Not interested' },
] as const
export type Status = (typeof STATUSES)[number]['value']

export const CHANNELS = [
  { value: 'email', label: 'Email' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'other', label: 'Instagram / profile message' },
  { value: 'call', label: 'Phone call' },
] as const
export type Channel = (typeof CHANNELS)[number]['value']

export const CRAFTS = [
  { value: 'photo', label: 'Photographer' },
  { value: 'video', label: 'Videographer' },
  { value: 'both', label: 'Photo + video' },
] as const

export type HistoryEntry = { kind: 'sent' | 'reply' | 'note'; channel?: Channel | null; date: string; subject?: string | null; text?: string | null; id?: string | null }

/** The part of a collaborator the rules below need. */
export type Contact = Pick<
  Collaborator,
  'kind' | 'status' | 'language' | 'greeting' | 'email' | 'phone' | 'emailSubject' | 'emailBody' | 'messageBody' | 'emailedAt' | 'messagedAt' | 'repliedAt' | 'followUpOn' | 'nextStep'
> & { history?: HistoryEntry[] | null }

export type Action =
  | { type: 'sent'; channel: 'email' | 'whatsapp' | 'other'; subject?: string; text: string }
  | { type: 'reply'; channel: Channel; text: string; outcome: 'replied' | 'agreed' | 'declined' }
  | { type: 'note'; text: string }
  | { type: 'status'; status: Status }

/** Days to wait for an answer before the one polite follow-up. */
export const FOLLOW_UP_DAYS = 5

const SIGNATURE = 'Lumenza\n0757 097 435 | lumenza.ro'

/** Ready texts for anybody on the list, including people added later. */
export const TEMPLATES = [
  { id: 'first', label: 'First message' },
  { id: 'afterEmail', label: 'I already emailed you' },
  { id: 'followUp', label: 'Follow-up (send once)' },
  { id: 'answer', label: 'Answer: let’s talk' },
] as const
export type TemplateId = (typeof TEMPLATES)[number]['id']

export function template(id: TemplateId, c: Pick<Contact, 'kind' | 'language' | 'greeting'>, channel: 'email' | 'message'): { subject: string; text: string } {
  const name = c.greeting?.trim()
  const sign = (text: string) => (channel === 'email' ? `${text}\n\n${SIGNATURE}` : text)

  if (c.language === 'en') {
    const hi = `Hi${name ? ` ${name}` : ''}!`
    const texts: Record<TemplateId, [string, string]> = {
      first: [
        'Working together on events in Bucharest',
        `${hi} I'm writing from Lumenza, a photo and video studio in Bucharest (lumenza.ro).\n\nI'm looking for people to work with on bigger events that I can't cover alone. When one comes in, I'd ask if you're free, we'd agree the fee and what you deliver first, and then do it together. You keep your own clients.\n\nCould we talk for 10 minutes this week? If it's not for you, just tell me and I won't write again.`,
      ],
      afterEmail: ['Working together on events in Bucharest', `${hi} I'm writing from Lumenza, a photo and video studio in Bucharest. I also sent you an email about working together on events. Could we talk for 10 minutes? If it's not for you, just tell me and I won't write again.`],
      followUp: ['Working together on events', `${hi} Lumenza here. I'm coming back once to my message about working together. If you're interested, we can talk whenever suits you. If not, that's fine, and I wish you a good season!`],
      answer: ['Re: Working together', `${hi} Thank you for your answer, I'm glad you're open to this. When is a good time to call you in the next few days?`],
    }
    return { subject: texts[id][0], text: sign(texts[id][1]) }
  }

  // Studios are addressed formally, independents informally.
  const studio = c.kind === 'studio'
  const hi = studio ? 'Bună ziua!' : `Salut${name ? `, ${name}` : ''}!`
  const texts: Record<TemplateId, [string, string]> = {
    first: studio
      ? [
          'Colaborare foto-video la evenimente',
          `${hi} Vă scriu de la Lumenza, studio foto-video din București (lumenza.ro).\n\nMă gândesc la o colaborare simplă, în ambele sensuri: când aveți nevoie de încă un fotograf sau aveți deja data ocupată, mă puteți suna, iar evenimentele prea mari pentru mine vi le pot recomanda. Fiecare își păstrează clienții, iar suma o stabilim înainte.\n\nCu cine aș putea vorbi câteva minute? Dacă nu e de interes, spuneți-mi și nu revin.`,
        ]
      : [
          'Colaborare la evenimente',
          `${hi} Îți scriu de la Lumenza, studio foto-video din București (lumenza.ro).\n\nCaut oameni cu care să lucrez la evenimentele mai mari. Când apare unul potrivit, te întreb dacă ești liber, stabilim dinainte suma și ce livrezi, apoi lucrăm împreună. Clienții tăi rămân ai tăi.\n\nPutem vorbi 10 minute la telefon zilele astea? Dacă nu te interesează, spune-mi și nu îți mai scriu.`,
        ],
    afterEmail: studio
      ? ['Colaborare foto-video la evenimente', `${hi} Vă scriu de la Lumenza, studio foto-video din București. V-am trimis și un email despre o colaborare la evenimente. Cu cine aș putea vorbi câteva minute? Dacă nu e de interes, spuneți-mi și nu revin. Mulțumesc!`]
      : ['Colaborare la evenimente', `${hi} Sunt de la Lumenza, studio foto-video din București. Ți-am scris și pe email despre o colaborare la evenimente mai mari, nu știu dacă ai apucat să vezi. Te pot suna 10 minute zilele astea? Dacă nu te interesează, spune-mi și nu te mai deranjez.`],
    followUp: studio
      ? ['Revin: colaborare la evenimente', `${hi} Revin o singură dată la mesajul de la Lumenza despre colaborare. Dacă vă interesează, vorbim când aveți timp. Dacă nu, e în regulă și vă doresc un sezon bun!`]
      : ['Revin: colaborare la evenimente', `${hi} Sunt de la Lumenza și revin o singură dată la mesajul despre colaborare. Dacă te interesează, vorbim când ai timp. Dacă nu, e în regulă și îți doresc un sezon bun!`],
    answer: studio
      ? ['Re: Colaborare la evenimente', `${hi} Mulțumesc pentru răspuns, mă bucur că vă interesează. Când v-ar fi mai ușor să vorbim la telefon zilele următoare?`]
      : ['Re: Colaborare la evenimente', `${hi} Mulțumesc pentru răspuns, mă bucur că te interesează. Când te pot suna zilele următoare?`],
  }
  return { subject: texts[id][0], text: sign(texts[id][1]) }
}

const latest = (c: Contact) => (c.history ?? []).reduce<HistoryEntry | null>((a, h) => (h.kind !== 'note' && (!a || h.date >= a.date) ? h : a), null)

/** They wrote last, so the next move is ours. */
export const needsAnswer = (c: Contact) => c.status !== 'declined' && latest(c)?.kind === 'reply'

/** The follow-up date has come (dates are compared by calendar day). */
export const followUpDue = (c: Contact, now = new Date()) =>
  Boolean(c.followUpOn) && c.status !== 'declined' && c.followUpOn!.slice(0, 10) <= now.toISOString().slice(0, 10)

export const FILTERS: Array<{ id: string; label: string; match: (c: Contact, now?: Date) => boolean }> = [
  { id: 'all', label: 'Everyone', match: () => true },
  { id: 'new', label: 'Not contacted yet', match: (c) => c.status === 'new' },
  { id: 'waiting', label: 'Waiting for reply', match: (c) => c.status === 'contacted' },
  { id: 'responded', label: 'Responded', match: (c) => Boolean(c.repliedAt) },
  { id: 'answer', label: 'Needs your answer', match: (c) => needsAnswer(c) },
  { id: 'agreed', label: 'Agreed to work with us', match: (c) => c.status === 'agreed' || c.status === 'partner' },
  { id: 'followup', label: 'Follow-up due', match: (c, now) => followUpDue(c, now) },
  { id: 'declined', label: 'Not interested', match: (c) => c.status === 'declined' },
]

/** The drop-down filters above the list. An empty value means no filter. */
export type Narrow = { craft?: string; type?: string; area?: string; reach?: string; priority?: string }
type Narrowed = Pick<Collaborator, 'kind' | 'craft' | 'studioType' | 'area' | 'email' | 'phone' | 'priority'>
type Option = { value: string; label: string; match: (c: Narrowed) => boolean }

export const NARROW: Array<{ key: keyof Narrow; label: string; kind?: Collaborator['kind']; options: Option[] }> = [
  {
    key: 'craft',
    label: 'Photo or video',
    options: [
      { value: 'photo', label: 'Does photography', match: (c) => c.craft !== 'video' },
      { value: 'video', label: 'Does video', match: (c) => c.craft !== 'photo' },
      { value: 'both', label: 'Does both', match: (c) => c.craft === 'both' },
    ],
  },
  {
    key: 'type',
    label: 'Type of studio',
    kind: 'studio',
    options: [
      { value: 'wedding', label: 'Weddings', match: (c) => /wedding/i.test(c.studioType ?? '') },
      { value: 'corporate', label: 'Corporate', match: (c) => /corporate/i.test(c.studioType ?? '') },
      { value: 'other', label: 'Other', match: (c) => !/wedding|corporate/i.test(c.studioType ?? '') },
    ],
  },
  {
    key: 'area',
    label: 'Area',
    options: [
      { value: 'bucharest', label: 'Bucharest', match: (c) => /bucharest|bucure[sșş]ti/i.test(c.area ?? '') },
      { value: 'ilfov', label: 'Ilfov', match: (c) => /ilfov/i.test(c.area ?? '') },
      { value: 'other', label: 'Other places', match: (c) => !/bucharest|bucure[sșş]ti|ilfov/i.test(c.area ?? '') },
    ],
  },
  {
    key: 'reach',
    label: 'Contact details',
    options: [
      { value: 'phone', label: 'Has WhatsApp / phone', match: (c) => Boolean(waNumber(c.phone)) },
      { value: 'email', label: 'Has email', match: (c) => Boolean(c.email) },
      { value: 'none', label: 'Has neither', match: (c) => !waNumber(c.phone) && !c.email },
    ],
  },
  {
    key: 'priority',
    label: 'Priority',
    options: [
      { value: 'a', label: 'A · Contact first', match: (c) => c.priority === 'a' },
      { value: 'b', label: 'B · Then these', match: (c) => c.priority === 'b' },
    ],
  },
]

export const narrowMatch = (c: Narrowed, n: Narrow) =>
  NARROW.every((f) => {
    const option = n[f.key] && (!f.kind || f.kind === c.kind) ? f.options.find((o) => o.value === n[f.key]) : undefined
    return !option || option.match(c)
  })

/** When something last happened with this contact ('' if never). */
export const lastActivity = (c: Pick<Contact, 'history'>) => (c.history ?? []).reduce((a, h) => (h.date > a ? h.date : a), '')

/** What changes on a contact when the owner marks a message as sent, logs a reply or sets a status. */
export function applyAction(c: Contact, action: Action, now = new Date()): Partial<Contact> {
  const date = now.toISOString()
  const add = (entry: Omit<HistoryEntry, 'date'>) => [...(c.history ?? []), { ...entry, date }]

  switch (action.type) {
    case 'sent': {
      const first = c.status === 'new'
      const patch: Partial<Contact> = {
        history: add({ kind: 'sent', channel: action.channel, subject: action.subject || null, text: action.text }),
        // The old next step was about this message (undo brings it back).
        nextStep: null,
        // One follow-up only: a date after the first message, none after that.
        followUpOn: first ? new Date(now.getTime() + FOLLOW_UP_DAYS * 86_400_000).toISOString() : null,
      }
      if (first) patch.status = 'contacted'
      // The sent text moves to the history, so it cannot be sent twice by accident.
      if (action.channel === 'email') {
        Object.assign(patch, { emailedAt: date, emailSubject: null, emailBody: null })
        // A WhatsApp after an email should say so instead of introducing the studio again.
        if (first) patch.messageBody = template('afterEmail', c, 'message').text
      } else {
        Object.assign(patch, { messagedAt: date, messageBody: null })
      }
      return patch
    }
    case 'reply':
      return {
        history: add({ kind: 'reply', channel: action.channel, text: action.text }),
        repliedAt: date,
        nextStep: null,
        followUpOn: null,
        // "Still talking" never downgrades somebody who already agreed.
        status: action.outcome === 'replied' && (c.status === 'agreed' || c.status === 'partner') ? c.status : action.outcome,
      }
    case 'note':
      return { history: add({ kind: 'note', text: action.text }) }
    case 'status':
      return { status: action.status, ...(action.status === 'declined' ? { followUpOn: null } : {}) }
  }
}

/** Validates what the browser sent to the action endpoint. */
export function parseAction(body: unknown): Action | null {
  if (!body || typeof body !== 'object') return null
  const b = body as Record<string, unknown>
  const text = typeof b.text === 'string' ? b.text.trim().slice(0, 10_000) : ''
  const oneOf = <T extends string>(v: unknown, list: readonly T[]): T | null => (list.includes(v as T) ? (v as T) : null)
  if (b.type === 'sent') {
    const channel = oneOf(b.channel, ['email', 'whatsapp', 'other'] as const)
    return channel && text ? { type: 'sent', channel, text, subject: typeof b.subject === 'string' ? b.subject.trim().slice(0, 300) : '' } : null
  }
  if (b.type === 'reply') {
    const channel = oneOf(b.channel, CHANNELS.map((c) => c.value))
    const outcome = oneOf(b.outcome, ['replied', 'agreed', 'declined'] as const)
    return channel && outcome && text ? { type: 'reply', channel, outcome, text } : null
  }
  if (b.type === 'note') return text ? { type: 'note', text } : null
  if (b.type === 'status') {
    const status = oneOf(b.status, STATUSES.map((s) => s.value))
    return status ? { type: 'status', status } : null
  }
  return null
}

/** +40 712 345 678, 0712345678 or 0040… → 40712345678 (the form wa.me needs); '' if not a usable number. */
export function waNumber(phone?: string | null): string {
  const digits = (phone ?? '').replace(/\D/g, '').replace(/^00/, '')
  const full = digits.startsWith('0') ? `4${digits}` : digits
  return full.length >= 10 && full.length <= 15 ? full : ''
}

export const whatsappLink = (phone: string | null | undefined, text: string) => {
  const n = waNumber(phone)
  return n ? `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}` : ''
}

/** Opens a new Gmail message, already filled in, in the studio's own account. */
export const gmailLink = (to: string, subject: string, body: string) =>
  `https://mail.google.com/mail/?${new URLSearchParams({ authuser: 'official.lumenza@gmail.com', view: 'cm', fs: '1', to, su: subject, body })}`
