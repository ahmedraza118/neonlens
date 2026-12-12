import { NextRequest } from 'next/server'
import { existsSync } from 'fs'
import { describe, expect, it, vi } from 'vitest'

import { parsePublicPath } from '@/i18n/config'
import { bookingWindow, isDateBookable } from '@/lib/booking-dates'
import { proxy } from '@/proxy'

const revalidatePath = vi.hoisted(() => vi.fn())
vi.mock('next/cache', () => ({ revalidatePath }))

const target = (path: string) => {
  const res = proxy(new NextRequest(`https://lumenza.ro${path}`))
  const url = res.headers.get('x-middleware-rewrite')
  return url ? new URL(url).pathname : null
}

describe('pre-built filtered pages', () => {
  it('sends filters to their own page in both languages', () => {
    expect(target('/portofoliu?service=fotograf-botez')).toBe('/ro/portfolio/filter/fotograf-botez')
    expect(target('/portofoliu?type=video')).toBe('/ro/portfolio/filter/type-video')
    expect(target('/en/portfolio?service=product-photography')).toBe('/en/portfolio/filter/product-photography')
    expect(target('/echipa?role=editor')).toBe('/ro/team/filter/editor')
  })

  it('leaves everything else on the normal page', () => {
    expect(target('/portofoliu')).toBe('/ro/portfolio')
    expect(target('/portofoliu?utm_source=google')).toBe('/ro/portfolio')
    expect(target('/portofoliu?service=../../admin')).toBe('/ro/portfolio')
    expect(target('/rezervare?service=fotograf-botez')).toBe('/ro/book')
    expect(target('/en/portfolio')).toBeNull()
  })

  it('never exposes the internal filter path in links', () => {
    expect(parsePublicPath('/ro/portfolio/filter/fotograf-botez')).toEqual({ lang: 'ro', path: '/portfolio' })
    expect(parsePublicPath('/en/team/filter/editor')).toEqual({ lang: 'en', path: '/team' })
  })
})

describe('booking calendar on a page built earlier', () => {
  it('counts the first free day from today, not from the build', () => {
    const built = bookingWindow(7, 540, new Date('2026-12-12T10:00:00Z'))
    const today = bookingWindow(7, 540, new Date('2026-12-14T10:00:00Z'))
    expect(built.minDate).toBe('2026-12-19')
    expect(today.minDate).toBe('2026-12-21')
    const rules = { blockedDates: ['2026-12-23'], blockedWeekdays: [], minNoticeDays: 7, bookingWindowDays: 540, ...today }
    expect(isDateBookable(rules, '2026-12-20')).toBe(false)
    expect(isDateBookable(rules, '2026-12-22')).toBe(true)
    expect(isDateBookable(rules, '2026-12-23')).toBe(false)
  })
})

describe('a booking changed in the admin', () => {
  it('rebuilds the booking page, addressed by its real folder', async () => {
    const { bookingRevalidateHooks } = await import('@/hooks/revalidate')
    await bookingRevalidateHooks.afterChange[0]({ doc: {}, context: {} } as never)
    const [path, type] = revalidatePath.mock.calls[0]
    expect(type).toBe('page')
    expect(existsSync(`src/app${path}/page.tsx`)).toBe(true)
  })
})
