'use client'

import { cn } from '@/lib/utils'

const variants = {
  primary:   'bg-brand-600 hover:bg-brand-700 text-white shadow-sm hover:shadow-glow active:scale-[0.98]',
  secondary: 'bg-surface-100 hover:bg-surface-200 text-surface-800 border border-surface-200',
  ghost:     'hover:bg-surface-100 text-surface-700',
  danger:    'bg-red-500 hover:bg-red-600 text-white',
  outline:   'border border-brand-300 text-brand-600 hover:bg-brand-50',
}

const sizes = {
  sm:  'px-3 py-1.5 text-sm gap-1.5 rounded-lg',
  md:  'px-4 py-2 text-sm gap-2 rounded-xl',
  lg:  'px-6 py-3 text-base gap-2.5 rounded-xl',
  xl:  'px-8 py-4 text-lg gap-3 rounded-2xl',
  icon:'p-2 rounded-xl',
}

export default function Button({
  children,
  variant = 'primary',
  size    = 'md',
  loading = false,
  disabled,
  className,
  leftIcon,
  rightIcon,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer select-none',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
        variants[variant] || variants.primary,
        sizes[size]        || sizes.md,
        className
      )}
      {...props}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {leftIcon}
          {children}
          {rightIcon}
        </>
      )}
    </button>
  )
}
