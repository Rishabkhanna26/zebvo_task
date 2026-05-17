'use client'

import { useState } from 'react'
import { Copy, Trash2, Edit3, MoreVertical, RefreshCw, CheckCheck } from 'lucide-react'
import { Badge } from '@/components/ui/index'
import { formatRelativeTime, PLATFORM_ICONS, PLATFORM_COLORS, truncate } from '@/lib/utils'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'

const statusVariant = {
  draft:     'default',
  approved:  'success',
  published: 'brand',
  archived:  'warning',
}

export default function ContentCard({ content, onDelete, onEdit, onStatusChange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied,   setCopied]   = useState(false)
  const [expanded, setExpanded] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content.generated_content)
    setCopied(true)
    toast.success('Copied!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card hover:shadow-card-md transition-all duration-200 overflow-hidden">
      {/* Top color bar */}
      <div className={cn('h-1 w-full bg-gradient-to-r', PLATFORM_COLORS[content.platform] || 'from-surface-200 to-surface-300')} />

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className={cn(
              'w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center text-base',
              PLATFORM_COLORS[content.platform] || 'from-surface-100 to-surface-200'
            )}>
              {PLATFORM_ICONS[content.platform] || '📄'}
            </div>
            <div>
              <p className="text-sm font-semibold text-surface-800 capitalize">{content.platform}</p>
              <p className="text-xs text-surface-400 capitalize">{content.tone} · {formatRelativeTime(content.created_at)}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Badge variant={statusVariant[content.status] || 'default'} dot>
              {content.status}
            </Badge>

            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 transition-colors"
              >
                <MoreVertical size={14} />
              </button>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 top-8 z-20 bg-white rounded-xl border border-surface-100 shadow-card-md py-1 min-w-[160px]">
                    <button onClick={() => { handleCopy(); setMenuOpen(false) }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-surface-700 hover:bg-surface-50">
                      <Copy size={13} /> Copy content
                    </button>
                    <button onClick={() => { onEdit(content); setMenuOpen(false) }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-surface-700 hover:bg-surface-50">
                      <Edit3 size={13} /> Edit
                    </button>
                    {content.status !== 'approved' && (
                      <button onClick={() => { onStatusChange(content.id, 'approved'); setMenuOpen(false) }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-emerald-600 hover:bg-emerald-50">
                        <CheckCheck size={13} /> Approve
                      </button>
                    )}
                    <button onClick={() => { onDelete(content.id); setMenuOpen(false) }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-500 hover:bg-red-50">
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="mb-3">
          <p className="text-sm text-surface-600 leading-relaxed content-body">
            {expanded ? content.generated_content : truncate(content.generated_content, 140)}
          </p>
          {content.generated_content?.length > 140 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-brand-600 hover:text-brand-700 mt-1"
            >
              {expanded ? 'Show less' : 'Show more'}
            </button>
          )}
        </div>

        {/* Workspace tag */}
        {content.workspaces?.name && (
          <div className="flex items-center gap-1.5 mb-3">
            <div className="w-3 h-3 rounded-sm bg-brand-400" />
            <span className="text-xs text-surface-400">{content.workspaces.name}</span>
          </div>
        )}

        {/* Footer actions */}
        <div className="flex items-center gap-2 pt-3 border-t border-surface-50">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-surface-400 hover:text-brand-600 transition-colors"
          >
            {copied ? <CheckCheck size={13} /> : <Copy size={13} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <span className="text-surface-200">·</span>
          <button
            onClick={() => onEdit(content)}
            className="flex items-center gap-1.5 text-xs text-surface-400 hover:text-brand-600 transition-colors"
          >
            <Edit3 size={13} /> Edit
          </button>
        </div>
      </div>
    </div>
  )
}
