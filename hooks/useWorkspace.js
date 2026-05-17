'use client'

import { useState, useEffect, useCallback } from 'react'
import { workspaceQueries } from '@/lib/supabase'
import { useAuth } from './useAuth'
import toast from 'react-hot-toast'

export function useWorkspace() {
  const { user } = useAuth()
  const [workspaces, setWorkspaces] = useState([])
  const [activeWorkspace, setActiveWorkspace] = useState(null)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)

  const fetchWorkspaces = useCallback(async () => {
    if (!user) return
    setLoading(true)
    setError(null)
    try {
      const data = await workspaceQueries.getAll(user.id)
      setWorkspaces(data || [])
      if (data?.length && !activeWorkspace) {
        setActiveWorkspace(data[0])
      }
    } catch (err) {
      setError(err.message)
      toast.error('Failed to load workspaces')
    } finally {
      setLoading(false)
    }
  }, [user, activeWorkspace])

  useEffect(() => {
    fetchWorkspaces()
  }, [user])

  const createWorkspace = useCallback(async (data) => {
    if (!user) return
    setLoading(true)
    try {
      const workspace = await workspaceQueries.create({ ...data, user_id: user.id })
      setWorkspaces(prev => [workspace, ...prev])
      setActiveWorkspace(workspace)
      toast.success('Workspace created!')
      return { success: true, workspace }
    } catch (err) {
      toast.error('Failed to create workspace')
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [user])

  const updateWorkspace = useCallback(async (id, updates) => {
    setLoading(true)
    try {
      const workspace = await workspaceQueries.update(id, updates)
      setWorkspaces(prev => prev.map(w => w.id === id ? workspace : w))
      if (activeWorkspace?.id === id) setActiveWorkspace(workspace)
      toast.success('Workspace updated!')
      return { success: true, workspace }
    } catch (err) {
      toast.error('Failed to update workspace')
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [activeWorkspace])

  const deleteWorkspace = useCallback(async (id) => {
    setLoading(true)
    try {
      await workspaceQueries.delete(id)
      setWorkspaces(prev => prev.filter(w => w.id !== id))
      if (activeWorkspace?.id === id) {
        const remaining = workspaces.filter(w => w.id !== id)
        setActiveWorkspace(remaining[0] || null)
      }
      toast.success('Workspace deleted')
      return { success: true }
    } catch (err) {
      toast.error('Failed to delete workspace')
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [activeWorkspace, workspaces])

  return {
    workspaces,
    activeWorkspace,
    setActiveWorkspace,
    loading,
    error,
    fetchWorkspaces,
    createWorkspace,
    updateWorkspace,
    deleteWorkspace,
  }
}
