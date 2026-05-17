'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'

export function useAuth() {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signUp = useCallback(async ({ email, password, fullName }) => {
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      })
      if (error) throw error
      // Try to sign in the user immediately after signup (if your Supabase
      // project is configured to allow immediate login). If email
      // confirmation is required, fall back to instructing the user to verify.
      try {
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({ email, password })
        if (signInError) {
          toast.success('Account created! Check your email to verify.')
          return { success: true, data }
        }
        toast.success('Account created and signed in!')
        router.push('/dashboard')
        return { success: true, data: signInData }
      } catch (e) {
        toast.success('Account created! Check your email to verify.')
        return { success: true, data }
      }
    } catch (error) {
      toast.error(error.message || 'Sign up failed')
      return { success: false, error }
    } finally {
      setLoading(false)
    }
  }, [])

  const signIn = useCallback(async ({ email, password }) => {
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      toast.success('Welcome back!')
      router.push('/dashboard')
      return { success: true, data }
    } catch (error) {
      toast.error(error.message || 'Sign in failed')
      return { success: false, error }
    } finally {
      setLoading(false)
    }
  }, [router])

  const signOut = useCallback(async () => {
    try {
      await supabase.auth.signOut()
      toast.success('Signed out successfully')
      router.push('/login')
    } catch (error) {
      toast.error('Sign out failed')
    }
  }, [router])

  return { user, loading, signUp, signIn, signOut }
}
