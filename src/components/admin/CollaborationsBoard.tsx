'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'

import {
  type Action,
  type Channel,
  CHANNELS,
  type Contact,
  CRAFTS,
  FILTERS,
  followUpDue,
  gmailLink,
  lastActivity,
  NARROW,
  type Narrow,
  narrowMatch,
  needsAnswer,
  type Status,
  STATUSES,
  template,
  type TemplateId,
  TEMPLATES,
  waNumber,
  whatsappLink,
} from '@/lib/collaborations'
import type { Collaborator } from '@/payload-types'

type Kind = Collaborator['kind']
type Patch = Partial<Omit<Collaborator, 'id'>>

const KINDS: Array<{ value: Kind; label: string }> = [
  { value: 'freelancer', label: 'Photographers & videographers' },
  { value: 'studio', label: 'Studios' },
]
const label = (list: ReadonlyArray<{ value: string; label: string }>, value?: string | null) => list.find((o) => o.value === value)?.label ?? ''
// A fixed time zone keeps the server and the browser rendering the same text.
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'Europe/Bucharest' })
const day = (iso?: string | null) => (iso ? dayFormat.format(new Date(iso)) : '')
const href = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`)
const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

async function request(path: string, method: 'POST' | 'PATCH', body: unknown): Promise<Collaborator> {
  const res = await fetch(`/api/collaborators/${path}`, { method, credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const json = await res.json().catch(() => null)
  if (!res.ok || !json?.doc) throw new Error(json?.error ?? json?.errors?.[0]?.message ?? 'Could not save. Check your connection and try again.')
  return json.doc
}

const SORTS = [
  { value: 'urgent', label: 'Most urgent first' },
  { value: 'recent', label: 'Latest activity first' },
  { value: 'oldest', label: 'Longest without activity' },
  { value: 'name', label: 'Name A–Z' },
]
const rank = (d: Collaborator) => (needsAnswer(d as Contact) ? 0 : followUpDue(d as Contact) ? 1 : 2)
const sorters: Record<string, (a: Collaborator, b: Collaborator) => number> = {
  urgent: (a, b) => rank(a) - rank(b) || a.priority.localeCompare(b.priority) || a.name.localeCompare(b.name, 'ro'),
  recent: (a, b) => lastActivity(b as Contact).localeCompare(lastActivity(a as Contact)),
  oldest: (a, b) => (lastActivity(a as Contact) || '9').localeCompare(lastActivity(b as Contact) || '9'),
  name: (a, b) => a.name.localeCompare(b.name, 'ro'),
}

/** `query` is the page address, so a filtered list survives a refresh and can be bookmarked. */
export function CollaborationsBoard({ initial, query: start }: { initial: Collaborator[]; query: Record<string, string> }) {
  // Sorted on load and when the order is changed, not after every action, so a card does not jump away while it is being used.
  const [sort, setSort] = useState(sorters[start.sort] ? start.sort : 'urgent')
  const [docs, setDocs] = useState(() => [...initial].sort(sorters[sort]))
  const kind: Kind = start.kind === 'studio' ? 'studio' : 'freelancer'
  const [filter, setFilter] = useState(FILTERS.some((f) => f.id === start.show) ? start.show : 'all')
  const [narrow, setNarrow] = useState<Narrow>(() => Object.fromEntries(NARROW.map((f) => [f.key, start[f.key] ?? ''])))
  const [query, setQuery] = useState(start.q ?? '')
  const [openId, setOpenId] = useState<number | null>(null)
  const [undo, setUndo] = useState<{ message: string; before?: Collaborator } | null>(null)

  useEffect(() => {
    const params = new URLSearchParams({ kind, show: filter, sort, q: query, ...narrow })
    for (const [k, v] of [...params]) if (!v || (k === 'show' && v === 'all') || (k === 'sort' && v === 'urgent')) params.delete(k)
    window.history.replaceState(window.history.state, '', `?${params}`)
  }, [kind, filter, sort, query, narrow])

  const inKind = useMemo(() => docs.filter((d) => d.kind === kind), [docs, kind])
  const narrowed = inKind.filter(
    (d) => narrowMatch(d, narrow) && (!query || fold([d.name, d.area, d.email, d.phone, d.why, d.notes, d.studioType, label(CRAFTS, d.craft)].join(' ')).includes(fold(query))),
  )
  const narrowing = Boolean(query || filter !== 'all' || Object.values(narrow).some(Boolean))
  const reset = () => {
    setNarrow({})
    setQuery('')
    setFilter('all')
    setOpenId(null)
  }
  const active = FILTERS.find((f) => f.id === filter) ?? FILTERS[0]
  // The open card stays on screen after its status changes, so it does not vanish mid-work.
  const shown = narrowed.filter((d) => d.id === openId || active.match(d as Contact))
  const replace = (doc: Collaborator) => setDocs((all) => all.map((d) => (d.id === doc.id ? doc : d)))

  const undoLast = async () => {
    if (!undo?.before) return
    const { id, createdAt: _c, updatedAt: _u, ...fields } = undo.before
    try {
      replace(await request(`${id}?depth=0`, 'PATCH', fields))
      setUndo(null)
    } catch (e) {
      setUndo({ message: (e as Error).message })
    }
  }

  return (
    <>
      <header className="growth-head">
        <div>
          <h1>Collaborations</h1>
          <p className="growth-muted">Open a name, copy the message, send it, then press “Mark as sent”.</p>
        </div>
        <Link className="collab-button" href="/admin/collections/collaborators/create">+ Add contact</Link>
      </header>

      <nav className="collab-tabs" aria-label="Type of contact">
        {KINDS.map((k) => (
          <Link key={k.value} href={`/admin/collaborations?kind=${k.value}`} aria-current={kind === k.value ? 'page' : undefined}>
            {k.label} <span>{docs.filter((d) => d.kind === k.value).length}</span>
            {docs.some((d) => d.kind === k.value && needsAnswer(d as Contact)) && <span>· {docs.filter((d) => d.kind === k.value && needsAnswer(d as Contact)).length} to answer</span>}
          </Link>
        ))}
      </nav>

      <div className="collab-stats" role="group" aria-label="Filter by progress">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => { setFilter(f.id); setOpenId(null) }}>
            <strong>{narrowed.filter((d) => f.match(d as Contact)).length}</strong>
            <span>{f.label}</span>
          </button>
        ))}
      </div>

      <div className="collab-filters">
        <input className="collab-input collab-search" type="search" placeholder="Search name, email, phone or notes" aria-label="Search contacts" value={query} onChange={(e) => setQuery(e.target.value)} />
        {NARROW.filter((f) => !f.kind || f.kind === kind).map((f) => (
          <label key={f.key}>
            {f.label}
            <select className="collab-input" value={narrow[f.key] ?? ''} onChange={(e) => { setNarrow({ ...narrow, [f.key]: e.target.value }); setOpenId(null) }}>
              <option value="">All</option>
              {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        ))}
        <label>
          Order
          <select className="collab-input" value={sort} onChange={(e) => { setSort(e.target.value); setDocs([...docs].sort(sorters[e.target.value])) }}>
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
      </div>
      <p className="growth-muted" role="status">
        Showing {shown.length} of {inKind.length} {kind === 'studio' ? 'studios' : 'photographers and videographers'}
        {narrowing && <> · <button type="button" className="collab-link" onClick={reset}>Clear filters</button></>}
      </p>

      {undo && (
        <div className="collab-toast" role="status">
          <span>{undo.message}</span>
          {undo.before && <button type="button" onClick={undoLast}>Undo</button>}
          <button type="button" onClick={() => setUndo(null)} aria-label="Close message">✕</button>
        </div>
      )}

      {shown.length === 0 && <p className="growth-card growth-muted">{docs.length ? 'Nobody here for this filter.' : 'No contacts yet. Use “Add contact” to start.'}</p>}
      <ul className="collab-list">
        {shown.map((d) => (
          <li key={d.id} className="growth-card collab-card">
            <button type="button" className="collab-row" aria-expanded={openId === d.id} onClick={() => setOpenId(openId === d.id ? null : d.id)}>
              <span className="collab-name">
                <strong>{d.name}</strong>
                <span className="growth-muted">{[d.studioType || label(CRAFTS, d.craft), d.area, d.status === 'new' && d.priority === 'a' && 'contact first'].filter(Boolean).join(' · ')}</span>
                {lastActivity(d as Contact) && <span className="growth-muted">Last activity: {day(lastActivity(d as Contact))}</span>}
                {d.nextStep && <span className="collab-next">Next: {d.nextStep}</span>}
              </span>
              <span className="collab-flags">
                {needsAnswer(d as Contact) && <em className="collab-flag">Needs your answer</em>}
                {followUpDue(d as Contact) && <em className="collab-flag">Follow-up due</em>}
                <span className={`collab-status collab-status-${d.status}`}>{label(STATUSES, d.status)}</span>
              </span>
            </button>
            {openId === d.id && (
              <ContactPanel
                doc={d}
                onChange={replace}
                onDone={(message, before) => setUndo({ message, before })}
              />
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

function ContactPanel({ doc, onChange, onDone }: { doc: Collaborator; onChange: (d: Collaborator) => void; onDone: (message: string, before: Collaborator) => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // Saves run one after another: leaving a text box saves it, and the button clicked next must wait for that.
  const queue = useRef<Promise<unknown>>(Promise.resolve())
  const last = useRef(doc)
  useEffect(() => {
    last.current = doc
  }, [doc])

  const run = (job: () => Promise<Collaborator>, done?: string) => {
    setError('')
    const next = queue.current.then(async () => {
      // Background saves leave the buttons on: disabling one between press and release loses the click.
      if (done) setBusy(true)
      try {
        const before = last.current
        const saved = await job()
        last.current = saved
        onChange(saved)
        if (done) onDone(`${doc.name}: ${done}`, before)
        return true
      } catch (e) {
        setError((e as Error).message)
        return false
      } finally {
        setBusy(false)
      }
    })
    queue.current = next
    return next
  }
  const save = (patch: Patch) => run(() => request(`${doc.id}?depth=0`, 'PATCH', patch))
  const act = (action: Action, done: string) => run(() => request(`${doc.id}/action`, 'POST', action), done)

  const links = [
    doc.website && { label: 'Website', url: href(doc.website) },
    doc.social && { label: 'Instagram / Facebook', url: href(doc.social) },
    doc.profile && { label: 'Profile', url: href(doc.profile) },
  ].filter((l) => !!l)
  const history = [...(doc.history ?? [])].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="collab-panel">
      <div className="collab-info">
        <p>
          <strong>Email:</strong> {doc.email ? <>{doc.email} <CopyButton text={doc.email} /></> : <span className="growth-muted">none found</span>}
        </p>
        <p>
          <strong>WhatsApp / phone:</strong> {doc.phone ? <><a href={`tel:+${waNumber(doc.phone)}`}>{doc.phone}</a> <CopyButton text={doc.phone} /></> : <span className="growth-muted">none found</span>}
        </p>
        {links.length > 0 && <p>{links.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}</p>}
        {doc.why && <p>{doc.why}</p>}
        {doc.priceRange && <p className="growth-muted">Public prices: {doc.priceRange}</p>}
        {doc.notes && <p className="collab-text growth-muted">{doc.notes}</p>}
      </div>

      {error && <p className="collab-error" role="alert">{error}</p>}

      {/* Sending and undo change the history and the drafts: start again from the saved drafts. */}
      <Composer key={doc.history?.length ?? 0} doc={doc} busy={busy} save={save} act={act} />
      <ReplyForm busy={busy} act={act} />

      <div className="collab-fields">
        <label>
          Status
          <select className="collab-input" value={doc.status} disabled={busy} onChange={(e) => act({ type: 'status', status: e.target.value as Status }, 'status changed')}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
        <label>
          Follow up on
          <input key={doc.followUpOn} className="collab-input" type="date" defaultValue={doc.followUpOn?.slice(0, 10) ?? ''} onBlur={(e) => e.target.value !== (doc.followUpOn?.slice(0, 10) ?? '') && save({ followUpOn: e.target.value ? `${e.target.value}T12:00:00.000Z` : null })} />
        </label>
        <label className="collab-wide">
          Next step
          <input key={doc.nextStep} className="collab-input" type="text" defaultValue={doc.nextStep ?? ''} placeholder="For example: call on Tuesday" onBlur={(e) => e.target.value !== (doc.nextStep ?? '') && save({ nextStep: e.target.value })} />
        </label>
      </div>

      {history.length > 0 && (
        <section>
          <h3>History</h3>
          <ol className="collab-history">
            {history.map((h, i) => (
              <li key={h.id ?? i} className={`collab-entry-${h.kind}`}>
                <p className="growth-muted">
                  {h.kind === 'sent' ? 'You sent' : h.kind === 'reply' ? 'They replied' : 'Note'}
                  {h.channel && ` · ${label(CHANNELS, h.channel)}`} · {day(h.date)}
                </p>
                {h.subject && <p><strong>{h.subject}</strong></p>}
                {h.text && <p className="collab-text">{h.text}</p>}
              </li>
            ))}
          </ol>
        </section>
      )}
      <p><Link href={`/admin/collections/collaborators/${doc.id}`}>Edit all details →</Link></p>
    </div>
  )
}

type Act = (action: Action, done: string) => Promise<boolean>

function Composer({ doc, busy, save, act }: { doc: Collaborator; busy: boolean; save: (p: Patch) => Promise<boolean>; act: Act }) {
  const hasEmail = Boolean(doc.email)
  const [tab, setTab] = useState<'email' | 'message'>(hasEmail && (doc.emailBody || !doc.messageBody) ? 'email' : 'message')
  const [subject, setSubject] = useState(doc.emailSubject ?? '')
  const [body, setBody] = useState(doc.emailBody ?? '')
  const [message, setMessage] = useState(doc.messageBody ?? '')

  const email = tab === 'email'
  const text = email ? body : message
  const wa = waNumber(doc.phone)
  const saveDrafts = () => {
    const patch: Patch = {}
    if (subject !== (doc.emailSubject ?? '')) patch.emailSubject = subject
    if (body !== (doc.emailBody ?? '')) patch.emailBody = body
    if (message !== (doc.messageBody ?? '')) patch.messageBody = message
    if (Object.keys(patch).length) void save(patch)
  }
  const insert = (id: TemplateId) => {
    const t = template(id, doc as Contact, tab)
    if (email) {
      setSubject(t.subject)
      setBody(t.text)
      void save({ emailSubject: t.subject, emailBody: t.text })
    } else {
      setMessage(t.text)
      void save({ messageBody: t.text })
    }
  }
  const sentAt = email ? doc.emailedAt : doc.messagedAt

  return (
    <section className="collab-composer">
      <div className="collab-composer-head">
        <h3>Message to send</h3>
        <div className="collab-tabs" role="group" aria-label="Channel">
          <button type="button" aria-pressed={email} disabled={!hasEmail} title={hasEmail ? undefined : 'No email address for this contact'} onClick={() => setTab('email')}>Email</button>
          <button type="button" aria-pressed={!email} onClick={() => setTab('message')}>{wa ? 'WhatsApp' : 'Instagram / profile'}</button>
        </div>
      </div>
      {sentAt && <p className="growth-muted">✓ Last {email ? 'email' : 'message'} sent on {day(sentAt)}</p>}
      {email && (
        <div className="collab-subject">
          <input className="collab-input" type="text" aria-label="Email subject" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} onBlur={saveDrafts} />
          <CopyButton text={subject} label="Copy subject" />
        </div>
      )}
      <textarea
        className="collab-input"
        aria-label={email ? 'Email text' : 'Message text'}
        rows={Math.min(16, Math.max(4, text.split('\n').length + Math.ceil(text.length / 110)))}
        placeholder="Nothing to send. Pick a ready text below or write your own."
        value={text}
        onChange={(e) => (email ? setBody(e.target.value) : setMessage(e.target.value))}
        onBlur={saveDrafts}
      />
      <div className="collab-actions">
        <CopyButton text={text} label={email ? 'Copy email' : 'Copy message'} />
        {text.trim() && email && doc.email && <a className="collab-button" href={gmailLink(doc.email, subject, body)} target="_blank" rel="noreferrer">Open in Gmail ↗</a>}
        {text.trim() && !email && wa && <a className="collab-button" href={whatsappLink(doc.phone, message)} target="_blank" rel="noreferrer">Open in WhatsApp ↗</a>}
        <button
          type="button"
          className="collab-button collab-primary"
          disabled={busy || !text.trim()}
          onClick={() => act(email ? { type: 'sent', channel: 'email', subject, text } : { type: 'sent', channel: wa ? 'whatsapp' : 'other', text }, 'marked as sent')}
        >
          Mark as sent
        </button>
        <select className="collab-input" aria-label="Insert a ready text" value="" disabled={busy} onChange={(e) => insert(e.target.value as TemplateId)}>
          <option value="">Ready texts…</option>
          {TEMPLATES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </div>
    </section>
  )
}

function ReplyForm({ busy, act }: { busy: boolean; act: Act }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [channel, setChannel] = useState<Channel>('whatsapp')
  const submit = async (action: Action, done: string) => {
    if (await act(action, done)) {
      setText('')
      setOpen(false)
    }
  }
  if (!open) return <p><button type="button" className="collab-button" onClick={() => setOpen(true)}>+ Log a reply, call or note</button></p>
  const empty = busy || !text.trim()
  return (
    <section className="collab-composer">
      <h3>What did they say?</h3>
      <select className="collab-input" aria-label="Where they replied" value={channel} onChange={(e) => setChannel(e.target.value as Channel)}>
        {CHANNELS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
      </select>
      <textarea className="collab-input" aria-label="Their reply or your note" rows={4} placeholder="Paste their reply, or write what you talked about." value={text} onChange={(e) => setText(e.target.value)} />
      <div className="collab-actions">
        <button type="button" className="collab-button collab-primary" disabled={empty} onClick={() => submit({ type: 'reply', channel, text, outcome: 'agreed' }, 'reply saved, agreed to work with you')}>They agree</button>
        <button type="button" className="collab-button" disabled={empty} onClick={() => submit({ type: 'reply', channel, text, outcome: 'replied' }, 'reply saved')}>Still talking</button>
        <button type="button" className="collab-button" disabled={empty} onClick={() => submit({ type: 'reply', channel, text, outcome: 'declined' }, 'reply saved, not interested')}>Not interested</button>
        <button type="button" className="collab-button" disabled={empty} onClick={() => submit({ type: 'note', text }, 'note saved')}>Just a note</button>
        <button type="button" className="collab-button" onClick={() => setOpen(false)}>Cancel</button>
      </div>
    </section>
  )
}

function CopyButton({ text, label: name = 'Copy' }: { text: string; label?: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  return (
    <button
      type="button"
      className="collab-button"
      disabled={!text.trim()}
      onClick={async () => {
        setState(await navigator.clipboard.writeText(text).then(() => 'done' as const, () => 'failed' as const))
        setTimeout(() => setState('idle'), 2000)
      }}
    >
      {state === 'done' ? 'Copied ✓' : state === 'failed' ? 'Select and copy by hand' : name}
    </button>
  )
}
