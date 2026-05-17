'use client'

import { TONES } from '@/lib/gemini'
import { cn } from '@/lib/utils'

export default function ToneSelector({ value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-surface-700 mb-3">Tone / Style</label>
      <div className="flex flex-wrap gap-2">
        {TONES.map(t => (
          <button
            key={t.value}
            onClick={() => onChange(t.value)}
            className={cn(
              'flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 text-sm font-medium transition-all',
              value === t.value
                ? 'border-brand-500 bg-brand-600 text-white'
                : 'border-surface-100 bg-white text-surface-600 hover:border-surface-200 hover:bg-surface-50'
            )}
          >
            <span>{t.emoji}</span>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}
