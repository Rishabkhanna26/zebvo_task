'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'
import {
  LayoutDashboard, Briefcase, Wand2, FileText,
  Calendar, Download, LogOut, Zap, ChevronRight,
  Settings, Menu, X
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { label: 'Overview',    href: '/dashboard/overview',    icon: LayoutDashboard },
  { label: 'Workspaces',  href: '/dashboard/workspaces',  icon: Briefcase       },
  { label: 'Generate',    href: '/dashboard/generate',    icon: Wand2           },
  { label: 'Content',     href: '/dashboard/content',     icon: FileText        },
  { label: 'Schedule',    href: '/dashboard/schedule',    icon: Calendar        },
  { label: 'Export',      href: '/dashboard/export',      icon: Download        },
]

function NavItem({ item, collapsed }) {
  const pathname = usePathname()
  const active   = pathname.startsWith(item.href)
  const Icon     = item.icon

  return (
    <Link
      href={item.href}
      className={cn(
        'group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
        'text-sm font-medium',
        active
          ? 'bg-brand-600 text-white shadow-glow'
          : 'text-surface-500 hover:text-surface-900 hover:bg-surface-50'
      )}
    >
      <Icon size={18} className={cn('shrink-0', active ? 'text-white' : 'text-surface-400 group-hover:text-brand-600')} />
      {!collapsed && <span className="truncate">{item.label}</span>}
      {!collapsed && active && <ChevronRight size={14} className="ml-auto opacity-60" />}
    </Link>
  )
}

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user, signOut } = useAuth()

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && (
        <div
          className="fixed inset-0 bg-surface-950/40 backdrop-blur-sm z-20 lg:hidden"
          onClick={() => setCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        'fixed left-0 top-0 h-full z-30 flex flex-col',
        'bg-white border-r border-surface-100 transition-all duration-300',
        collapsed ? 'w-0 overflow-hidden lg:w-[72px]' : 'w-[240px]'
      )}>
        {/* Logo */}
        <div className={cn(
          'flex items-center gap-3 px-4 py-5 border-b border-surface-100',
          collapsed && 'justify-center px-2'
        )}>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          {!collapsed && (
            <div>
              <span className="font-bold text-surface-900 text-lg leading-none">Zebvo</span>
              <p className="text-[10px] text-surface-400 leading-none mt-0.5">AI Content Studio</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
          {navItems.map(item => (
            <NavItem key={item.href} item={item} collapsed={collapsed} />
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-surface-100 space-y-1">
          {!collapsed && user && (
            <div className="flex items-center gap-3 px-3 py-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-semibold text-sm shrink-0">
                {user.email?.[0]?.toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-surface-800 truncate">
                  {user.user_metadata?.full_name || 'User'}
                </p>
                <p className="text-[10px] text-surface-400 truncate">{user.email}</p>
              </div>
            </div>
          )}
          <button
            onClick={signOut}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl',
              'text-sm font-medium text-surface-400 hover:text-red-500 hover:bg-red-50 transition-all',
              collapsed && 'justify-center'
            )}
          >
            <LogOut size={18} className="shrink-0" />
            {!collapsed && 'Sign out'}
          </button>
        </div>
      </aside>
    </>
  )
}
