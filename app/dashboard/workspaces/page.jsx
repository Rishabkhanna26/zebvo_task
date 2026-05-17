'use client'

import { useState } from 'react'
import { useWorkspace } from '@/hooks/useWorkspace'
import WorkspaceCard from './_components/WorkspaceCard'
import CreateWorkspaceModal from './_components/CreateWorkspaceModal'
import Button from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/index'
import { Plus, Briefcase } from 'lucide-react'

export default function WorkspacesPage() {
  const { workspaces, loading, createWorkspace, updateWorkspace, deleteWorkspace } = useWorkspace()
  const [modalOpen, setModalOpen]       = useState(false)
  const [editTarget, setEditTarget]     = useState(null)
  const [saving, setSaving]             = useState(false)

  const handleSave = async (form) => {
    setSaving(true)
    if (editTarget) {
      await updateWorkspace(editTarget.id, form)
    } else {
      await createWorkspace(form)
    }
    setSaving(false)
    setEditTarget(null)
  }

  const handleEdit = (workspace) => {
    setEditTarget(workspace)
    setModalOpen(true)
  }

  const handleClose = () => {
    setModalOpen(false)
    setEditTarget(null)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-surface-900">Your Workspaces</h2>
          <p className="text-sm text-surface-400 mt-0.5">Manage brands and projects</p>
        </div>
        <Button leftIcon={<Plus size={16} />} onClick={() => setModalOpen(true)}>
          New Workspace
        </Button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-surface-100 h-48 shimmer" />
          ))}
        </div>
      ) : workspaces.length === 0 ? (
        <EmptyState
          icon={<Briefcase size={24} className="text-surface-300" />}
          title="No workspaces yet"
          description="Create your first workspace to start generating content for your brand."
          action={
            <Button leftIcon={<Plus size={16} />} onClick={() => setModalOpen(true)}>
              Create workspace
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workspaces.map(ws => (
            <WorkspaceCard
              key={ws.id}
              workspace={ws}
              onEdit={handleEdit}
              onDelete={deleteWorkspace}
            />
          ))}

          {/* Add new card */}
          <button
            onClick={() => setModalOpen(true)}
            className="border-2 border-dashed border-surface-200 rounded-2xl p-8 text-center hover:border-brand-300 hover:bg-brand-50 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-surface-100 group-hover:bg-brand-100 flex items-center justify-center mx-auto mb-3 transition-colors">
              <Plus size={20} className="text-surface-400 group-hover:text-brand-600" />
            </div>
            <p className="text-sm font-medium text-surface-500 group-hover:text-brand-600">Add workspace</p>
          </button>
        </div>
      )}

      <CreateWorkspaceModal
        isOpen={modalOpen}
        onClose={handleClose}
        onSave={handleSave}
        initialData={editTarget}
        loading={saving}
      />
    </div>
  )
}
