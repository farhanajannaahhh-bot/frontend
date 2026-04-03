import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: post } = await supabase
    .from('posts')
    .select('id, title, content, created_at, published, profiles(username)')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (!post) notFound()

  const profile = Array.isArray(post.profiles) ? post.profiles[0] : post.profiles
  const username = (profile as { username: string } | null)?.username ?? 'unknown'

  const date = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-[#032147] mb-3">{post.title}</h1>
      <div className="flex items-center gap-2 text-sm text-[#888888] mb-8">
        <Link href={`/authors/${username}`} className="text-[#209dd7] hover:underline font-medium">
          {username}
        </Link>
        <span>·</span>
        <span>{date}</span>
      </div>
      <div
        className="tiptap-content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  )
}
