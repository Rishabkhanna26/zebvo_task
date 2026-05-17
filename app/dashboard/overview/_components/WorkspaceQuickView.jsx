'use client'

import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'

export default function WorkspaceQuickView({ workspaces = [], loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5">
        <div className="shimmer h-5 w-28 rounded mb-4" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="shimmer h-14 rounded-xl mb-2" />
        ))}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-surface-900">Workspaces</h3>
        <Link href="/dashboard/workspaces" className="text-xs text-brand-600 hover:text-brand-700 flex items-center gap-1">
          Manage <ArrowRight size={12} />
        </Link>
      </div>

      {workspaces.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-2xl mb-2">🏢</p>
          <p className="text-sm text-surface-400 mb-3">No workspaces yet</p>
          <Link
            href="/dashboard/workspaces"
            className="inline-flex items-center gap-1.5 text-xs bg-brand-600 text-white px-3 py-1.5 rounded-lg hover:bg-brand-700 transition-colors"
          >
            <Plus size={12} /> Create workspace
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {workspaces.slice(0, 4).map((ws) => (
            <div
              key={ws.id}
              className="flex items-center gap-3 p-3 rounded-xl border border-surface-100 hover:border-brand-200 hover:bg-brand-50 transition-all cursor-pointer"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold shrink-0"
                style={{ background: ws.color || '#6272f5' }}
              >
                {ws.brand_name?.[0] || ws.name?.[0] || 'W'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-surface-900 truncate">{ws.name}</p>
                <p className="text-xs text-surface-400 truncate">{ws.industry || 'No industry set'}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
