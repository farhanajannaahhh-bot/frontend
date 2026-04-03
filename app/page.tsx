import { createClient } from '@/lib/supabase/server'
import PostCard from '@/app/components/PostCard'

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

export default async function FeedPage() {
  const supabase = await createClient()

  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, content, created_at, profiles(username)')
    .eq('published', true)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-[#032147] mb-8">Latest Posts</h1>
      {!posts || posts.length === 0 ? (
        <p className="text-[#888888]">No posts published yet.</p>
      ) : (
        <div className="flex flex-col gap-5">
          {posts.map((post) => {
            const profile = Array.isArray(post.profiles) ? post.profiles[0] : post.profiles
            const username = (profile as { username: string } | null)?.username ?? 'unknown'
            const plainText = stripHtml(post.content)
            const excerpt = plainText.slice(0, 150) + (plainText.length > 150 ? '...' : '')
            return (
              <PostCard
                key={post.id}
                title={post.title}
                slug={post.slug}
                excerpt={excerpt}
                authorUsername={username}
                createdAt={post.created_at}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
