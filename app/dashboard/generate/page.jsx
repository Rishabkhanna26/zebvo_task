'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useWorkspace } from '@/hooks/useWorkspace'
import { useContent } from '@/hooks/useContent'
import PlatformSelector from './_components/PlatformSelector'
import ToneSelector from './_components/ToneSelector'
import GeneratedOutput from './_components/GeneratedOutput'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Wand2, ChevronDown, ImageIcon } from 'lucide-react'
import toast from 'react-hot-toast'

export default function GeneratePage() {
  const searchParams = useSearchParams()
  const wsParam = searchParams.get('workspace')

  const { workspaces, activeWorkspace, setActiveWorkspace } = useWorkspace()
  const { saveContent } = useContent()

  const [platform,   setPlatform]   = useState('instagram')
  const [tone,       setTone]       = useState('professional')
  const [prompt,     setPrompt]     = useState('')
  const [generated,  setGenerated]  = useState('')
  const [generating, setGenerating] = useState(false)
  const [saving,     setSaving]     = useState(false)
  const [genImage,   setGenImage]   = useState(false)
  const [imageData,  setImageData]  = useState(null)

  useEffect(() => {
    if (wsParam && workspaces.length) {
      const ws = workspaces.find(w => String(w.id) === String(wsParam))
      if (ws) setActiveWorkspace(ws)
    }
  }, [wsParam, workspaces])

  const handleGenerate = async () => {
    if (!activeWorkspace) {
      toast.error('Please select a workspace first')
      return
    }
    setGenerating(true)
    setGenerated('')
    setImageData(null)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform,
          tone,
          userPrompt:       prompt,
          brandName:        activeWorkspace.brand_name,
          brandDescription: activeWorkspace.brand_description,
          targetAudience:   activeWorkspace.target_audience,
          industry:         activeWorkspace.industry,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setGenerated(data.content)

      // Optional image generation
      if (genImage) {
        const imgRes = await fetch('/api/generate/image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: `Social media visual for: ${data.content.slice(0, 100)}`,
            brandName: activeWorkspace.brand_name,
          }),
        })
        const imgData = await imgRes.json()
        if (imgData.success) setImageData(imgData.imageData)
      }
    } catch (err) {
      toast.error(err.message || 'Generation failed')
    } finally {
      setGenerating(false)
    }
  }

  const handleRegenerate = async () => {
    if (!activeWorkspace || !generated) return
    setGenerating(true)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform, tone,
          userPrompt:       prompt,
          brandName:        activeWorkspace.brand_name,
          brandDescription: activeWorkspace.brand_description,
          targetAudience:   activeWorkspace.target_audience,
          industry:         activeWorkspace.industry,
          previousContent:  generated,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setGenerated(data.content)
    } catch (err) {
      toast.error(err.message || 'Regeneration failed')
    } finally {
      setGenerating(false)
    }
  }

  const handleSave = async () => {
    if (!generated) return
    setSaving(true)
    await saveContent({
      workspace_id:      activeWorkspace?.id,
      platform,
      tone,
      prompt,
      generated_content: generated,
      status:            'draft',
    })
    setSaving(false)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* LEFT: Form */}
        <div className="xl:col-span-3 space-y-5">
          {/* Workspace selector */}
          <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5">
            <label className="block text-sm font-medium text-surface-700 mb-2">Active workspace</label>
            {workspaces.length === 0 ? (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700">
                ⚠️ Create a workspace first to generate content.
              </div>
            ) : (
              <div className="relative">
                <select
                  value={activeWorkspace?.id || ''}
                  onChange={(e) => {
                    const ws = workspaces.find(w => String(w.id) === e.target.value)
                    setActiveWorkspace(ws)
                  }}
                  className="w-full h-11 pl-4 pr-10 rounded-xl border border-surface-200 bg-white text-sm text-surface-900 focus:border-brand-500 focus:ring-3 focus:ring-brand-100 outline-none appearance-none"
                >
                  {workspaces.map(ws => (
                    <option key={ws.id} value={ws.id}>{ws.name} — {ws.brand_name || 'No brand'}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
              </div>
            )}

            {/* Brand preview */}
            {activeWorkspace && (
              <div className="mt-3 p-3 bg-surface-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1.5">
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: activeWorkspace.color || '#6272f5' }}
                  >
                    {activeWorkspace.brand_name?.[0] || 'B'}
                  </div>
                  <span className="text-xs font-semibold text-surface-700">{activeWorkspace.brand_name || activeWorkspace.name}</span>
                  {activeWorkspace.industry && <span className="text-[10px] text-surface-400 bg-surface-100 px-1.5 py-0.5 rounded">{activeWorkspace.industry}</span>}
                </div>
                {activeWorkspace.target_audience && (
                  <p className="text-[11px] text-surface-400">Audience: {activeWorkspace.target_audience}</p>
                )}
              </div>
            )}
          </div>

          {/* Platform & Tone */}
          <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5 space-y-5">
            <PlatformSelector value={platform} onChange={setPlatform} />
            <ToneSelector     value={tone}     onChange={setTone}     />
          </div>

          {/* Prompt */}
          <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5 space-y-4">
            <Input
              label="Additional context (optional)"
              placeholder="Describe the topic, product launch, event, or anything specific you want to highlight..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              textarea
              rows={3}
              hint="The more context you add, the more tailored your content will be."
            />

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <div
                  onClick={() => setGenImage(!genImage)}
                  className={`w-10 h-5 rounded-full relative transition-colors cursor-pointer ${genImage ? 'bg-brand-600' : 'bg-surface-200'}`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${genImage ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </div>
                <ImageIcon size={14} className="text-surface-400" />
                <span className="text-sm text-surface-600">Generate image too</span>
              </label>
            </div>

            <Button
              onClick={handleGenerate}
              loading={generating}
              disabled={!activeWorkspace}
              size="lg"
              className="w-full"
              leftIcon={<Wand2 size={18} />}
            >
              {generating ? 'Generating...' : 'Generate Content'}
            </Button>
          </div>
        </div>

        {/* RIGHT: Output */}
        <div className="xl:col-span-2 space-y-4">
          {(generated || generating) ? (
            <>
              <GeneratedOutput
                content={generated}
                platform={platform}
                tone={tone}
                onSave={handleSave}
                onRegenerate={handleRegenerate}
                saving={saving}
                generating={generating}
              />

              {/* Image output */}
              {imageData && (
                <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5">
                  <p className="text-sm font-semibold text-surface-800 mb-3">Generated Image</p>
                  <img
                    src={`data:image/png;base64,${imageData}`}
                    alt="AI generated"
                    className="w-full rounded-xl"
                  />
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
              <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center text-3xl mb-4">
                ✨
              </div>
              <h3 className="font-semibold text-surface-700 mb-2">Ready to create</h3>
              <p className="text-sm text-surface-400 max-w-xs">
                Select a platform, choose your tone, and hit Generate to create AI-powered content for your brand.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
