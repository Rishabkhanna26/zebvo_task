'use client'

import { useState, useEffect, useCallback } from 'react'
import { contentQueries } from '@/lib/supabase'
import { useAuth } from './useAuth'
import toast from 'react-hot-toast'

export function useContent(filters = {}) {
  const { user } = useAuth()
  const [contents, setContents]   = useState([])
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState(null)
  const [generating, setGenerating] = useState(false)

  const fetchContents = useCallback(async () => {
    if (!user) return
    setLoading(true)
    setError(null)
    try {
      const data = await contentQueries.getAll(user.id, filters)
      setContents(data || [])
    } catch (err) {
      setError(err.message)
      toast.error('Failed to load content')
    } finally {
      setLoading(false)
    }
  }, [user, JSON.stringify(filters)])

  useEffect(() => {
    fetchContents()
  }, [user])

  const saveContent = useCallback(async (contentData) => {
    if (!user) return
    try {
      const saved = await contentQueries.create({ ...contentData, user_id: user.id })
      setContents(prev => [saved, ...prev])
      toast.success('Content saved!')
      return { success: true, content: saved }
    } catch (err) {
      toast.error('Failed to save content')
      return { success: false, error: err.message }
    }
  }, [user])

  const updateContent = useCallback(async (id, updates) => {
    try {
      const updated = await contentQueries.update(id, updates)
      setContents(prev => prev.map(c => c.id === id ? updated : c))
      toast.success('Content updated!')
      return { success: true, content: updated }
    } catch (err) {
      toast.error('Failed to update content')
      return { success: false, error: err.message }
    }
  }, [])

  const deleteContent = useCallback(async (id) => {
    try {
      await contentQueries.delete(id)
      setContents(prev => prev.filter(c => c.id !== id))
      toast.success('Content deleted')
      return { success: true }
    } catch (err) {
      toast.error('Failed to delete content')
      return { success: false, error: err.message }
    }
  }, [])

  return {
    contents,
    loading,
    error,
    generating,
    setGenerating,
    fetchContents,
    saveContent,
    updateContent,
    deleteContent,
  }
}
