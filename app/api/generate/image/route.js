import { NextResponse } from 'next/server'
import { generateImage } from '@/lib/gemini'

export async function POST(request) {
  try {
    const { prompt, brandName } = await request.json()

    if (!prompt) {
      return NextResponse.json({ success: false, error: 'Prompt is required' }, { status: 400 })
    }

    const result = await generateImage(prompt, { brandName })

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 })
    }

    return NextResponse.json({
      success:   true,
      imageData: result.imageData,
      mimeType:  result.mimeType,
      imageUrl:  result.imageUrl,
    })
  } catch (error) {
    console.error('Image generate API error:', error)
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}
