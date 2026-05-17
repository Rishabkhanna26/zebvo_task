'use client'

import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { PLATFORMS } from '@/lib/gemini'
import { Calendar, Clock, ChevronDown } from 'lucide-react'

export default function ScheduleForm({ contents = [], workspaces = [], onSchedule, loading }) {
  const [form, setForm] = useState({
    content_id:   '',
    platform:     'instagram',
    workspace_id: '',
    date:         '',
    time:         '',
    notes:        '',
  })

  const update = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.date || !form.time) return
    const scheduled_at = new Date(`${form.date}T${form.time}`).toISOString()

    // Strip UI-only fields and convert empty FK strings to null
    const { date, time, ...rest } = form
    const payload = {
      ...rest,
      scheduled_at,
      content_id:   rest.content_id   || null,
      workspace_id: rest.workspace_id || null,
    }

    await onSchedule(payload)
    setForm({ content_id: '', platform: 'instagram', workspace_id: '', date: '', time: '', notes: '' })
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5 space-y-4">
      <h3 className="font-semibold text-surface-900">Schedule a Post</h3>

      {/* Platform */}
      <div>
        <label className="block text-sm font-medium text-surface-700 mb-2">Platform</label>
        <div className="relative">
          <select
            value={form.platform}
            onChange={update('platform')}
            className="w-full h-11 pl-4 pr-10 rounded-xl border border-surface-200 bg-white text-sm text-surface-900 focus:border-brand-500 focus:ring-3 focus:ring-brand-100 outline-none appearance-none"
          >
            {PLATFORMS.map(p => (
              <option key={p.value} value={p.value}>{p.icon} {p.label}</option>
            ))}
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
        </div>
      </div>

      {/* Link saved content */}
      {contents.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-surface-700 mb-2">Link saved content (optional)</label>
          <div className="relative">
            <select
              value={form.content_id}
              onChange={update('content_id')}
              className="w-full h-11 pl-4 pr-10 rounded-xl border border-surface-200 bg-white text-sm text-surface-900 focus:border-brand-500 focus:ring-3 focus:ring-brand-100 outline-none appearance-none"
            >
              <option value="">— None —</option>
              {contents.map(c => (
                <option key={c.id} value={c.id}>
                  [{c.platform}] {c.generated_content?.slice(0, 50)}...
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
          </div>
        </div>
      )}

      {/* Date & Time */}
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Date"
          type="date"
          min={today}
          value={form.date}
          onChange={update('date')}
          leftIcon={<Calendar size={14} />}
        />
        <Input
          label="Time"
          type="time"
          value={form.time}
          onChange={update('time')}
          leftIcon={<Clock size={14} />}
        />
      </div>

      <Input
        label="Notes (optional)"
        placeholder="Any notes about this post..."
        value={form.notes}
        onChange={update('notes')}
        textarea
        rows={2}
      />

      <Button
        onClick={handleSubmit}
        loading={loading}
        disabled={!form.date || !form.time}
        className="w-full"
      >
        Schedule Post
      </Button>
    </div>
  )
}
