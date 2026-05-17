'use client'

import { useState } from 'react'
import { Copy, Save, RefreshCw, CheckCheck, Download } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/index'
import { PLATFORM_ICONS } from '@/lib/utils'
import toast from 'react-hot-toast'

export default function GeneratedOutput({ content, platform, tone, onSave, onRegenerate, saving, generating }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    toast.success('Copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  if (!content && !generating) return null

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-surface-100 bg-surface-50">
        <div className="flex items-center gap-2">
          <span className="text-lg">{PLATFORM_ICONS[platform] || '📄'}</span>
          <div>
            <p className="text-sm font-semibold text-surface-800 capitalize">{platform} Content</p>
            <p className="text-xs text-surface-400 capitalize">{tone} tone</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success" dot>Generated</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {generating ? (
          <div className="space-y-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="shimmer h-4 rounded" style={{ width: `${80 - i * 8}%` }} />
            ))}
          </div>
        ) : (
          <p className="content-body text-surface-700 text-sm leading-relaxed">{content}</p>
        )}
      </div>

      {/* Actions */}
      {!generating && content && (
        <div className="flex flex-wrap items-center gap-2 px-5 py-4 border-t border-surface-100 bg-surface-50">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            leftIcon={copied ? <CheckCheck size={14} /> : <Copy size={14} />}
          >
            {copied ? 'Copied!' : 'Copy'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onRegenerate}
            loading={generating}
            leftIcon={<RefreshCw size={14} />}
          >
            Regenerate
          </Button>
          <div className="ml-auto">
            <Button
              size="sm"
              onClick={onSave}
              loading={saving}
              leftIcon={<Save size={14} />}
            >
              Save content
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
