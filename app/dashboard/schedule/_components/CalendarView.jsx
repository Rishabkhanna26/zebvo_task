'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PLATFORM_ICONS } from '@/lib/utils'

const DAYS   = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

export default function CalendarView({ schedules = [] }) {
  const today = new Date()
  const [current, setCurrent] = useState({ year: today.getFullYear(), month: today.getMonth() })

  const firstDay  = new Date(current.year, current.month, 1).getDay()
  const daysCount = new Date(current.year, current.month + 1, 0).getDate()
  const cells     = Array.from({ length: firstDay + daysCount }, (_, i) =>
    i < firstDay ? null : i - firstDay + 1
  )

  const prev = () => setCurrent(c => {
    const m = c.month === 0 ? 11 : c.month - 1
    const y = c.month === 0 ? c.year - 1 : c.year
    return { year: y, month: m }
  })
  const next = () => setCurrent(c => {
    const m = c.month === 11 ? 0 : c.month + 1
    const y = c.month === 11 ? c.year + 1 : c.year
    return { year: y, month: m }
  })

  const getSchedulesForDay = (day) => {
    if (!day) return []
    return schedules.filter(s => {
      const d = new Date(s.scheduled_at)
      return d.getFullYear() === current.year &&
             d.getMonth()    === current.month &&
             d.getDate()     === day
    })
  }

  const isToday = (day) =>
    day === today.getDate() &&
    current.month === today.getMonth() &&
    current.year  === today.getFullYear()

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-surface-100">
        <button onClick={prev} className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-500 transition-colors">
          <ChevronLeft size={18} />
        </button>
        <h3 className="font-semibold text-surface-900">
          {MONTHS[current.month]} {current.year}
        </h3>
        <button onClick={next} className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-500 transition-colors">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-surface-100">
        {DAYS.map(d => (
          <div key={d} className="py-2 text-center text-xs font-medium text-surface-400">{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {cells.map((day, idx) => {
          const daySchedules = getSchedulesForDay(day)
          return (
            <div
              key={idx}
              className={cn(
                'min-h-[72px] p-1.5 border-b border-r border-surface-50',
                'last:border-r-0',
                !day && 'bg-surface-50/50',
              )}
            >
              {day && (
                <>
                  <span className={cn(
                    'inline-flex w-6 h-6 items-center justify-center rounded-full text-xs font-medium mb-1',
                    isToday(day)
                      ? 'bg-brand-600 text-white'
                      : 'text-surface-600 hover:bg-surface-100'
                  )}>
                    {day}
                  </span>
                  <div className="space-y-0.5">
                    {daySchedules.slice(0, 2).map(s => (
                      <div
                        key={s.id}
                        className="flex items-center gap-0.5 bg-brand-50 text-brand-700 text-[10px] px-1 py-0.5 rounded truncate"
                      >
                        <span>{PLATFORM_ICONS[s.platform] || '📄'}</span>
                        <span className="truncate capitalize">{s.platform}</span>
                      </div>
                    ))}
                    {daySchedules.length > 2 && (
                      <div className="text-[10px] text-surface-400 pl-1">+{daySchedules.length - 2} more</div>
                    )}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
