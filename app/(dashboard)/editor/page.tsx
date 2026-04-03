'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/browser'
import { generateSlug } from '@/lib/slug'
import TipTapEditor from '@/app/components/TipTapEditor'

export default function NewPostPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [published, setPublished] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Title is required.')
      return
    }
    if (!content || content === '<p></p>') {
      setError('Content cannot be empty.')
      return
    }

    setSaving(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }

    const slug = generateSlug(title) + '-' + Date.now().toString(36)

    const { error: insertError } = await supabase.from('posts').insert({
      title: title.trim(),
      slug,
      content,
      published,
      author_id: user.id,
    })

    if (insertError) {
      setError(insertError.message)
      setSaving(false)
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-[#032147] mb-6">New Post</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="block text-sm font-medium text-[#032147] mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#209dd7]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#032147] mb-1">Content</label>
          <TipTapEditor content={content} onChange={setContent} />
        </div>
        <label className="flex items-center gap-2 text-sm text-[#032147] cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="accent-[#753991]"
          />
          Publish immediately
        </label>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="self-start bg-[#753991] text-white px-6 py-2 rounded-md text-sm font-medium hover:opacity-90 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Post'}
        </button>
      </form>
    </div>
  )
}
