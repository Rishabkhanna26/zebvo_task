'use client'

import { cn } from '@/lib/utils'
import { FileText, Hash, Archive } from 'lucide-react'

const OPTIONS = [
  {
    value:   'pdf',
    label:   'PDF Document',
    icon:    FileText,
    color:   'from-red-400 to-rose-500',
    bg:      'bg-red-50',
    border:  'border-red-200',
    desc:    'Formatted document, ready to share',
    ext:     '.pdf',
  },
  {
    value:   'markdown',
    label:   'Markdown File',
    icon:    Hash,
    color:   'from-indigo-400 to-brand-500',
    bg:      'bg-indigo-50',
    border:  'border-indigo-200',
    desc:    'Plain text with markdown formatting',
    ext:     '.md',
  },
  {
    value:   'zip',
    label:   'ZIP / JSON Bundle',
    icon:    Archive,
    color:   'from-amber-400 to-orange-500',
    bg:      'bg-amber-50',
    border:  'border-amber-200',
    desc:    'All content as JSON + individual .md files',
    ext:     '.zip',
  },
]

export default function ExportOptions({ value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-surface-700 mb-3">Export format</label>
      <div className="space-y-2">
        {OPTIONS.map(opt => {
          const Icon     = opt.icon
          const selected = value === opt.value
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={cn(
                'w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all',
                selected
                  ? `${opt.border} ${opt.bg}`
                  : 'border-surface-100 bg-white hover:border-surface-200 hover:bg-surface-50'
              )}
            >
              <div className={cn(
                'w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center shrink-0',
                opt.color
              )}>
                <Icon size={18} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={cn('text-sm font-semibold', selected ? 'text-surface-900' : 'text-surface-700')}>
                    {opt.label}
                  </p>
                  <span className="text-[10px] text-surface-400 bg-surface-100 px-1.5 py-0.5 rounded font-mono">
                    {opt.ext}
                  </span>
                </div>
                <p className="text-xs text-surface-400 mt-0.5">{opt.desc}</p>
              </div>
              <div className={cn(
                'w-4 h-4 rounded-full border-2 shrink-0 transition-all',
                selected ? 'border-brand-600 bg-brand-600' : 'border-surface-300'
              )}>
                {selected && <div className="w-full h-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
