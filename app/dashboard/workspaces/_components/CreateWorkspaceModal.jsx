'use client'

import { useState, useEffect } from 'react'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

const COLORS = ['#6272f5','#10b981','#f59e0b','#ef4444','#8b5cf6','#ec4899','#06b6d4','#84cc16']

const INDUSTRIES = [
  'E-commerce','Fashion & Apparel','Technology','Food & Beverage',
  'Health & Fitness','Real Estate','Finance','Education',
  'Travel & Tourism','Beauty & Cosmetics','Entertainment','Other',
]

const defaultForm = {
  name: '', brand_name: '', brand_description: '',
  target_audience: '', industry: '', color: '#6272f5',
}

export default function CreateWorkspaceModal({ isOpen, onClose, onSave, initialData, loading }) {
  const [form, setForm] = useState(defaultForm)

  useEffect(() => {
    setForm(initialData ? { ...defaultForm, ...initialData } : defaultForm)
  }, [initialData, isOpen])

  const update = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }))

  const handleSave = async () => {
    if (!form.name.trim()) return
    await onSave(form)
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Workspace' : 'New Workspace'}
      size="md"
    >
      <div className="space-y-4">
        <Input label="Workspace name *" placeholder="My Brand" value={form.name} onChange={update('name')} />
        <Input label="Brand name"       placeholder="Brand Inc." value={form.brand_name} onChange={update('brand_name')} />
        <Input
          label="Brand description"
          placeholder="What does your brand do?"
          value={form.brand_description}
          onChange={update('brand_description')}
          textarea
          rows={3}
        />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Target audience" placeholder="Young professionals" value={form.target_audience} onChange={update('target_audience')} />
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">Industry</label>
            <select
              value={form.industry}
              onChange={update('industry')}
              className="w-full h-11 rounded-xl border border-surface-200 bg-white px-3 text-sm text-surface-900 focus:border-brand-500 focus:ring-3 focus:ring-brand-100 outline-none"
            >
              <option value="">Select industry</option>
              {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
        </div>

        {/* Color picker */}
        <div>
          <label className="block text-sm font-medium text-surface-700 mb-2">Brand color</label>
          <div className="flex gap-2 flex-wrap">
            {COLORS.map(color => (
              <button
                key={color}
                onClick={() => setForm(p => ({ ...p, color }))}
                className="w-7 h-7 rounded-lg border-2 transition-all"
                style={{
                  background:   color,
                  borderColor:  form.color === color ? color : 'transparent',
                  boxShadow:    form.color === color ? `0 0 0 2px white, 0 0 0 4px ${color}` : 'none',
                  transform:    form.color === color ? 'scale(1.1)' : 'scale(1)',
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="secondary" onClick={onClose} className="flex-1">Cancel</Button>
          <Button onClick={handleSave} loading={loading} className="flex-1">
            {initialData ? 'Save changes' : 'Create workspace'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
