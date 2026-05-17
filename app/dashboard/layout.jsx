'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import Navbar  from '@/components/layout/Navbar'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import { Mail, Phone, X, MessageCircleHeart } from 'lucide-react'

function ContactWidget() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Contact options */}
      {open && (
        <div className="bg-white rounded-2xl border border-surface-100 shadow-xl p-4 w-64 animate-fade-in">
          <p className="text-xs font-semibold text-surface-400 uppercase tracking-wide mb-3">Get in touch</p>
          <div className="space-y-2">
            <a
              href="mailto:rishabkhanna26@gmail.com"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-brand-50 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0">
                <Mail size={15} className="text-brand-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-surface-700 group-hover:text-brand-600 transition-colors">Email me</p>
                <p className="text-[11px] text-surface-400 truncate">rishabkhanna26@gmail.com</p>
              </div>
            </a>
            <a
              href="tel:+918708767499"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-emerald-50 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <Phone size={15} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-xs font-semibold text-surface-700 group-hover:text-emerald-600 transition-colors">Call me</p>
                <p className="text-[11px] text-surface-400">+91 8708767499</p>
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Trigger button */}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center gap-2 px-4 py-2.5 rounded-full shadow-lg text-sm font-medium transition-all duration-200',
          open
            ? 'bg-surface-800 text-white hover:bg-surface-900'
            : 'bg-gradient-to-r from-brand-600 to-purple-600 text-white hover:shadow-xl hover:scale-105'
        )}
      >
        {open ? (
          <><X size={15} /> Close</>
        ) : (
          <><MessageCircleHeart size={15} /> Hi! Liked the Task?</>
        )}
      </button>
    </div>
  )
}

export default function DashboardLayout({ children }) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
          <p className="text-sm text-surface-400">Loading your workspace...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-surface-50">
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

      {/* Main content */}
      <div className={cn(
        'transition-all duration-300 min-h-screen flex flex-col',
        sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[240px]'
      )}>
        <Navbar
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
        />
        <main className="flex-1 p-4 lg:p-6 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>

      <ContactWidget />
    </div>
  )
}
