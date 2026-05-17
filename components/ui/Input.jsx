'use client'

import { cn } from '@/lib/utils'

export default function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  className,
  containerClass,
  textarea = false,
  rows     = 4,
  ...props
}) {
  const baseClass = cn(
    'w-full bg-white border text-surface-900 placeholder-surface-400',
    'transition-all duration-200 outline-none',
    'focus:border-brand-500 focus:ring-3 focus:ring-brand-100',
    error
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-surface-200 hover:border-surface-300',
    leftIcon  ? 'pl-10' : 'pl-4',
    rightIcon ? 'pr-10' : 'pr-4',
    textarea  ? 'py-3 rounded-2xl resize-none' : 'py-2.5 rounded-xl h-11',
    className
  )

  return (
    <div className={cn('flex flex-col gap-1.5', containerClass)}>
      {label && (
        <label className="text-sm font-medium text-surface-700">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none">
            {leftIcon}
          </span>
        )}
        {textarea ? (
          <textarea rows={rows} className={baseClass} {...props} />
        ) : (
          <input className={baseClass} {...props} />
        )}
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400">
            {rightIcon}
          </span>
        )}
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      {hint && !error && <p className="text-xs text-surface-400">{hint}</p>}
    </div>
  )
}
