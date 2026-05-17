import { jsPDF } from 'jspdf'
import JSZip from 'jszip'

// CLASS NAMES UTILITY
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

// DATE UTILITIES
export function formatDate(dateString, options = {}) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year:  'numeric',
    month: 'short',
    day:   'numeric',
    ...options,
  })
}

export function formatDateTime(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year:   'numeric',
    month:  'short',
    day:    'numeric',
    hour:   '2-digit',
    minute: '2-digit',
  })
}

export function formatRelativeTime(dateString) {
  const date = new Date(dateString)
  const now  = new Date()
  const diff = now - date

  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours   = Math.floor(minutes / 60)
  const days    = Math.floor(hours / 24)

  if (days > 0)    return `${days}d ago`
  if (hours > 0)   return `${hours}h ago`
  if (minutes > 0) return `${minutes}m ago`
  return 'just now'
}

// EXPORT UTILITIES

export async function exportToPDF(contents, filename = 'zebvo-content') {
  const doc = new jsPDF()
  const margin = 15
  let y = 20

  doc.setFontSize(22)
  doc.setTextColor(98, 114, 245)
  doc.text('Zebvo — Content Export', margin, y)
  y += 10

  doc.setFontSize(10)
  doc.setTextColor(130, 130, 130)
  doc.text(`Exported on ${new Date().toLocaleDateString()}`, margin, y)
  y += 15

  contents.forEach((item, index) => {
    if (y > 260) {
      doc.addPage()
      y = 20
    }

    doc.setFontSize(12)
    doc.setTextColor(40, 40, 40)
    doc.setFont('helvetica', 'bold')
    doc.text(`${index + 1}. ${item.platform?.toUpperCase()} — ${item.tone || ''}`, margin, y)
    y += 8

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(80, 80, 80)

    const lines = doc.splitTextToSize(item.body || item.generated_content || '', 180)
    doc.text(lines, margin, y)
    y += lines.length * 6 + 12

    doc.setDrawColor(220, 220, 230)
    doc.line(margin, y - 6, 195, y - 6)
  })

  doc.save(`${filename}.pdf`)
}

export function exportToMarkdown(contents, filename = 'zebvo-content') {
  let md = `# Zebvo Content Export\n\n`
  md += `_Exported on ${new Date().toLocaleDateString()}_\n\n---\n\n`

  contents.forEach((item, index) => {
    md += `## ${index + 1}. ${item.platform?.toUpperCase()} — ${item.tone || ''}\n\n`
    if (item.workspace_name) md += `**Workspace:** ${item.workspace_name}\n\n`
    if (item.title)          md += `**Title:** ${item.title}\n\n`
    md += `${item.body || item.generated_content || ''}\n\n`
    md += `---\n\n`
  })

  const blob = new Blob([md], { type: 'text/markdown' })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement('a')
  a.href     = url
  a.download = `${filename}.md`
  a.click()
  URL.revokeObjectURL(url)
}

export async function exportToZip(contents, filename = 'zebvo-content') {
  const zip = new JSZip()

  // JSON file
  zip.file('content.json', JSON.stringify(contents, null, 2))

  // Individual markdown files
  const folder = zip.folder('content')
  contents.forEach((item, index) => {
    const name = `${index + 1}-${item.platform || 'content'}.md`
    let md = `# ${item.platform?.toUpperCase()} Content\n\n`
    if (item.title) md += `**${item.title}**\n\n`
    md += `${item.body || item.generated_content || ''}\n`
    folder.file(name, md)
  })

  const blob = await zip.generateAsync({ type: 'blob' })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement('a')
  a.href     = url
  a.download = `${filename}.zip`
  a.click()
  URL.revokeObjectURL(url)
}

// STRING UTILITIES

export function truncate(str, length = 100) {
  if (!str) return ''
  return str.length > length ? str.slice(0, length) + '...' : str
}

export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export const PLATFORM_COLORS = {
  instagram: 'from-pink-500 to-orange-400',
  linkedin:  'from-blue-600 to-blue-400',
  twitter:   'from-sky-400 to-blue-500',
  hashtags:  'from-purple-500 to-pink-500',
  carousel:  'from-indigo-500 to-purple-500',
  marketing: 'from-emerald-500 to-teal-400',
  campaign:  'from-amber-500 to-orange-400',
  script:    'from-rose-500 to-pink-500',
}

export const PLATFORM_ICONS = {
  instagram: '📸',
  linkedin:  '💼',
  twitter:   '🐦',
  hashtags:  '#️⃣',
  carousel:  '🎠',
  marketing: '📣',
  campaign:  '🚀',
  script:    '🎬',
}
