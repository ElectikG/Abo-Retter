import type { Subscription } from '../types'

export function getDaysUntilExpiry(sub: Subscription): number {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const expiry = new Date(sub.trialEnd)
  expiry.setHours(0, 0, 0, 0)
  return Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
}

export function isExpired(sub: Subscription): boolean {
  return getDaysUntilExpiry(sub) < 0
}

export function getNotificationDate(sub: Subscription): Date {
  const expiry = new Date(sub.trialEnd)
  expiry.setHours(0, 0, 0, 0)
  return new Date(expiry.getTime() - 48 * 60 * 60 * 1000)
}

export function getStatusLabel(sub: Subscription): 'active' | 'expiring-soon' | 'expired' {
  const days = getDaysUntilExpiry(sub)
  if (days < 0) return 'expired'
  if (days < 3) return 'expiring-soon'
  return 'active'
}
