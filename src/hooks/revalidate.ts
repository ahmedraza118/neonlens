import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/**
 * Pages are statically generated and cached. When content changes in the CMS we purge
 * the whole site cache — it's a small site, so this is simpler and safer than tracking
 * exactly which pages reference which documents.
 */
async function purge(context: Record<string, unknown>) {
  // The seed script and CLI scripts run outside Next.js, where revalidation is unavailable.
  if (context?.disableRevalidate) return
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
  } catch {
    // Not running inside a Next.js request — nothing to revalidate.
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc, context }) => {
  await purge(context)
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc, context }) => {
  await purge(context)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, context }) => {
  await purge(context)
  return doc
}

export const revalidateHooks = {
  afterChange: [revalidateAfterChange],
  afterDelete: [revalidateAfterDelete],
}

/** Bookings only change which dates are free, so only the booking page is rebuilt. */
async function purgeBookingPage(context: Record<string, unknown>) {
  if (context?.disableRevalidate) return
  try {
    const { revalidatePath } = await import('next/cache')
    // The route group is part of the address here; without it nothing is refreshed.
    revalidatePath('/(frontend)/[lang]/book', 'page')
  } catch {
    // Not running inside a Next.js request — nothing to revalidate.
  }
}

export const bookingRevalidateHooks: { afterChange: CollectionAfterChangeHook[]; afterDelete: CollectionAfterDeleteHook[] } = {
  afterChange: [async ({ doc, context }) => {
    await purgeBookingPage(context)
    return doc
  }],
  afterDelete: [async ({ doc, context }) => {
    await purgeBookingPage(context)
    return doc
  }],
}
