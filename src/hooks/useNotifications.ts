// Notifications werden nur angezeigt, wenn die App im Browser geöffnet ist.
// Für zuverlässige Hintergrund-Notifications wäre ein Push-Server nötig.

import { useEffect, useRef, useState } from 'react'
import type { Subscription } from '../types'
import { getDaysUntilExpiry } from '../lib/scheduler'

export type NotifPermission = 'default' | 'granted' | 'denied'

const CHECK_INTERVAL_MS = 4 * 60 * 60 * 1000 // 4 Stunden

async function showNotification(sub: Subscription): Promise<void> {
  const costText = sub.cost > 0 ? ` (${sub.cost.toFixed(2).replace('.', ',')} €/Monat)` : ''
  const daysLeft = getDaysUntilExpiry(sub)
  const urgency = daysLeft <= 0 ? 'heute' : daysLeft === 1 ? 'in 1 Tag' : `in ${daysLeft} Tagen`
  const title = `Abo-Retter: ${sub.name} läuft ab`
  const body = `Die Testphase für ${sub.name}${costText} endet ${urgency}. Jetzt kündigen?`
  const opts: NotificationOptions = {
    body,
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
  }

  if ('serviceWorker' in navigator) {
    const reg = await navigator.serviceWorker.ready
    reg.showNotification(title, opts)
  } else {
    new Notification(title, opts)
  }
}

function checkAndNotify(subs: Subscription[], notifiedIds: Set<string>): void {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return

  for (const sub of subs) {
    if (!sub.notificationsEnabled) continue
    if (notifiedIds.has(sub.id)) continue
    const days = getDaysUntilExpiry(sub)
    if (days >= 0 && days <= 3) {
      notifiedIds.add(sub.id)
      showNotification(sub)
    }
  }
}

export function useNotifications(subscriptions: Subscription[]) {
  const [permission, setPermission] = useState<NotifPermission>(
    () => (typeof Notification !== 'undefined' ? Notification.permission : 'default'),
  )
  // Use a ref so the interval callback always reads the latest subscriptions
  const subsRef = useRef<Subscription[]>(subscriptions)
  // Track which IDs have already triggered a notification in this session
  const notifiedIds = useRef<Set<string>>(new Set())

  useEffect(() => {
    subsRef.current = subscriptions
  }, [subscriptions])

  useEffect(() => {
    // Check immediately on mount
    checkAndNotify(subsRef.current, notifiedIds.current)

    // Repeat every 4 hours while the app is open
    const interval = setInterval(() => {
      checkAndNotify(subsRef.current, notifiedIds.current)
    }, CHECK_INTERVAL_MS)

    return () => clearInterval(interval)
  }, [])

  async function requestPermission(): Promise<NotifPermission> {
    if (typeof Notification === 'undefined') return 'denied'
    const result = await Notification.requestPermission()
    setPermission(result)
    // Run a check immediately after the user grants permission
    if (result === 'granted') {
      checkAndNotify(subsRef.current, notifiedIds.current)
    }
    return result
  }

  return { permission, requestPermission }
}
