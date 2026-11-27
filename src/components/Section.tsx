import type { ReactNode } from 'react'

interface SectionProps {
  icon: string
  title: string
  subtitle?: string
  /** Tailwind classes for the icon chip background/text, e.g. "bg-sky-100 text-sky-600". */
  accent: string
  action?: ReactNode
  children: ReactNode
  className?: string
}

export default function Section({
  icon,
  title,
  subtitle,
  accent,
  action,
  children,
  className = '',
}: SectionProps) {
  return (
    <section className={`surface animate-rise p-5 sm:p-6 ${className}`}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg ring-1 ring-slate-200 ${accent}`}
          >
            {icon}
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
            )}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}
