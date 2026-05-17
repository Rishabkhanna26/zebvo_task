'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { contentQueries } from '@/lib/supabase'
import { exportToPDF, exportToMarkdown, exportToZip } from '@/lib/utils'
import ExportOptions from './_components/ExportOptions'
import ExportPreview from './_components/ExportPreview'
import Button from '@/components/ui/Button'
import { Download, Filter } from 'lucide-react'
import { PLATFORMS } from '@/lib/gemini'
import toast from 'react-hot-toast'

export default function ExportPage() {
  const { user }         = useAuth()
  const [contents,   setContents]   = useState([])
  const [loading,    setLoading]    = useState(true)
  const [exporting,  setExporting]  = useState(false)
  const [format,     setFormat]     = useState('pdf')
  const [selected,   setSelected]   = useState([])
  const [platform,   setPlatform]   = useState('')

  useEffect(() => {
    if (!user) return
    contentQueries.getAll(user.id)
      .then(data => {
        setContents(data || [])
        setSelected((data || []).map(c => c.id))
      })
      .finally(() => setLoading(false))
  }, [user])

  const filtered = platform ? contents.filter(c => c.platform === platform) : contents

  const handleToggle = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    const ids = filtered.map(c => c.id)
    const allSelected = ids.every(id => selected.includes(id))
    if (allSelected) {
      setSelected(prev => prev.filter(id => !ids.includes(id)))
    } else {
      setSelected(prev => [...new Set([...prev, ...ids])])
    }
  }

  const handleExport = async () => {
    const toExport = contents.filter(c => selected.includes(c.id))
    if (toExport.length === 0) {
      toast.error('Select at least one piece of content')
      return
    }

    setExporting(true)
    try {
      const filename = `zebvo-content-${new Date().toISOString().split('T')[0]}`
      if (format === 'pdf')      await exportToPDF(toExport, filename)
      if (format === 'markdown') exportToMarkdown(toExport, filename)
      if (format === 'zip')      await exportToZip(toExport, filename)
      toast.success(`Exported ${toExport.length} items as ${format.toUpperCase()}`)
    } catch (err) {
      toast.error('Export failed: ' + err.message)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-surface-900">Export Content</h2>
          <p className="text-sm text-surface-400 mt-0.5">Download your content in different formats</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Left: settings */}
        <div className="xl:col-span-2 space-y-5">
          {/* Format */}
          <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5">
            <ExportOptions value={format} onChange={setFormat} />
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-surface-700">
              <Filter size={15} /> Filter by platform
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setPlatform('')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  !platform ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-surface-600 border-surface-200 hover:border-surface-300'
                }`}
              >
                All
              </button>
              {PLATFORMS.map(p => (
                <button
                  key={p.value}
                  onClick={() => setPlatform(p.value === platform ? '' : p.value)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    platform === p.value
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-white text-surface-600 border-surface-200 hover:border-surface-300'
                  }`}
                >
                  {p.icon} {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Export summary + action */}
          <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-2xl p-5 text-white">
            <p className="text-sm font-medium text-brand-200 mb-1">Ready to export</p>
            <p className="text-3xl font-bold mb-0.5">{selected.length}</p>
            <p className="text-sm text-brand-200 mb-4">
              item{selected.length !== 1 ? 's' : ''} selected · {format.toUpperCase()}
            </p>
            <Button
              onClick={handleExport}
              loading={exporting}
              disabled={selected.length === 0}
              variant="secondary"
              className="w-full bg-white text-brand-700 hover:bg-brand-50 border-0"
              leftIcon={<Download size={16} />}
              size="lg"
            >
              Export now
            </Button>
          </div>
        </div>

        {/* Right: content picker */}
        <div className="xl:col-span-3">
          {loading ? (
            <div className="bg-white rounded-2xl border border-surface-100 shadow-card p-8 text-center">
              <div className="w-8 h-8 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto" />
            </div>
          ) : (
            <ExportPreview
              contents={filtered}
              selected={selected}
              onToggle={handleToggle}
              onSelectAll={handleSelectAll}
            />
          )}
        </div>
      </div>
    </div>
  )
}
