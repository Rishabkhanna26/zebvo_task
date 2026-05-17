'use client'

import { useState, useMemo } from 'react'
import { useContent } from '@/hooks/useContent'
import ContentCard from './_components/ContentCard'
import ContentFilters from './_components/ContentFilters'
import { EmptyState, LoadingPage } from '@/components/ui/index'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { FileText, Plus, Wand2 } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function ContentPage() {
  const { contents, loading, updateContent, deleteContent } = useContent()
  const [filters,   setFilters]   = useState({ search: '', platform: '', status: '' })
  const [editItem,  setEditItem]  = useState(null)
  const [editText,  setEditText]  = useState('')
  const [saving,    setSaving]    = useState(false)

  const filtered = useMemo(() => {
    return contents.filter(c => {
      if (filters.platform && c.platform !== filters.platform) return false
      if (filters.status   && c.status   !== filters.status)   return false
      if (filters.search   && !c.generated_content?.toLowerCase().includes(filters.search.toLowerCase())) return false
      return true
    })
  }, [contents, filters])

  const handleEdit = (item) => {
    setEditItem(item)
    setEditText(item.generated_content)
  }

  const handleSaveEdit = async () => {
    setSaving(true)
    await updateContent(editItem.id, { generated_content: editText })
    setSaving(false)
    setEditItem(null)
  }

  const handleStatusChange = async (id, status) => {
    await updateContent(id, { status })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-surface-900">Content Library</h2>
          <p className="text-sm text-surface-400 mt-0.5">{contents.length} piece{contents.length !== 1 ? 's' : ''} total</p>
        </div>
        <Link href="/dashboard/generate">
          <Button leftIcon={<Wand2 size={16} />}>Generate more</Button>
        </Link>
      </div>

      {/* Filters */}
      <ContentFilters filters={filters} onChange={setFilters} />

      {/* Content */}
      {loading ? (
        <LoadingPage />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<FileText size={24} className="text-surface-300" />}
          title={contents.length === 0 ? "No content yet" : "No results found"}
          description={contents.length === 0
            ? "Generate your first piece of content to get started."
            : "Try adjusting your filters or search term."
          }
          action={contents.length === 0 && (
            <Link href="/dashboard/generate">
              <Button leftIcon={<Plus size={16} />}>Generate content</Button>
            </Link>
          )}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(item => (
            <ContentCard
              key={item.id}
              content={item}
              onEdit={handleEdit}
              onDelete={deleteContent}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {/* Edit Modal */}
      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="Edit content" size="lg">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-surface-400 bg-surface-50 px-3 py-2 rounded-lg">
            <span className="capitalize">{editItem?.platform}</span>
            <span>·</span>
            <span className="capitalize">{editItem?.tone}</span>
          </div>
          <textarea
            value={editText}
            onChange={e => setEditText(e.target.value)}
            rows={10}
            className="w-full rounded-2xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-900 focus:border-brand-500 focus:ring-3 focus:ring-brand-100 outline-none resize-none content-body"
          />
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setEditItem(null)} className="flex-1">Cancel</Button>
            <Button onClick={handleSaveEdit} loading={saving} className="flex-1">Save changes</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
