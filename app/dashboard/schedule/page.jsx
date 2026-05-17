'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { scheduleQueries, contentQueries } from '@/lib/supabase'
import { useWorkspace } from '@/hooks/useWorkspace'
import ScheduleForm  from './_components/ScheduleForm'
import ScheduledList from './_components/ScheduledList'
import CalendarView  from './_components/CalendarView'
import { LayoutList, CalendarDays } from 'lucide-react'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'

export default function SchedulePage() {
  const { user }        = useAuth()
  const { workspaces }  = useWorkspace()
  const [schedules,  setSchedules]  = useState([])
  const [contents,   setContents]   = useState([])
  const [loading,    setLoading]    = useState(true)
  const [saving,     setSaving]     = useState(false)
  const [view,       setView]       = useState('list') // 'list' | 'calendar'

  useEffect(() => {
    if (!user) return
    Promise.all([
      scheduleQueries.getAll(user.id),
      contentQueries.getAll(user.id),
    ]).then(([s, c]) => {
      setSchedules(s || [])
      setContents(c  || [])
    }).finally(() => setLoading(false))
  }, [user])

  const handleSchedule = async (form) => {
    setSaving(true)
    try {
      const schedule = await scheduleQueries.create({ ...form, user_id: user.id })
      setSchedules(prev => [schedule, ...prev])
      toast.success('Post scheduled!')
    } catch (err) {
      toast.error('Failed to schedule post')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await scheduleQueries.delete(id)
      setSchedules(prev => prev.filter(s => s.id !== id))
      toast.success('Schedule removed')
    } catch {
      toast.error('Failed to remove schedule')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-surface-900">Content Schedule</h2>
          <p className="text-sm text-surface-400 mt-0.5">Plan and manage your posting calendar</p>
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-1 bg-surface-100 p-1 rounded-xl">
          <button
            onClick={() => setView('list')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
              view === 'list'
                ? 'bg-white text-surface-900 shadow-card'
                : 'text-surface-500 hover:text-surface-700'
            )}
          >
            <LayoutList size={15} /> List
          </button>
          <button
            onClick={() => setView('calendar')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
              view === 'calendar'
                ? 'bg-white text-surface-900 shadow-card'
                : 'text-surface-500 hover:text-surface-700'
            )}
          >
            <CalendarDays size={15} /> Calendar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Form */}
        <div className="xl:col-span-1">
          <ScheduleForm
            contents={contents}
            workspaces={workspaces}
            onSchedule={handleSchedule}
            loading={saving}
          />

          {/* Stats */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: 'Pending',    count: schedules.filter(s => s.status === 'pending').length,   color: 'text-amber-600',   bg: 'bg-amber-50'   },
              { label: 'Posted',     count: schedules.filter(s => s.status === 'posted').length,    color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Total',      count: schedules.length,                                        color: 'text-brand-600',   bg: 'bg-brand-50'   },
            ].map(stat => (
              <div key={stat.label} className={cn('rounded-xl p-3 text-center', stat.bg)}>
                <p className={cn('text-xl font-bold', stat.color)}>{stat.count}</p>
                <p className="text-xs text-surface-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="xl:col-span-2">
          {view === 'list' ? (
            <ScheduledList
              schedules={schedules}
              onDelete={handleDelete}
              loading={loading}
            />
          ) : (
            <CalendarView schedules={schedules} />
          )}
        </div>
      </div>
    </div>
  )
}
