import { useState } from 'react'
import type { Subscription, SubscriptionInput } from '../types'
import {
  getSubscriptions,
  saveSubscriptions,
  addSubscription as storageAdd,
  deleteSubscription as storageDelete,
} from '../lib/storage'
import { getStatusLabel } from '../lib/scheduler'

export function useSubscriptions() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => getSubscriptions())

  function addSubscription(input: SubscriptionInput): void {
    const sub: Subscription = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    storageAdd(sub)
    setSubscriptions((prev) => [...prev, sub])
  }

  function deleteSubscription(id: string): void {
    storageDelete(id)
    setSubscriptions((prev) => prev.filter((s) => s.id !== id))
  }

  function updateSubscription(updated: Subscription): void {
    const next = subscriptions.map((s) => (s.id === updated.id ? updated : s))
    saveSubscriptions(next)
    setSubscriptions(next)
  }

  function getStatus(sub: Subscription) {
    return getStatusLabel(sub)
  }

  return { subscriptions, addSubscription, deleteSubscription, updateSubscription, getStatus }
}
