'use client'

import { useState } from 'react'
import { formatDate } from '@/lib/utils'
import { MoreVertical, Edit2, Trash2, Wand2 } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function WorkspaceCard({ workspace, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="group relative bg-white rounded-2xl border border-surface-100 shadow-card hover:shadow-card-md hover:border-surface-200 transition-all duration-200 overflow-hidden">
      {/* Color bar */}
      <div
        className="h-2 w-full"
        style={{ background: workspace.color || '#6272f5' }}
      />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-sm"
              style={{ background: workspace.color || '#6272f5' }}
            >
              {workspace.brand_name?.[0] || workspace.name?.[0] || 'W'}
            </div>
            <div>
              <h3 className="font-semibold text-surface-900 leading-tight">{workspace.name}</h3>
              <p className="text-xs text-surface-400">{workspace.industry || 'No industry'}</p>
            </div>
          </div>

          {/* Menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 opacity-0 group-hover:opacity-100 transition-all"
            >
              <MoreVertical size={16} />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-8 z-20 bg-white rounded-xl border border-surface-100 shadow-card-md py-1 min-w-[140px]">
                  <button
                    onClick={() => { onEdit(workspace); setMenuOpen(false) }}
                    className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-surface-700 hover:bg-surface-50"
                  >
                    <Edit2 size={14} /> Edit
                  </button>
                  <button
                    onClick={() => { onDelete(workspace.id); setMenuOpen(false) }}
                    className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-2 mb-4">
          {workspace.brand_name && (
            <div>
              <p className="text-[10px] font-medium text-surface-400 uppercase tracking-wide">Brand</p>
              <p className="text-sm text-surface-700">{workspace.brand_name}</p>
            </div>
          )}
          {workspace.brand_description && (
            <div>
              <p className="text-[10px] font-medium text-surface-400 uppercase tracking-wide">Description</p>
              <p className="text-sm text-surface-500 line-clamp-2">{workspace.brand_description}</p>
            </div>
          )}
          {workspace.target_audience && (
            <div>
              <p className="text-[10px] font-medium text-surface-400 uppercase tracking-wide">Audience</p>
              <p className="text-sm text-surface-500">{workspace.target_audience}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-surface-100">
          <p className="text-[10px] text-surface-300">{formatDate(workspace.created_at)}</p>
          <Link
            href={`/dashboard/generate?workspace=${workspace.id}`}
            className="flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 px-2.5 py-1.5 rounded-lg transition-colors"
          >
            <Wand2 size={12} /> Generate
          </Link>
        </div>
      </div>
    </div>
  )
}
