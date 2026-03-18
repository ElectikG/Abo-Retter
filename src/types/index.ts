export interface Subscription {
  id: string
  name: string
  cost: number
  trialEnd: string
  reminderEnabled: boolean
  notificationsEnabled: boolean
  createdAt: string
}

export type SubscriptionInput = Omit<Subscription, 'id' | 'createdAt'>
