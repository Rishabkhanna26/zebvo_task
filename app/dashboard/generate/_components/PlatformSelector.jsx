'use client'

import { PLATFORMS } from '@/lib/gemini'
import { PLATFORM_COLORS } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function PlatformSelector({ value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-surface-700 mb-3">Platform / Content Type</label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {PLATFORMS.map(p => (
          <button
            key={p.value}
            onClick={() => onChange(p.value)}
            className={cn(
              'flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center',
              value === p.value
                ? 'border-brand-500 bg-brand-50'
                : 'border-surface-100 bg-white hover:border-surface-200 hover:bg-surface-50'
            )}
          >
            <span className="text-xl">{p.icon}</span>
            <span className={cn(
              'text-xs font-medium leading-tight',
              value === p.value ? 'text-brand-700' : 'text-surface-600'
            )}>
              {p.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
