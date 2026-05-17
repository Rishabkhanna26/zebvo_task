'use client'

import { cn } from '@/lib/utils'

const badgeVariants = {
  default:  'bg-surface-100 text-surface-600',
  brand:    'bg-brand-100 text-brand-700',
  success:  'bg-emerald-100 text-emerald-700',
  warning:  'bg-amber-100 text-amber-700',
  danger:   'bg-red-100 text-red-700',
  purple:   'bg-purple-100 text-purple-700',
}

export function Badge({ children, variant = 'default', className, dot }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full',
      badgeVariants[variant],
      className
    )}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', {
        'bg-surface-400': variant === 'default',
        'bg-brand-500':   variant === 'brand',
        'bg-emerald-500': variant === 'success',
        'bg-amber-500':   variant === 'warning',
        'bg-red-500':     variant === 'danger',
        'bg-purple-500':  variant === 'purple',
      })} />}
      {children}
    </span>
  )
}

export function LoadingSpinner({ size = 'md', className }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-10 h-10', xl: 'w-16 h-16' }
  return (
    <div className={cn(
      'border-2 border-surface-200 border-t-brand-500 rounded-full animate-spin',
      sizes[size],
      className
    )} />
  )
}

export function LoadingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <LoadingSpinner size="lg" />
      <p className="text-sm text-surface-400 animate-pulse">Loading...</p>
    </div>
  )
}

export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && (
        <div className="w-16 h-16 rounded-2xl bg-surface-50 border border-surface-100 flex items-center justify-center text-3xl mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-surface-800 mb-2">{title}</h3>
      {description && <p className="text-sm text-surface-400 max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  )
}

export function Card({ children, className, hover = false }) {
  return (
    <div className={cn(
      'bg-white rounded-2xl border border-surface-100 shadow-card',
      hover && 'hover:shadow-card-md hover:border-surface-200 transition-all duration-200 cursor-pointer',
      className
    )}>
      {children}
    </div>
  )
}
