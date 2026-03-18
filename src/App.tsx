import { useSubscriptions } from './hooks/useSubscriptions'
import { useNotifications } from './hooks/useNotifications'
import type { Subscription } from './types'
import SubscriptionForm from './components/SubscriptionForm'
import SubscriptionList from './components/SubscriptionList'

export default function App() {
  const { subscriptions, addSubscription, deleteSubscription, updateSubscription } = useSubscriptions()
  const { permission, requestPermission } = useNotifications(subscriptions)

  async function handleNotificationsToggle(sub: Subscription, enabled: boolean): Promise<void> {
    if (enabled) {
      let current = permission
      if (current === 'default') {
        current = await requestPermission()
      }
      if (current === 'denied') {
        alert('Browser-Benachrichtigungen wurden blockiert. Bitte erlaube sie in den Browser-Einstellungen.')
        return
      }
    }
    updateSubscription({ ...sub, notificationsEnabled: enabled })
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <div className="max-w-xl mx-auto px-4 py-10 space-y-8">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-indigo-400">Abo-Retter</h1>
          <p className="text-sm text-slate-400">🔔 Vergiss nie wieder, ein Abo zu kündigen.</p>
        </header>

        <SubscriptionForm onAdd={addSubscription} />

        <SubscriptionList
          subscriptions={subscriptions}
          onDelete={deleteSubscription}
          onUpdate={updateSubscription}
          onNotificationsToggle={handleNotificationsToggle}
        />
      </div>
    </div>
  )
}
