'use client'

import { PLATFORMS } from '@/lib/gemini'
import { cn } from '@/lib/utils'
import { Search } from 'lucide-react'

const STATUSES = [
  { value: '', label: 'All status' },
  { value: 'draft',     label: 'Draft'     },
  { value: 'approved',  label: 'Approved'  },
  { value: 'published', label: 'Published' },
  { value: 'archived',  label: 'Archived'  },
]

export default function ContentFilters({ filters, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px]">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
        <input
          type="text"
          placeholder="Search content..."
          value={filters.search || ''}
          onChange={e => onChange({ ...filters, search: e.target.value })}
          className="w-full h-9 pl-9 pr-4 bg-white border border-surface-200 rounded-xl text-sm text-surface-900 placeholder-surface-400 focus:border-brand-500 focus:ring-3 focus:ring-brand-100 outline-none"
        />
      </div>

      {/* Platform filter */}
      <select
        value={filters.platform || ''}
        onChange={e => onChange({ ...filters, platform: e.target.value })}
        className="h-9 px-3 pr-8 bg-white border border-surface-200 rounded-xl text-sm text-surface-700 focus:border-brand-500 outline-none appearance-none cursor-pointer"
      >
        <option value="">All platforms</option>
        {PLATFORMS.map(p => <option key={p.value} value={p.value}>{p.icon} {p.label}</option>)}
      </select>

      {/* Status filter */}
      <select
        value={filters.status || ''}
        onChange={e => onChange({ ...filters, status: e.target.value })}
        className="h-9 px-3 pr-8 bg-white border border-surface-200 rounded-xl text-sm text-surface-700 focus:border-brand-500 outline-none appearance-none cursor-pointer"
      >
        {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
    </div>
  )
}
