'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { statsQueries, contentQueries } from '@/lib/supabase'
import StatsCard from './_components/StatsCard'
import RecentContent from './_components/RecentContent'
import WorkspaceQuickView from './_components/WorkspaceQuickView'
import { workspaceQueries } from '@/lib/supabase'
import Link from 'next/link'
import { Wand2, Calendar, Download } from 'lucide-react'

export default function OverviewPage() {
  const { user } = useAuth()
  const [stats,      setStats]      = useState(null)
  const [contents,   setContents]   = useState([])
  const [workspaces, setWorkspaces] = useState([])
  const [loading,    setLoading]    = useState(true)

  useEffect(() => {
    if (!user) return
    Promise.all([
      statsQueries.getDashboardStats(user.id),
      contentQueries.getAll(user.id),
      workspaceQueries.getAll(user.id),
    ]).then(([s, c, w]) => {
      setStats(s)
      setContents(c)
      setWorkspaces(w)
    }).finally(() => setLoading(false))
  }, [user])

  const quickActions = [
    { label: 'Generate Content', href: '/dashboard/generate', icon: Wand2,    color: 'from-brand-500 to-brand-700',    desc: 'Create AI content' },
    { label: 'Schedule Post',    href: '/dashboard/schedule', icon: Calendar,  color: 'from-emerald-500 to-teal-600',   desc: 'Plan your posts'   },
    { label: 'Export Content',   href: '/dashboard/export',   icon: Download,  color: 'from-purple-500 to-indigo-600',  desc: 'Download & share'  },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-purple-700 rounded-3xl p-6 lg:p-8 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-10 w-40 h-40 bg-white rounded-full blur-2xl" />
          <div className="absolute -bottom-8 right-40 w-32 h-32 bg-purple-300 rounded-full blur-2xl" />
        </div>
        <div className="relative">
          <p className="text-brand-200 text-sm font-medium mb-1">👋 Welcome back!</p>
          <h2 className="text-2xl lg:text-3xl font-bold mb-1">
            {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Creator'}
          </h2>
          <p className="text-brand-200 text-sm">Here's what's happening with your content</p>
        </div>

        {/* Quick Actions */}
        <div className="relative mt-6 flex flex-wrap gap-3">
          {quickActions.map((a) => {
            const Icon = a.icon
            return (
              <Link
                key={a.href}
                href={a.href}
                className="flex items-center gap-2.5 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-2.5 transition-all group"
              >
                <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${a.color} flex items-center justify-center shadow-sm`}>
                  <Icon size={14} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white leading-none">{a.label}</p>
                  <p className="text-[10px] text-brand-200 mt-0.5">{a.desc}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Workspaces"    value={stats?.workspaceCount  ?? 0} icon="🏢" color="brand"   loading={loading} />
        <StatsCard label="Total Content" value={stats?.contentCount    ?? 0} icon="📝" color="purple"  loading={loading} />
        <StatsCard label="Scheduled"     value={stats?.scheduleCount   ?? 0} icon="📅" color="emerald" loading={loading} />
        <StatsCard label="This Month"    value={contents.filter(c => {
          const d = new Date(c.created_at)
          const now = new Date()
          return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
        }).length}                                                            icon="🔥" color="amber"   loading={loading} />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentContent contents={contents} loading={loading} />
        </div>
        <div>
          <WorkspaceQuickView workspaces={workspaces} loading={loading} />
        </div>
      </div>
    </div>
  )
}
