'use client'

import { PLATFORM_ICONS, PLATFORM_COLORS, truncate } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { CheckSquare, Square } from 'lucide-react'

export default function ExportPreview({ contents = [], selected, onToggle, onSelectAll }) {
  const allSelected = selected.length === contents.length && contents.length > 0

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-surface-100 bg-surface-50">
        <div className="flex items-center gap-2">
          <button onClick={onSelectAll} className="text-brand-600 hover:text-brand-700">
            {allSelected
              ? <CheckSquare size={18} />
              : <Square size={18} className="text-surface-300" />
            }
          </button>
          <span className="text-sm font-medium text-surface-700">
            {selected.length} of {contents.length} selected
          </span>
        </div>
        {selected.length > 0 && (
          <span className="text-xs text-brand-600 font-medium bg-brand-50 px-2 py-1 rounded-lg">
            {selected.length} item{selected.length !== 1 ? 's' : ''} to export
          </span>
        )}
      </div>

      {/* List */}
      <div className="divide-y divide-surface-50 max-h-[420px] overflow-y-auto">
        {contents.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-2xl mb-2">📭</p>
            <p className="text-sm text-surface-400">No content to export yet</p>
          </div>
        ) : (
          contents.map(item => {
            const isSelected = selected.includes(item.id)
            return (
              <div
                key={item.id}
                onClick={() => onToggle(item.id)}
                className={cn(
                  'flex items-start gap-3 p-4 cursor-pointer transition-colors',
                  isSelected ? 'bg-brand-50' : 'hover:bg-surface-50'
                )}
              >
                <div className="mt-0.5">
                  {isSelected
                    ? <CheckSquare size={16} className="text-brand-600" />
                    : <Square size={16} className="text-surface-300" />
                  }
                </div>
                <div className={cn(
                  'w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center text-sm shrink-0',
                  PLATFORM_COLORS[item.platform] || 'from-surface-100 to-surface-200'
                )}>
                  {PLATFORM_ICONS[item.platform] || '📄'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-surface-700 capitalize mb-0.5">
                    {item.platform} · {item.tone}
                  </p>
                  <p className="text-xs text-surface-400 leading-relaxed">
                    {truncate(item.generated_content, 100)}
                  </p>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
