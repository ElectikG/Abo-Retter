import type { Subscription } from '../types'

function toICSDate(isoDate: string): string {
  return isoDate.replace(/-/g, '')
}

export function generateICS(sub: Subscription): string {
  const dtStart = toICSDate(sub.trialEnd)
  const dtEnd = toICSDate(sub.trialEnd)
  const now = new Date().toISOString().replace(/[-:.]/g, '').slice(0, 15) + 'Z'
  const uid = `${sub.id}@abo-retter`
  const costFormatted = sub.cost.toFixed(2).replace('.', ',')

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Abo-Retter//DE',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:Abo-Retter: ${sub.name} läuft ab`,
    `DESCRIPTION:Deine Testphase für ${sub.name} (${costFormatted} €/Monat) endet heute. Jetzt kündigen?`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:Erinnerung: ${sub.name} Testphase endet in 48 Stunden`,
    'TRIGGER:-P2D',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export function downloadICS(sub: Subscription): void {
  const icsString = generateICS(sub)
  const blob = new Blob([icsString], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `abo-retter-${sub.name.toLowerCase().replace(/\s+/g, '-')}.ics`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
