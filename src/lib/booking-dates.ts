/** Booking date rules without any database access, shared by the server and the booking calendar. */

/** Calendar day in Bucharest (the studio's time zone), e.g. a date picked in the admin at local midnight. */
const bucharestDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit' })

export function toISODate(d: Date | string): string {
  return bucharestDay.format(new Date(d))
}

/** A real calendar day: JavaScript would otherwise read 2027-02-31 as 3 March. */
export function isRealDate(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false
  const parsed = new Date(`${iso}T12:00:00Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === iso
}

export type AvailabilityRules = {
  blockedDates: string[]
  blockedWeekdays: number[]
  minDate: string
  maxDate: string
  /** To work out minDate and maxDate again in the browser: the booking page may have been built yesterday. */
  minNoticeDays: number
  bookingWindowDays: number
}

/** First and last day that can be booked, counted from `now`. */
export function bookingWindow(minNoticeDays: number, bookingWindowDays: number, now = new Date()): Pick<AvailabilityRules, 'minDate' | 'maxDate'> {
  const inDays = (days: number) => {
    const d = new Date(now)
    d.setUTCDate(d.getUTCDate() + days)
    return toISODate(d)
  }
  return { minDate: inDays(minNoticeDays), maxDate: inDays(bookingWindowDays) }
}

export function isDateBookable(rules: AvailabilityRules, iso: string): boolean {
  if (!isRealDate(iso)) return false
  if (iso < rules.minDate || iso > rules.maxDate) return false
  if (rules.blockedDates.includes(iso)) return false
  return !rules.blockedWeekdays.includes(new Date(`${iso}T12:00:00Z`).getUTCDay())
}
