import type { Subscription } from '../types'
import { getStatusLabel } from '../lib/scheduler'
import { downloadICS } from '../lib/icsGenerator'
import ToggleSwitch from './ToggleSwitch'

interface SubscriptionCardProps {
  sub: Subscription
  onDelete: (id: string) => void
  onUpdate: (sub: Subscription) => void
  onNotificationsToggle: (sub: Subscription, enabled: boolean) => Promise<void>
}

const STATUS_BADGE: Record<ReturnType<typeof getStatusLabel>, string> = {
  active: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  'expiring-soon': 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  expired: 'bg-red-500/20 text-red-400 border border-red-500/30',
}

const STATUS_LABEL: Record<ReturnType<typeof getStatusLabel>, string> = {
  active: 'Aktiv',
  'expiring-soon': 'Läuft bald ab',
  expired: 'Abgelaufen',
}

const CARD_BORDER: Record<ReturnType<typeof getStatusLabel>, string> = {
  active: 'border-slate-700',
  'expiring-soon': 'border-yellow-500/40',
  expired: 'border-red-500/40',
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-')
  return `${d}.${m}.${y}`
}

export default function SubscriptionCard({ sub, onDelete, onUpdate, onNotificationsToggle }: SubscriptionCardProps) {
  const status = getStatusLabel(sub)

  function handleReminderToggle(checked: boolean) {
    const updated = { ...sub, reminderEnabled: checked }
    if (checked) downloadICS(updated)
    onUpdate(updated)
  }

  function handleDelete() {
    if (window.confirm(`"${sub.name}" wirklich löschen?`)) {
      onDelete(sub.id)
    }
  }

  return (
    <div className={`bg-slate-800 rounded-xl p-5 border ${CARD_BORDER[status]} space-y-4`}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <h3 className="font-semibold text-slate-100 truncate">{sub.name}</h3>
          <p className="text-sm text-slate-400">
            Endet am <span className="font-mono text-slate-300">{formatDate(sub.trialEnd)}</span>
          </p>
          {sub.cost > 0 && (
            <p className="text-sm text-slate-400">
              <span className="font-mono text-slate-300">
                {sub.cost.toFixed(2).replace('.', ',')} €
              </span>
              /Monat
            </p>
          )}
        </div>
        <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_BADGE[status]}`}>
          {STATUS_LABEL[status]}
        </span>
      </div>

      <div className="space-y-2 pt-2 border-t border-slate-700">
        <ToggleSwitch
          id={`ics-${sub.id}`}
          label="Kalender-Erinnerung"
          checked={sub.reminderEnabled}
          onChange={handleReminderToggle}
        />
        <ToggleSwitch
          id={`notif-${sub.id}`}
          label="Browser-Benachrichtigung"
          checked={sub.notificationsEnabled}
          onChange={(checked) => onNotificationsToggle(sub, checked)}
        />
      </div>

      <button
        onClick={handleDelete}
        className="w-full text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg px-3 py-1.5 transition-colors duration-150 border border-red-500/20 hover:border-red-500/40"
      >
        Abo löschen
      </button>
    </div>
  )
}
