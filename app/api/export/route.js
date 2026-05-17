import { NextResponse } from 'next/server'
import { createServerSupabase } from '@/lib/supabase'

// Server-side export as JSON (client handles PDF/MD/ZIP)
export async function POST(request) {
  const supabase = createServerSupabase()
  try {
    const { user_id, content_ids } = await request.json()

    if (!user_id) return NextResponse.json({ error: 'user_id required' }, { status: 400 })

    let query = supabase
      .from('contents')
      .select('*, workspaces(name, brand_name)')
      .eq('user_id', user_id)
      .order('created_at', { ascending: false })

    if (content_ids?.length) {
      query = query.in('id', content_ids)
    }

    const { data, error } = await query
    if (error) throw error

    return NextResponse.json({ success: true, data, count: data.length })
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
