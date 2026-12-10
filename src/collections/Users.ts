import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email', group: 'Admin' },
  // Stay signed in for 30 days (Payload's default is 2 hours). Each admin visit renews the session.
  auth: { tokenExpiration: 60 * 60 * 24 * 30, maxLoginAttempts: 10, lockTime: 15 * 60 * 1000 },
  fields: [{ name: 'name', type: 'text' }],
}
