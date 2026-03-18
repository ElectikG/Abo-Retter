import type { Subscription } from '../types'

const STORAGE_KEY = 'abo-retter-subscriptions'

export function getSubscriptions(): Subscription[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Subscription[]
  } catch {
    return []
  }
}

export function saveSubscriptions(subs: Subscription[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subs))
  } catch {
    alert('Fehler beim Speichern: Der lokale Speicher ist voll oder nicht verfügbar.')
  }
}

export function addSubscription(sub: Subscription): void {
  try {
    const subs = getSubscriptions()
    subs.push(sub)
    saveSubscriptions(subs)
  } catch {
    alert('Fehler beim Hinzufügen des Abonnements.')
  }
}

export function deleteSubscription(id: string): void {
  try {
    const subs = getSubscriptions().filter((s) => s.id !== id)
    saveSubscriptions(subs)
  } catch {
    alert('Fehler beim Löschen des Abonnements.')
  }
}
