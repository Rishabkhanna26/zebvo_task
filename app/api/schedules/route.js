import { NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase'

export async function GET(request) {
  const supabase = createServerSupabase()
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('user_id')
    if (!userId) return NextResponse.json({ error: 'user_id required' }, { status: 400 })

    const { data, error } = await supabase
      .from('schedules')
      .select('*, contents(generated_content, platform), workspaces(name)')
      .eq('user_id', userId)
      .order('scheduled_at', { ascending: true })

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
      .from('schedules')
      .insert(body)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ success: true, data }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}

export async function DELETE(request) {
  const supabase = createServerSupabase()
  try {
    const { id } = await request.json()
    const { error } = await supabase.from('schedules').delete().eq('id', id)
    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
