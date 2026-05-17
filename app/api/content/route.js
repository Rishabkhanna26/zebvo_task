import { NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase'

export async function GET(request) {
  const supabase = createServerSupabase()
  try {
    const { searchParams } = new URL(request.url)
    const userId      = searchParams.get('user_id')
    const workspaceId = searchParams.get('workspace_id')
    const platform    = searchParams.get('platform')
    const status      = searchParams.get('status')

    if (!userId) return NextResponse.json({ error: 'user_id required' }, { status: 400 })

    let query = supabase
      .from('contents')
      .select('*, workspaces(name, brand_name)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (workspaceId) query = query.eq('workspace_id', workspaceId)
    if (platform)    query = query.eq('platform', platform)
    if (status)      query = query.eq('status', status)

    const { data, error } = await query
    if (error) throw error
    return NextResponse.json({ success: true, data })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}

export async function POST(request) {
  const supabase = createServerSupabase()
  try {
    const body = await request.json()
    const { data, error } = await supabase
      .from('contents')
      .insert(body)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ success: true, data }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}

export async function PATCH(request) {
  const supabase = createServerSupabase()
  try {
    const { id, ...updates } = await request.json()
    const { data, error } = await supabase
      .from('contents')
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

export async function DELETE(request) {
  const supabase = createServerSupabase()
  try {
    const { id } = await request.json()
    const { error } = await supabase.from('contents').delete().eq('id', id)
    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
