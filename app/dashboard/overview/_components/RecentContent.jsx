'use client'

import Link from 'next/link'
import { formatRelativeTime, PLATFORM_ICONS, PLATFORM_COLORS } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function RecentContent({ contents = [], loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5">
        <div className="shimmer h-5 w-32 rounded mb-4" />
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-3 mb-3">
            <div className="shimmer w-9 h-9 rounded-xl" />
            <div className="flex-1">
              <div className="shimmer h-4 w-3/4 rounded mb-1.5" />
              <div className="shimmer h-3 w-1/2 rounded" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-surface-900">Recent Content</h3>
        <Link href="/dashboard/content" className="text-xs text-brand-600 hover:text-brand-700 flex items-center gap-1">
          View all <ArrowRight size={12} />
        </Link>
      </div>

      {contents.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-3xl mb-2">✨</p>
          <p className="text-sm text-surface-400">No content yet. Start generating!</p>
          <Link href="/dashboard/generate" className="text-xs text-brand-600 hover:underline mt-1 block">
            Generate content →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {contents.slice(0, 6).map((item) => (
            <div key={item.id} className="flex items-start gap-3 p-2 rounded-xl hover:bg-surface-50 transition-colors">
              <div className={cn(
                'w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center text-base shrink-0',
                PLATFORM_COLORS[item.platform] || 'from-surface-200 to-surface-300'
              )}>
                {PLATFORM_ICONS[item.platform] || '📄'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-surface-800 truncate capitalize">
                  {item.platform} · {item.tone}
                </p>
                <p className="text-xs text-surface-400 truncate mt-0.5">
                  {item.generated_content?.slice(0, 60)}...
                </p>
              </div>
              <span className="text-[10px] text-surface-300 shrink-0 mt-0.5">
                {formatRelativeTime(item.created_at)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
