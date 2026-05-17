import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabasePublicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabasePublicKey) {
  throw new Error('Missing Supabase environment variables. Check your .env.local file. Provide NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (or NEXT_PUBLIC_SUPABASE_ANON_KEY).')
}

// Client-side Supabase instance (uses public/publishable key)
export const supabase = createClient(supabaseUrl, supabasePublicKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
})

// Server-side Supabase instance (uses service role key - server only)
export function createServerSupabase() {
  return createClient(
    supabaseUrl,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  )
}

// DATABASE HELPERS

// Get current user session
export async function getSession() {
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error) throw error
  return session
}

// Get current user
export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error) throw error
  return user
}

// WORKSPACE QUERIES

export const workspaceQueries = {
  getAll: async (userId) => {
    const { data, error } = await supabase
      .from('workspaces')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data
  },

  getById: async (id) => {
    const { data, error } = await supabase
      .from('workspaces')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  create: async (workspace) => {
    const { data, error } = await supabase
      .from('workspaces')
      .insert(workspace)
      .select()
      .single()
    if (error) throw error
    return data
  },

  update: async (id, updates) => {
    const { data, error } = await supabase
      .from('workspaces')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data
  },

  delete: async (id) => {
    const { error } = await supabase
      .from('workspaces')
      .delete()
      .eq('id', id)
    if (error) throw error
  },
}

// CONTENT QUERIES

export const contentQueries = {
  getAll: async (userId, filters = {}) => {
    let query = supabase
      .from('contents')
      .select('*, workspaces(name, brand_name)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (filters.workspace_id) query = query.eq('workspace_id', filters.workspace_id)
    if (filters.platform)     query = query.eq('platform', filters.platform)
    if (filters.status)       query = query.eq('status', filters.status)

    const { data, error } = await query
    if (error) throw error
    return data
  },

  getById: async (id) => {
    const { data, error } = await supabase
      .from('contents')
      .select('*, workspaces(*)')
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  create: async (content) => {
    const { data, error } = await supabase
      .from('contents')
      .insert(content)
      .select()
      .single()
    if (error) throw error
    return data
  },

  update: async (id, updates) => {
    const { data, error } = await supabase
      .from('contents')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data
  },

  delete: async (id) => {
    const { error } = await supabase
      .from('contents')
      .delete()
      .eq('id', id)
    if (error) throw error
  },
}

// SCHEDULE QUERIES

export const scheduleQueries = {
  getAll: async (userId) => {
    const { data, error } = await supabase
      .from('schedules')
      .select('*, contents(*), workspaces(name)')
      .eq('user_id', userId)
      .order('scheduled_at', { ascending: true })
    if (error) throw error
    return data
  },

  create: async (schedule) => {
    const { data, error } = await supabase
      .from('schedules')
      .insert(schedule)
      .select()
      .single()
    if (error) throw error
    return data
  },

  delete: async (id) => {
    const { error } = await supabase
      .from('schedules')
      .delete()
      .eq('id', id)
    if (error) throw error
  },
}

// STATS QUERIES

export const statsQueries = {
  getDashboardStats: async (userId) => {
    const [workspaces, contents, schedules] = await Promise.all([
      supabase.from('workspaces').select('id', { count: 'exact' }).eq('user_id', userId),
      supabase.from('contents').select('id, platform, created_at', { count: 'exact' }).eq('user_id', userId),
      supabase.from('schedules').select('id', { count: 'exact' }).eq('user_id', userId),
    ])

    return {
      workspaceCount:  workspaces.count || 0,
      contentCount:    contents.count  || 0,
      scheduleCount:   schedules.count || 0,
      recentContents:  contents.data?.slice(0, 5) || [],
    }
  },
}
