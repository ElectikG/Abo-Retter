import type { Subscription } from '../types'
import SubscriptionCard from './SubscriptionCard'

interface SubscriptionListProps {
  subscriptions: Subscription[]
  onDelete: (id: string) => void
  onUpdate: (sub: Subscription) => void
  onNotificationsToggle: (sub: Subscription, enabled: boolean) => Promise<void>
}

export default function SubscriptionList({ subscriptions, onDelete, onUpdate, onNotificationsToggle }: SubscriptionListProps) {
  if (subscriptions.length === 0) {
    return (
      <p className="text-center text-slate-500 py-12">Noch keine Abos eingetragen.</p>
    )
  }

  const sorted = [...subscriptions].sort((a, b) => a.trialEnd.localeCompare(b.trialEnd))

  return (
    <div className="space-y-4">
      {sorted.map((sub) => (
        <SubscriptionCard
          key={sub.id}
          sub={sub}
          onDelete={onDelete}
          onUpdate={onUpdate}
          onNotificationsToggle={onNotificationsToggle}
        />
      ))}
    </div>
  )
}
