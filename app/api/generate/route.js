import { NextResponse } from 'next/server'
import { generateContent, regenerateContent } from '@/lib/gemini'

export async function POST(request) {
  try {
    const body = await request.json()
    const {
      platform,
      tone,
      userPrompt,
      brandName,
      brandDescription,
      targetAudience,
      industry,
      previousContent,
    } = body

    if (!platform || !tone) {
      return NextResponse.json(
        { success: false, error: 'Platform and tone are required' },
        { status: 400 }
      )
    }

    const params = { platform, tone, userPrompt, brandName, brandDescription, targetAudience, industry }

    const result = previousContent
      ? await regenerateContent(params, previousContent)
      : await generateContent(params)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, content: result.content, tokensUsed: result.tokensUsed })
  } catch (error) {
    console.error('Generate API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
