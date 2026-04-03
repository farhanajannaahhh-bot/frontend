'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/browser'
import TipTapEditor from '@/app/components/TipTapEditor'
import { use } from 'react'

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [published, setPublished] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadPost() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      const { data: post, error: fetchError } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .eq('author_id', user.id)
        .single()

      if (fetchError || !post) { router.push('/'); return }

      setTitle(post.title)
      setContent(post.content)
      setPublished(post.published)
      setLoading(false)
    }
    loadPost()
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!title.trim()) { setError('Title is required.'); return }

    setSaving(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { error: updateError } = await supabase
      .from('posts')
      .update({ title: title.trim(), content, published, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('author_id', user.id)

    if (updateError) { setError(updateError.message); setSaving(false); return }

    router.push('/')
    router.refresh()
  }

  async function handleDelete() {
    if (!confirm('Delete this post? This cannot be undone.')) return
    setDeleting(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    await supabase.from('posts').delete().eq('id', id).eq('author_id', user.id)
    router.push('/')
    router.refresh()
  }

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-10 text-[#888888]">Loading...</div>

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-[#032147] mb-6">Edit Post</h1>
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
          Published
        </label>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-[#753991] text-white px-6 py-2 rounded-md text-sm font-medium hover:opacity-90 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="border border-red-300 text-red-600 px-6 py-2 rounded-md text-sm font-medium hover:bg-red-50 disabled:opacity-50"
          >
            {deleting ? 'Deleting...' : 'Delete Post'}
          </button>
        </div>
      </form>
    </div>
  )
}
