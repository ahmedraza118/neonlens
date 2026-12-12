import 'server-only'

import { type AvailabilityRules, bookingWindow, toISODate } from './booking-dates'
import { getPayloadClient } from './payload'
import { getAvailability } from './queries'

export { type AvailabilityRules, isDateBookable, isRealDate, toISODate } from './booking-dates'

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** How long an unpaid checkout holds its date (matches the Stripe session expiry in actions/booking.ts). */
export const CHECKOUT_HOLD_MINUTES = 60

/** Everything the booking calendar needs to grey out dates. */
export async function getAvailabilityRules(): Promise<AvailabilityRules> {
  const [availability, payload] = await Promise.all([getAvailability(), getPayloadClient()])
  // Paid bookings, plus checkouts still in progress (so two clients cannot pay for the same day).
  const holdSince = new Date(Date.now() - CHECKOUT_HOLD_MINUTES * 60 * 1000).toISOString()
  const paid = await payload.find({
    collection: 'bookings',
    where: {
      or: [{ status: { in: ['paid', 'completed'] } }, { and: [{ status: { equals: 'pending' } }, { createdAt: { greater_than: holdSince } }] }],
    },
    limit: 2000,
    depth: 0,
    select: { date: true },
  })

  const blocked = new Set<string>([
    ...(availability.blockedDates ?? []).map((b) => toISODate(b.date)),
    ...paid.docs.map((b) => toISODate(b.date)),
  ])

  const minNoticeDays = availability.minNoticeDays ?? 7
  const bookingWindowDays = availability.bookingWindowDays ?? 540

  return {
    blockedDates: [...blocked].sort(),
    blockedWeekdays: (availability.blockedWeekdays ?? []).map((d) => WEEKDAYS.indexOf(d)),
    minNoticeDays,
    bookingWindowDays,
    ...bookingWindow(minNoticeDays, bookingWindowDays),
  }
}
