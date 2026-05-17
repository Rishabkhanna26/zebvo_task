'use client'

import { cn } from '@/lib/utils'
import { TrendingUp } from 'lucide-react'

export default function StatsCard({ label, value, icon, color = 'brand', trend, loading }) {
  const colors = {
    brand:   { bg: 'bg-brand-50',   text: 'text-brand-600',   icon: 'bg-brand-100'   },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: 'bg-emerald-100' },
    purple:  { bg: 'bg-purple-50',  text: 'text-purple-600',  icon: 'bg-purple-100'  },
    amber:   { bg: 'bg-amber-50',   text: 'text-amber-600',   icon: 'bg-amber-100'   },
  }
  const c = colors[color] || colors.brand

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5">
        <div className="shimmer h-4 w-24 rounded-lg mb-4" />
        <div className="shimmer h-8 w-16 rounded-lg mb-2" />
        <div className="shimmer h-3 w-20 rounded-lg" />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5 hover:shadow-card-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-xl', c.icon)}>
          {icon}
        </div>
        {trend !== undefined && (
          <div className="flex items-center gap-1 text-emerald-600 text-xs font-medium bg-emerald-50 px-2 py-1 rounded-full">
            <TrendingUp size={12} />
            +{trend}%
          </div>
        )}
      </div>
      <p className={cn('text-3xl font-bold', c.text)}>{value}</p>
      <p className="text-sm text-surface-400 mt-1">{label}</p>
    </div>
  )
}
