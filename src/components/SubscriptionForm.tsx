import { useState } from 'react'
import type { SubscriptionInput } from '../types'

interface SubscriptionFormProps {
  onAdd: (input: SubscriptionInput) => void
}

interface FormErrors {
  name?: string
  trialEnd?: string
}

export default function SubscriptionForm({ onAdd }: SubscriptionFormProps) {
  const [name, setName] = useState('')
  const [trialEnd, setTrialEnd] = useState('')
  const [cost, setCost] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})

  function validate(): FormErrors {
    const errs: FormErrors = {}
    if (!name.trim()) {
      errs.name = 'Bitte gib einen Abo-Namen ein.'
    } else if (name.trim().length > 50) {
      errs.name = 'Der Name darf maximal 50 Zeichen lang sein.'
    }
    if (!trialEnd) {
      errs.trialEnd = 'Bitte wähle ein Ablaufdatum.'
    } else {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (new Date(trialEnd) < today) {
        errs.trialEnd = 'Das Ablaufdatum darf nicht in der Vergangenheit liegen.'
      }
    }
    return errs
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    onAdd({
      name: name.trim(),
      trialEnd,
      cost: cost === '' ? 0 : parseFloat(cost),
      reminderEnabled: true,
      notificationsEnabled: true,
    })
    setName('')
    setTrialEnd('')
    setCost('')
    setErrors({})
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-slate-800 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-slate-100">Neues Abo hinzufügen</h2>

      <div className="space-y-1">
        <label htmlFor="sub-name" className="block text-sm text-slate-300">
          Abo-Name <span className="text-red-400">*</span>
        </label>
        <input
          id="sub-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={50}
          placeholder="z. B. Netflix"
          className="w-full bg-slate-700 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-slate-600 focus:outline-none focus:border-indigo-500"
        />
        {errors.name && <p className="text-red-400 text-xs">{errors.name}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="sub-expiry" className="block text-sm text-slate-300">
          Testphase endet am <span className="text-red-400">*</span>
        </label>
        <input
          id="sub-expiry"
          type="date"
          value={trialEnd}
          onChange={(e) => setTrialEnd(e.target.value)}
          className="w-full bg-slate-700 text-slate-100 rounded-lg px-3 py-2 text-sm border border-slate-600 focus:outline-none focus:border-indigo-500"
        />
        {errors.trialEnd && <p className="text-red-400 text-xs">{errors.trialEnd}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="sub-cost" className="block text-sm text-slate-300">
          Kosten (€/Monat)
        </label>
        <input
          id="sub-cost"
          type="number"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          min={0}
          step={0.01}
          placeholder="z. B. 9.99"
          className="w-full bg-slate-700 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-slate-600 focus:outline-none focus:border-indigo-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg px-4 py-2 text-sm transition-colors duration-150"
      >
        Abo hinzufügen
      </button>
    </form>
  )
}
