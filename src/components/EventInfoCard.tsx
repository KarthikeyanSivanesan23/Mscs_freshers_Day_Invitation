import type { LucideIcon } from 'lucide-react'

type EventInfoCardProps = {
  icon: LucideIcon
  label: string
  value: string
}

export function EventInfoCard({ icon: Icon, label, value }: EventInfoCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 backdrop-blur-xl transition-colors duration-300 hover:border-amber-400/40 dark:border-white/10 dark:bg-[#07101f]/45 dark:hover:border-amber-300/30">
      <div className="mb-2 flex items-center gap-2 text-amber-500 dark:text-amber-300">
        <Icon size={18} aria-hidden="true" />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-white/45">
          {label}
        </span>
      </div>
      <div className="text-sm font-bold text-slate-900 dark:text-white">{value}</div>
    </div>
  )
}