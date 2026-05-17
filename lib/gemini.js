import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// TEXT GENERATION MODEL
const textModel = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

// IMAGE GENERATION MODEL (Gemini — commented out, using Pollinations.ai instead)
// const imageModel = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-preview-image-generation' })

// PROMPT BUILDERS

function buildContentPrompt({ platform, tone, contentType, brandName, brandDescription, targetAudience, industry, userPrompt }) {
  const platformGuides = {
    instagram:  'Instagram caption (150-200 chars, engaging, visual, emoji-friendly)',
    linkedin:   'LinkedIn post (professional, insightful, 150-300 words)',
    twitter:    'Twitter/X thread (5-7 tweets, punchy, under 280 chars each)',
    hashtags:   '20-30 relevant hashtags (mix of niche and popular)',
    carousel:   'Carousel slide texts (5-7 slides with title + body per slide)',
    marketing:  'Short marketing copy (headline + 2-3 punchy lines)',
    campaign:   'Campaign idea (concept, hook, key messages, CTA suggestions)',
    script:     'Short-form video/reel script (60-90 seconds, hook + content + CTA)',
  }

  const toneGuides = {
    professional: 'formal, authoritative, trustworthy',
    funny:        'witty, humorous, light-hearted with clever wordplay',
    luxury:       'sophisticated, exclusive, aspirational, premium feel',
    casual:       'friendly, conversational, relatable, everyday language',
    bold:         'confident, direct, powerful, action-oriented',
    inspiring:    'motivational, uplifting, positive, energetic',
    educational:  'informative, clear, structured, value-driven',
  }

  return `
You are an expert social media content strategist and copywriter.

BRAND CONTEXT:
- Brand Name: ${brandName || 'Not specified'}
- Brand Description: ${brandDescription || 'Not specified'}
- Target Audience: ${targetAudience || 'General audience'}
- Industry: ${industry || 'General'}

TASK:
Generate a ${platformGuides[platform] || platform} 
Tone: ${toneGuides[tone] || tone}
${userPrompt ? `Additional context: ${userPrompt}` : ''}

RULES:
- Be creative, specific, and on-brand
- Make it feel authentic, not AI-generated
- Include relevant emojis where appropriate for the platform
- Return ONLY the content, no explanations or meta-commentary
- Format clearly with proper line breaks
`
}

// MAIN GENERATE FUNCTION

export async function generateContent(params) {
  try {
    const prompt = buildContentPrompt(params)
    const result = await textModel.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return {
      success: true,
      content: text.trim(),
      tokensUsed: response.usageMetadata?.totalTokenCount || 0,
    }
  } catch (error) {
    console.error('Gemini text generation error:', error)
    return {
      success: false,
      error: error.message || 'Failed to generate content',
    }
  }
}

// REGENERATE WITH VARIATION

export async function regenerateContent(params, previousContent) {
  try {
    const basePrompt = buildContentPrompt(params)
    const prompt = `${basePrompt}

IMPORTANT: Here is the previous version — generate something DIFFERENT and BETTER:
---
${previousContent}
---
Create a fresh variation with a different angle, hook, or structure.`

    const result = await textModel.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return {
      success: true,
      content: text.trim(),
    }
  } catch (error) {
    console.error('Gemini regenerate error:', error)
    return {
      success: false,
      error: error.message || 'Failed to regenerate content',
    }
  }
}

// ============================================
// IMAGE GENERATION via Pollinations.ai (free, no API key needed)
// ============================================

export async function generateImage(prompt, brandContext = {}) {
  try {
    const enhancedPrompt = [
      'professional social media banner',
      brandContext.brandName ? `for brand: ${brandContext.brandName}` : '',
      'modern clean marketing visual',
      prompt,
    ].filter(Boolean).join(', ')

    const encodedPrompt = encodeURIComponent(enhancedPrompt)
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true`

    // Verify the URL is reachable by fetching it
    const res = await fetch(imageUrl)
    if (!res.ok) throw new Error('Pollinations image generation failed')

    // Convert response to base64 so the existing UI (which expects base64) keeps working
    const arrayBuffer = await res.arrayBuffer()
    const base64 = Buffer.from(arrayBuffer).toString('base64')

    return {
      success:   true,
      imageData: base64,
      mimeType:  'image/jpeg',
      imageUrl,  // also expose the direct URL as a convenience
    }
  } catch (error) {
    console.error('Pollinations image generation error:', error)
    return {
      success: false,
      error: error.message || 'Failed to generate image',
    }
  }
}

// HASHTAG GENERATION (standalone)

export async function generateHashtags(context) {
  try {
    const prompt = `Generate 25 highly relevant hashtags for:
Content: ${context.content}
Platform: ${context.platform || 'Instagram'}
Industry: ${context.industry || 'General'}
Brand: ${context.brandName || 'Brand'}

Rules:
- Mix popular (1M+ posts), medium (100K-1M), and niche (<100K) hashtags
- Return ONLY hashtags separated by spaces, nothing else
- Start each with #`

    const result = await textModel.generateContent(prompt)
    const response = await result.response
    return {
      success: true,
      hashtags: response.text().trim(),
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

export const PLATFORMS = [
  { value: 'instagram',  label: 'Instagram',   icon: '📸' },
  { value: 'linkedin',   label: 'LinkedIn',     icon: '💼' },
  { value: 'twitter',    label: 'Twitter / X',  icon: '🐦' },
  { value: 'hashtags',   label: 'Hashtags',     icon: '#️⃣' },
  { value: 'carousel',   label: 'Carousel',     icon: '🎠' },
  { value: 'marketing',  label: 'Marketing Copy', icon: '📣' },
  { value: 'campaign',   label: 'Campaign Idea', icon: '🚀' },
  { value: 'script',     label: 'Reel Script',  icon: '🎬' },
]

export const TONES = [
  { value: 'professional', label: 'Professional', emoji: '👔' },
  { value: 'funny',        label: 'Funny',        emoji: '😄' },
  { value: 'luxury',       label: 'Luxury',       emoji: '✨' },
  { value: 'casual',       label: 'Casual',       emoji: '👋' },
  { value: 'bold',         label: 'Bold',         emoji: '💪' },
  { value: 'inspiring',    label: 'Inspiring',    emoji: '🌟' },
  { value: 'educational',  label: 'Educational',  emoji: '📚' },
]
