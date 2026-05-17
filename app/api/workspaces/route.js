import { NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase'

// GET all workspaces for user
export async function GET(request) {
  const supabase = createServerSupabase()
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('user_id')

    if (!userId) return NextResponse.json({ error: 'user_id required' }, { status: 400 })

    const { data, error } = await supabase
      .from('workspaces')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return NextResponse.json({ success: true, data })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}

// POST create workspace
export async function POST(request) {
  const supabase = createServerSupabase()
  try {
    const body = await request.json()
    const { data, error } = await supabase
      .from('workspaces')
      .insert(body)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ success: true, data }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}

// PATCH update workspace
export async function PATCH(request) {
  const supabase = createServerSupabase()
  try {
    const { id, ...updates } = await request.json()
    const { data, error } = await supabase
      .from('workspaces')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ success: true, data })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}

// DELETE workspace
export async function DELETE(request) {
  const supabase = createServerSupabase()
  try {
    const { id } = await request.json()
    const { error } = await supabase.from('workspaces').delete().eq('id', id)
    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
