'use client'

import { Trash2, Clock, ExternalLink } from 'lucide-react'
import { formatDateTime, PLATFORM_ICONS, PLATFORM_COLORS } from '@/lib/utils'
import { Badge } from '@/components/ui/index'
import { cn } from '@/lib/utils'

const statusVariant = {
  pending:   'warning',
  posted:    'success',
  failed:    'danger',
  cancelled: 'default',
}

export default function ScheduledList({ schedules = [], onDelete, loading }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-surface-100 p-4 flex gap-3">
            <div className="shimmer w-10 h-10 rounded-xl" />
            <div className="flex-1 space-y-2">
              <div className="shimmer h-4 w-1/3 rounded" />
              <div className="shimmer h-3 w-1/2 rounded" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (schedules.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-surface-100 p-8 text-center">
        <p className="text-3xl mb-2">📅</p>
        <p className="text-sm font-medium text-surface-600 mb-1">No scheduled posts yet</p>
        <p className="text-xs text-surface-400">Use the form to schedule your first post</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {schedules.map(s => {
        const scheduledDate = new Date(s.scheduled_at)
        const isPast        = scheduledDate < new Date()

        return (
          <div
            key={s.id}
            className={cn(
              'bg-white rounded-2xl border shadow-card p-4',
              'flex items-start gap-3 group transition-all hover:shadow-card-md',
              isPast && s.status === 'pending' ? 'border-amber-200' : 'border-surface-100'
            )}
          >
            {/* Platform icon */}
            <div className={cn(
              'w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-lg shrink-0',
              PLATFORM_COLORS[s.platform] || 'from-surface-100 to-surface-200'
            )}>
              {PLATFORM_ICONS[s.platform] || '📄'}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-sm font-semibold text-surface-800 capitalize">{s.platform}</span>
                <Badge variant={statusVariant[s.status] || 'default'} dot>{s.status}</Badge>
                {isPast && s.status === 'pending' && (
                  <Badge variant="warning">Overdue</Badge>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-xs text-surface-400 mb-1">
                <Clock size={11} />
                <span>{formatDateTime(s.scheduled_at)}</span>
              </div>

              {s.notes && (
                <p className="text-xs text-surface-500 mt-1 truncate">{s.notes}</p>
              )}

              {s.contents?.generated_content && (
                <p className="text-xs text-surface-400 mt-1 truncate italic">
                  &ldquo;{s.contents.generated_content.slice(0, 80)}…&rdquo;
                </p>
              )}
            </div>

            {/* Delete */}
            <button
              onClick={() => onDelete(s.id)}
              className="p-1.5 rounded-lg text-surface-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all shrink-0"
            >
              <Trash2 size={14} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
