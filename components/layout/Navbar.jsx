'use client'

import { usePathname } from 'next/navigation'
import { Menu, Bell, Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTheme } from '@/components/ThemeProvider'

const pageTitles = {
  '/dashboard':            { title: 'Dashboard',   subtitle: 'Welcome back 👋' },
  '/dashboard/overview':   { title: 'Overview',    subtitle: 'Your activity at a glance' },
  '/dashboard/workspaces': { title: 'Workspaces',  subtitle: 'Manage your brands' },
  '/dashboard/generate':   { title: 'Generate',    subtitle: 'Create AI-powered content' },
  '/dashboard/content':    { title: 'Content',     subtitle: 'Manage your saved content' },
  '/dashboard/schedule':   { title: 'Schedule',    subtitle: 'Plan your posts' },
  '/dashboard/export':     { title: 'Export',      subtitle: 'Download your content' },
}

export default function Navbar({ sidebarCollapsed, setSidebarCollapsed }) {
  const pathname = usePathname()
  const page = pageTitles[pathname] || pageTitles['/dashboard']
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-surface-100">
      <div className="flex items-center gap-4 px-4 lg:px-6 h-16">
        {/* Hamburger */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-2 rounded-xl hover:bg-surface-100 text-surface-500 transition-colors"
        >
          <Menu size={20} />
        </button>

        {/* Page title */}
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-surface-900 leading-none">{page.title}</h1>
          <p className="text-xs text-surface-400 mt-0.5">{page.subtitle}</p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="relative w-14 h-7 rounded-full border border-surface-200 bg-surface-100 hover:border-brand-400 transition-all duration-300 flex items-center px-1"
          >
            <div className={cn(
              'absolute w-5 h-5 rounded-full shadow-sm transition-all duration-300 flex items-center justify-center',
              theme === 'dark'
                ? 'translate-x-7 bg-brand-600'
                : 'translate-x-0 bg-white'
            )}>
              {theme === 'dark'
                ? <Moon size={11} className="text-white" />
                : <Sun  size={11} className="text-amber-500" />
              }
            </div>
            {/* Track icons */}
            <Sun  size={11} className="text-amber-400 ml-0.5" />
            <Moon size={11} className="text-surface-400 ml-auto mr-0.5" />
          </button>

          <button className="p-2 rounded-xl hover:bg-surface-100 text-surface-400 transition-colors">
            <Bell size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}
