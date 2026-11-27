import type { TransportMode } from '../types'
import { TRANSPORT_META } from '../types'

interface TransportModesProps {
  selected: TransportMode[]
  onToggle: (mode: TransportMode) => void
}

const ALL_MODES: TransportMode[] = ['train', 'bus', 'walk', 'bike']

export default function TransportModes({ selected, onToggle }: TransportModesProps) {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {ALL_MODES.map((mode) => {
          const active = selected.includes(mode)
          return (
            <button
              key={mode}
              type="button"
              onClick={() => onToggle(mode)}
              className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition active:scale-95 ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="text-base">{TRANSPORT_META[mode].icon}</span>
              {TRANSPORT_META[mode].label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
