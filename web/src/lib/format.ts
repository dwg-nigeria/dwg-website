const TZ = 'Africa/Lagos'

export function formatDate(iso?: string, opts: Intl.DateTimeFormatOptions = {}) {
  if (!iso) return ''
  // Date-only strings (YYYY-MM-DD) are treated as calendar dates, not UTC midnight
  const d = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(`${iso}T12:00:00Z`) : new Date(iso)
  return new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ, ...opts}).format(d)
}

export function formatTime(iso?: string) {
  if (!iso) return ''
  return new Intl.DateTimeFormat('en-GB', {hour: '2-digit', minute: '2-digit', timeZone: TZ}).format(new Date(iso))
}

export function formatBytes(bytes?: number) {
  if (!bytes) return ''
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export const RESOURCE_TYPES: Record<string, string> = {
  report: 'Report',
  assessment: 'Assessment',
  guidance: 'Tool or guidance',
  minutes: 'Meeting minutes',
  presentation: 'Presentation',
  brief: 'Advocacy brief',
  tor: 'Terms of Reference',
}

export const EVENT_TYPES: Record<string, string> = {
  coordination: 'Coordination meeting',
  'international-day': 'International day',
  training: 'Training',
  workshop: 'Workshop',
  other: 'Event',
}

export const ORG_TYPES: Record<string, string> = {
  opd: 'Organisation of Persons with Disabilities',
  nngo: 'National NGO',
  ingo: 'International NGO',
  government: 'Government',
  un: 'UN agency',
  donor: 'Donor',
  academic: 'Academic / research',
  other: 'Other',
}

export function isUpcoming(start?: string, end?: string) {
  const ref = end || start
  return !!ref && new Date(ref).getTime() >= Date.now()
}
