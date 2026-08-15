import type { LucideIcon } from 'lucide-react'
import { CalendarDays, Clock3, MapPin } from 'lucide-react'

export const EVENT_INFO: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: CalendarDays, label: 'Date', value: '18.08.2026' },
  { icon: Clock3, label: 'Time', value: '2:00 PM' },
  { icon: MapPin, label: 'Venue', value: 'Auditorium' },
]